-- ========================================================
-- ENGLISH SAATHI: Core Database Schema
-- Migration 01: Tables, Constraints, Indexes
-- ========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL DEFAULT 'Learner',
    avatar_url TEXT,
    explanation_language TEXT NOT NULL DEFAULT 'marathi' CHECK (explanation_language IN ('marathi', 'hindi', 'english')),
    current_level TEXT NOT NULL DEFAULT 'beginner' CHECK (current_level IN ('beginner', 'elementary', 'intermediate')),
    timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. USER PREFERENCES
CREATE TABLE IF NOT EXISTS public.user_preferences (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    daily_goal_xp INT NOT NULL DEFAULT 50 CHECK (daily_goal_xp > 0),
    voice_speed NUMERIC(3, 2) NOT NULL DEFAULT 1.0 CHECK (voice_speed >= 0.5 AND voice_speed <= 1.5),
    audio_enabled BOOLEAN NOT NULL DEFAULT true,
    auto_play_audio BOOLEAN NOT NULL DEFAULT true,
    speech_record_opt_in BOOLEAN NOT NULL DEFAULT false,
    haptic_feedback BOOLEAN NOT NULL DEFAULT true,
    theme TEXT NOT NULL DEFAULT 'system' CHECK (theme IN ('light', 'dark', 'system')),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. USER STATS (Protected, read-only to client, modified via functions)
CREATE TABLE IF NOT EXISTS public.user_stats (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    total_xp INT NOT NULL DEFAULT 0 CHECK (total_xp >= 0),
    current_streak INT NOT NULL DEFAULT 0 CHECK (current_streak >= 0),
    highest_streak INT NOT NULL DEFAULT 0 CHECK (highest_streak >= 0),
    last_active_date DATE,
    lessons_completed INT NOT NULL DEFAULT 0 CHECK (lessons_completed >= 0),
    words_learned INT NOT NULL DEFAULT 0 CHECK (words_learned >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. CURRICULUM: LESSONS
CREATE TABLE IF NOT EXISTS public.lessons (
    id TEXT PRIMARY KEY,
    level TEXT NOT NULL CHECK (level IN ('beginner', 'elementary', 'intermediate')),
    module_name TEXT NOT NULL,
    sequence_order INT NOT NULL,
    title_en TEXT NOT NULL,
    title_mr TEXT NOT NULL,
    title_hi TEXT NOT NULL,
    description_en TEXT NOT NULL,
    description_mr TEXT NOT NULL,
    description_hi TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'BookOpen',
    xp_reward INT NOT NULL DEFAULT 20,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 5. VOCABULARY
CREATE TABLE IF NOT EXISTS public.vocabulary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id TEXT REFERENCES public.lessons(id) ON DELETE SET NULL,
    word TEXT NOT NULL,
    phonetic TEXT,
    part_of_speech TEXT NOT NULL DEFAULT 'noun',
    meaning_mr TEXT NOT NULL,
    meaning_hi TEXT NOT NULL,
    meaning_en TEXT NOT NULL,
    example_en TEXT NOT NULL,
    example_mr TEXT NOT NULL,
    example_hi TEXT NOT NULL,
    audio_url TEXT,
    difficulty TEXT NOT NULL DEFAULT 'easy' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 6. SENTENCE PATTERNS
CREATE TABLE IF NOT EXISTS public.sentence_patterns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id TEXT REFERENCES public.lessons(id) ON DELETE CASCADE,
    pattern_template TEXT NOT NULL,
    formula TEXT NOT NULL,
    explanation_mr TEXT NOT NULL,
    explanation_hi TEXT NOT NULL,
    explanation_en TEXT NOT NULL,
    examples JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 7. GRAMMAR CONCEPTS
CREATE TABLE IF NOT EXISTS public.grammar_concepts (
    id TEXT PRIMARY KEY,
    title_en TEXT NOT NULL,
    title_mr TEXT NOT NULL,
    title_hi TEXT NOT NULL,
    explanation_mr TEXT NOT NULL,
    explanation_hi TEXT NOT NULL,
    explanation_en TEXT NOT NULL,
    formula TEXT,
    contrastive_tips TEXT NOT NULL,
    examples JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 8. SCENARIOS (AI TUTOR CONVERSATIONS)
CREATE TABLE IF NOT EXISTS public.scenarios (
    id TEXT PRIMARY KEY,
    title_en TEXT NOT NULL,
    title_mr TEXT NOT NULL,
    title_hi TEXT NOT NULL,
    context_en TEXT NOT NULL,
    context_mr TEXT NOT NULL,
    context_hi TEXT NOT NULL,
    ai_role TEXT NOT NULL,
    user_role TEXT NOT NULL,
    initial_prompt TEXT NOT NULL,
    target_phrases JSONB NOT NULL DEFAULT '[]'::jsonb,
    difficulty TEXT NOT NULL DEFAULT 'easy',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 9. QUIZ QUESTIONS
CREATE TABLE IF NOT EXISTS public.quiz_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id TEXT REFERENCES public.lessons(id) ON DELETE CASCADE,
    question_type TEXT NOT NULL CHECK (question_type IN ('multiple_choice', 'listen_and_pick', 'fill_blank', 'word_order', 'speech_match')),
    prompt_en TEXT NOT NULL,
    prompt_mr TEXT,
    prompt_hi TEXT,
    audio_url TEXT,
    options JSONB NOT NULL DEFAULT '[]'::jsonb,
    correct_answer TEXT NOT NULL,
    explanation_mr TEXT,
    explanation_hi TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 10. USER LESSON PROGRESS
CREATE TABLE IF NOT EXISTS public.user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('not_started', 'in_progress', 'completed')),
    completed_at TIMESTAMPTZ,
    score INT DEFAULT 0 CHECK (score >= 0 AND score <= 100),
    attempts INT NOT NULL DEFAULT 1 CHECK (attempts > 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT user_lesson_unique UNIQUE (user_id, lesson_id)
);

-- 11. SPACED REPETITION (SM-2 SRS)
CREATE TABLE IF NOT EXISTS public.review_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    item_type TEXT NOT NULL CHECK (item_type IN ('vocab', 'pattern', 'sentence')),
    item_id TEXT NOT NULL,
    repetition_number INT NOT NULL DEFAULT 0,
    interval_days INT NOT NULL DEFAULT 1,
    ease_factor NUMERIC(4, 2) NOT NULL DEFAULT 2.50,
    due_date DATE NOT NULL DEFAULT CURRENT_DATE,
    last_reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT user_item_unique UNIQUE (user_id, item_type, item_id)
);

-- 12. XP AUDIT LOG (Idempotency & Anti-click-farming)
CREATE TABLE IF NOT EXISTS public.xp_audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    amount INT NOT NULL CHECK (amount > 0),
    reason TEXT NOT NULL,
    idempotency_key TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 13. DAILY MISSIONS
CREATE TABLE IF NOT EXISTS public.daily_missions (
    id TEXT PRIMARY KEY,
    title_en TEXT NOT NULL,
    title_mr TEXT NOT NULL,
    title_hi TEXT NOT NULL,
    target_type TEXT NOT NULL CHECK (target_type IN ('complete_lesson', 'review_cards', 'ai_chat', 'build_sentences')),
    target_count INT NOT NULL DEFAULT 1,
    xp_reward INT NOT NULL DEFAULT 15,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 14. USER DAILY MISSION PROGRESS
CREATE TABLE IF NOT EXISTS public.user_daily_missions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    mission_id TEXT NOT NULL REFERENCES public.daily_missions(id) ON DELETE CASCADE,
    mission_date DATE NOT NULL DEFAULT CURRENT_DATE,
    current_count INT NOT NULL DEFAULT 0,
    completed BOOLEAN NOT NULL DEFAULT false,
    claimed_at TIMESTAMPTZ,
    CONSTRAINT user_daily_mission_unique UNIQUE (user_id, mission_id, mission_date)
);

-- 15. ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS public.achievements (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    title_en TEXT NOT NULL,
    title_mr TEXT NOT NULL,
    title_hi TEXT NOT NULL,
    description_en TEXT NOT NULL,
    description_mr TEXT NOT NULL,
    description_hi TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'Award',
    badge_color TEXT NOT NULL DEFAULT 'amber',
    xp_reward INT NOT NULL DEFAULT 50,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 16. USER ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS public.user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    achievement_id TEXT NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT user_achievement_unique UNIQUE (user_id, achievement_id)
);

-- 17. USER PERSONAL DICTIONARY
CREATE TABLE IF NOT EXISTS public.user_dictionary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    word_id UUID REFERENCES public.vocabulary(id) ON DELETE SET NULL,
    word TEXT NOT NULL,
    phonetic TEXT,
    meaning_mr TEXT,
    meaning_hi TEXT,
    example_sentence TEXT,
    notes TEXT,
    is_favorite BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 18. AI TUTOR CONVERSATIONS
CREATE TABLE IF NOT EXISTS public.tutor_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    scenario_id TEXT REFERENCES public.scenarios(id) ON DELETE SET NULL,
    title TEXT NOT NULL DEFAULT 'Conversation with Saathi',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 19. AI TUTOR MESSAGES
CREATE TABLE IF NOT EXISTS public.tutor_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.tutor_conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'model', 'system')),
    content TEXT NOT NULL,
    translated_content TEXT,
    feedback_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- INDEXES for fast lookup and due date queries
CREATE INDEX IF NOT EXISTS idx_vocabulary_lesson ON public.vocabulary(lesson_id);
CREATE INDEX IF NOT EXISTS idx_quiz_questions_lesson ON public.quiz_questions(lesson_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user ON public.user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_review_items_due ON public.review_items(user_id, due_date);
CREATE INDEX IF NOT EXISTS idx_user_daily_missions_date ON public.user_daily_missions(user_id, mission_date);
CREATE INDEX IF NOT EXISTS idx_user_dictionary_user ON public.user_dictionary(user_id);
CREATE INDEX IF NOT EXISTS idx_tutor_messages_convo ON public.tutor_messages(conversation_id);
