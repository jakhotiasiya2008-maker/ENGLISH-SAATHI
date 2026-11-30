-- ========================================================
-- ENGLISH SAATHI: Security & Row Level Security (RLS)
-- Migration 02: Strict RLS Policies for Every Table
-- ========================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sentence_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grammar_concepts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_daily_missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_dictionary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutor_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutor_messages ENABLE ROW LEVEL SECURITY;

-- --------------------------------------------------------
-- 1. READ-ONLY CURRICULUM POLICIES (All Authenticated / Anon can read)
-- --------------------------------------------------------
CREATE POLICY "Curriculum lessons are readable by all"
    ON public.lessons FOR SELECT USING (true);

CREATE POLICY "Vocabulary is readable by all"
    ON public.vocabulary FOR SELECT USING (true);

CREATE POLICY "Sentence patterns are readable by all"
    ON public.sentence_patterns FOR SELECT USING (true);

CREATE POLICY "Grammar concepts are readable by all"
    ON public.grammar_concepts FOR SELECT USING (true);

CREATE POLICY "Scenarios are readable by all"
    ON public.scenarios FOR SELECT USING (true);

CREATE POLICY "Quiz questions are readable by all"
    ON public.quiz_questions FOR SELECT USING (true);

CREATE POLICY "Daily missions are readable by all"
    ON public.daily_missions FOR SELECT USING (true);

CREATE POLICY "Achievements are readable by all"
    ON public.achievements FOR SELECT USING (true);

-- --------------------------------------------------------
-- 2. USER-OWNED PERSONAL DATA POLICIES
-- --------------------------------------------------------

-- PROFILES
CREATE POLICY "Users can view their own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- USER PREFERENCES
CREATE POLICY "Users can view their own preferences"
    ON public.user_preferences FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own preferences"
    ON public.user_preferences FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own preferences"
    ON public.user_preferences FOR UPDATE
    USING (auth.uid() = user_id);

-- USER PERSONAL DICTIONARY
CREATE POLICY "Users can view their own dictionary"
    ON public.user_dictionary FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert into their own dictionary"
    ON public.user_dictionary FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own dictionary items"
    ON public.user_dictionary FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete from their own dictionary"
    ON public.user_dictionary FOR DELETE
    USING (auth.uid() = user_id);

-- AI TUTOR CONVERSATIONS & MESSAGES
CREATE POLICY "Users can view their own tutor conversations"
    ON public.tutor_conversations FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create tutor conversations"
    ON public.tutor_conversations FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tutor conversations"
    ON public.tutor_conversations FOR DELETE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can view their tutor messages"
    ON public.tutor_messages FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.tutor_conversations c
            WHERE c.id = tutor_messages.conversation_id
            AND c.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert their tutor messages"
    ON public.tutor_messages FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.tutor_conversations c
            WHERE c.id = tutor_messages.conversation_id
            AND c.user_id = auth.uid()
        )
    );

-- REVIEW ITEMS (SRS spaced repetition items)
CREATE POLICY "Users can view their review items"
    ON public.review_items FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert review items"
    ON public.review_items FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their review items"
    ON public.review_items FOR UPDATE
    USING (auth.uid() = user_id);

-- --------------------------------------------------------
-- 3. STRICTLY PROTECTED USER TABLES (NO DIRECT CLIENT WRITE)
-- Writes only allowed via SECURITY DEFINER PostgreSQL functions or service role
-- --------------------------------------------------------

-- USER STATS
CREATE POLICY "Users can view their own stats"
    ON public.user_stats FOR SELECT
    USING (auth.uid() = user_id);

-- USER PROGRESS
CREATE POLICY "Users can view their own lesson progress"
    ON public.user_progress FOR SELECT
    USING (auth.uid() = user_id);

-- USER ACHIEVEMENTS
CREATE POLICY "Users can view their own achievements"
    ON public.user_achievements FOR SELECT
    USING (auth.uid() = user_id);

-- USER DAILY MISSIONS
CREATE POLICY "Users can view their own daily missions"
    ON public.user_daily_missions FOR SELECT
    USING (auth.uid() = user_id);

-- XP AUDIT LOG
CREATE POLICY "Users can view their own XP history"
    ON public.xp_audit_log FOR SELECT
    USING (auth.uid() = user_id);
