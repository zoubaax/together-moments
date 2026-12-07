-- Run once in the Supabase SQL editor. Objects are private and accessed through the API.
INSERT INTO storage.buckets (id, name, public, allowed_mime_types)
VALUES ('together-photos', 'together-photos', false, ARRAY['image/jpeg'])
ON CONFLICT (id) DO NOTHING;
