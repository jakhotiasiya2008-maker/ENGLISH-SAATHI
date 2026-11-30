-- ========================================================
-- ENGLISH SAATHI: PostgreSQL Functions & Triggers
-- Migration 03: SECURITY DEFINER Routines for XP, Streaks & Progress
-- ========================================================

-- 1. TRIGGER FUNCTION: Initialize User Profile & Stats on Sign Up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, display_name, explanation_language, current_level, timezone)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'Learner'),
        COALESCE(NEW.raw_user_meta_data->>'explanation_language', 'marathi'),
        COALESCE(NEW.raw_user_meta_data->>'current_level', 'beginner'),
        COALESCE(NEW.raw_user_meta_data->>'timezone', 'Asia/Kolkata')
    )
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO public.user_preferences (user_id)
    VALUES (NEW.id)
    ON CONFLICT (user_id) DO NOTHING;

    INSERT INTO public.user_stats (user_id, total_xp, current_streak, highest_streak, lessons_completed, words_learned)
    VALUES (NEW.id, 0, 0, 0, 0, 0)
    ON CONFLICT (user_id) DO NOTHING;

    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. STREAK CALCULATION (Calendar days in User's Timezone)
CREATE OR REPLACE FUNCTION public.calculate_streak(p_user_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user_tz TEXT;
    v_today DATE;
    v_last_active DATE;
    v_current_streak INT;
    v_highest_streak INT;
    v_streak_updated BOOLEAN := false;
BEGIN
    -- Fetch user timezone (default Asia/Kolkata)
    SELECT timezone INTO v_user_tz FROM public.profiles WHERE id = p_user_id;
    IF v_user_tz IS NULL THEN
        v_user_tz := 'Asia/Kolkata';
    END IF;

    -- Local calendar date for user
    v_today := (now() AT TIME ZONE v_user_tz)::DATE;

    SELECT current_streak, highest_streak, last_active_date
    INTO v_current_streak, v_highest_streak, v_last_active
    FROM public.user_stats
    WHERE user_id = p_user_id;

    IF v_last_active IS NULL THEN
        v_current_streak := 1;
        v_highest_streak := GREATEST(v_highest_streak, 1);
        v_last_active := v_today;
        v_streak_updated := true;
    ELSIF v_last_active = v_today THEN
        -- Already active today, maintain streak
        v_streak_updated := false;
    ELSIF v_last_active = (v_today - 1) THEN
        -- Consecutive day
        v_current_streak := v_current_streak + 1;
        v_highest_streak := GREATEST(v_highest_streak, v_current_streak);
        v_last_active := v_today;
        v_streak_updated := true;
    ELSIF v_last_active < (v_today - 1) THEN
        -- Streak broken
        v_current_streak := 1;
        v_last_active := v_today;
        v_streak_updated := true;
    END IF;

    UPDATE public.user_stats
    SET current_streak = v_current_streak,
        highest_streak = v_highest_streak,
        last_active_date = v_last_active,
        updated_at = now()
    WHERE user_id = p_user_id;

    RETURN jsonb_build_object(
        'current_streak', v_current_streak,
        'highest_streak', v_highest_streak,
        'today', v_today,
        'streak_incremented', v_streak_updated
    );
END;
$$;

-- 3. SECURE XP RECORDING (Idempotent + Daily Cap Check)
CREATE OR REPLACE FUNCTION public.record_xp_award(
    p_amount INT,
    p_reason TEXT,
    p_idempotency_key TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_daily_xp INT := 0;
    v_max_daily_xp INT := 500; -- Daily cap against click farming
    v_awarded INT := p_amount;
    v_new_total INT;
BEGIN
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Authentication required to award XP';
    END IF;

    -- Check if idempotency key already applied
    IF EXISTS (SELECT 1 FROM public.xp_audit_log WHERE idempotency_key = p_idempotency_key) THEN
        SELECT total_xp INTO v_new_total FROM public.user_stats WHERE user_id = v_user_id;
        RETURN jsonb_build_object(
            'success', true,
            'awarded', 0,
            'reason', 'Duplicate idempotency key (already awarded)',
            'total_xp', v_new_total
        );
    END IF;

    -- Calculate XP earned in last 24 hours
    SELECT COALESCE(SUM(amount), 0) INTO v_daily_xp
    FROM public.xp_audit_log
    WHERE user_id = v_user_id
      AND created_at >= (now() - INTERVAL '24 hours');

    -- Enforce daily cap
    IF v_daily_xp >= v_max_daily_xp THEN
        v_awarded := 0;
    ELSIF (v_daily_xp + v_awarded) > v_max_daily_xp THEN
        v_awarded := v_max_daily_xp - v_daily_xp;
    END IF;

    IF v_awarded > 0 THEN
        INSERT INTO public.xp_audit_log (user_id, amount, reason, idempotency_key)
        VALUES (v_user_id, v_awarded, p_reason, p_idempotency_key);

        UPDATE public.user_stats
        SET total_xp = total_xp + v_awarded,
            updated_at = now()
        WHERE user_id = v_user_id
        RETURNING total_xp INTO v_new_total;
    ELSE
        SELECT total_xp INTO v_new_total FROM public.user_stats WHERE user_id = v_user_id;
    END IF;

    -- Also check streak update for any XP earning activity
    PERFORM public.calculate_streak(v_user_id);

    RETURN jsonb_build_object(
        'success', true,
        'awarded', v_awarded,
        'total_xp', v_new_total
    );
END;
$$;

-- 4. SECURE LESSON COMPLETION
CREATE OR REPLACE FUNCTION public.record_lesson_completion(
    p_lesson_id TEXT,
    p_score INT,
    p_idempotency_key TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_lesson_xp INT := 20;
    v_is_first_completion BOOLEAN := false;
    v_xp_result JSONB;
BEGIN
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Authentication required';
    END IF;

    -- Get XP reward for lesson
    SELECT xp_reward INTO v_lesson_xp FROM public.lessons WHERE id = p_lesson_id;
    IF v_lesson_xp IS NULL THEN
        v_lesson_xp := 20;
    END IF;

    -- Check if previously completed
    IF NOT EXISTS (
        SELECT 1 FROM public.user_progress
        WHERE user_id = v_user_id AND lesson_id = p_lesson_id AND status = 'completed'
    ) THEN
        v_is_first_completion := true;
    END IF;

    -- Upsert user progress
    INSERT INTO public.user_progress (user_id, lesson_id, status, completed_at, score, attempts, updated_at)
    VALUES (v_user_id, p_lesson_id, 'completed', now(), p_score, 1, now())
    ON CONFLICT (user_id, lesson_id) DO UPDATE
    SET status = 'completed',
        completed_at = now(),
        score = GREATEST(public.user_progress.score, EXCLUDED.score),
        attempts = public.user_progress.attempts + 1,
        updated_at = now();

    -- If first time completion, award XP and increment completed count
    IF v_is_first_completion THEN
        UPDATE public.user_stats
        SET lessons_completed = lessons_completed + 1
        WHERE user_id = v_user_id;

        v_xp_result := public.record_xp_award(v_lesson_xp, 'Completed lesson: ' || p_lesson_id, p_idempotency_key);
    ELSE
        -- Repeat practice gives minor review XP (5 XP)
        v_xp_result := public.record_xp_award(5, 'Reviewed lesson: ' || p_lesson_id, p_idempotency_key);
    END IF;

    RETURN jsonb_build_object(
        'success', true,
        'lesson_id', p_lesson_id,
        'first_completion', v_is_first_completion,
        'score', p_score,
        'xp_awarded', v_xp_result->'awarded'
    );
END;
$$;

-- 5. UNLOCK ACHIEVEMENT
CREATE OR REPLACE FUNCTION public.unlock_achievement(p_achievement_code TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_ach_id TEXT;
    v_ach_xp INT;
    v_idempotency TEXT;
BEGIN
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Authentication required';
    END IF;

    SELECT id, xp_reward INTO v_ach_id, v_ach_xp
    FROM public.achievements
    WHERE code = p_achievement_code;

    IF v_ach_id IS NULL THEN
        RETURN jsonb_build_object('success', false, 'error', 'Achievement not found');
    END IF;

    -- Check if already unlocked
    IF EXISTS (
        SELECT 1 FROM public.user_achievements
        WHERE user_id = v_user_id AND achievement_id = v_ach_id
    ) THEN
        RETURN jsonb_build_object('success', true, 'already_unlocked', true);
    END IF;

    INSERT INTO public.user_achievements (user_id, achievement_id, unlocked_at)
    VALUES (v_user_id, v_ach_id, now());

    v_idempotency := 'ach_' || v_user_id::text || '_' || v_ach_id;
    PERFORM public.record_xp_award(v_ach_xp, 'Unlocked badge: ' || p_achievement_code, v_idempotency);

    RETURN jsonb_build_object('success', true, 'unlocked', p_achievement_code, 'xp_reward', v_ach_xp);
END;
$$;
