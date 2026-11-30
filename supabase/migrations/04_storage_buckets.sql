-- ========================================================
-- ENGLISH SAATHI: Supabase Storage Buckets & Policies
-- Migration 04: Buckets for Avatars, Speech Recordings & Lesson Audio
-- ========================================================

-- Insert buckets into storage.buckets if they do not exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
    ('avatars', 'avatars', false, 2097152, ARRAY['image/png', 'image/jpeg', 'image/webp']),
    ('speech-recordings', 'speech-recordings', false, 5242880, ARRAY['audio/webm', 'audio/wav', 'audio/ogg', 'audio/mp4']),
    ('lesson-audio', 'lesson-audio', true, 10485760, ARRAY['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'])
ON CONFLICT (id) DO UPDATE SET
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- --------------------------------------------------------
-- STORAGE POLICIES: avatars
-- User can read and write only their own folder (folder name matches auth.uid())
-- --------------------------------------------------------
CREATE POLICY "Users can upload their own avatar"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'avatars'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can update their own avatar"
    ON storage.objects FOR UPDATE
    USING (
        bucket_id = 'avatars'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can read their own avatar"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'avatars'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can delete their own avatar"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'avatars'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

-- --------------------------------------------------------
-- STORAGE POLICIES: speech-recordings
-- Private, user-isolated folder; user can read, insert, delete only their own
-- --------------------------------------------------------
CREATE POLICY "Users can upload their speech recordings"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'speech-recordings'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can read their speech recordings"
    ON storage.objects FOR SELECT
    USING (
        bucket_id = 'speech-recordings'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can delete their speech recordings"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'speech-recordings'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

-- --------------------------------------------------------
-- STORAGE POLICIES: lesson-audio
-- Publicly readable, writeable only by service_role
-- --------------------------------------------------------
CREATE POLICY "Public read for lesson audio"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'lesson-audio');
