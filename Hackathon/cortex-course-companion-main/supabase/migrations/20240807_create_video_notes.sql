-- Create the video_notes table
CREATE TABLE IF NOT EXISTS public.video_notes (
  id BIGSERIAL PRIMARY KEY,
  video_id TEXT NOT NULL UNIQUE,
  video_title TEXT NOT NULL,
  notes_content TEXT NOT NULL,
  last_updated TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Set up RLS policies
ALTER TABLE public.video_notes ENABLE ROW LEVEL SECURITY;

-- Allow public access for now (in a real app, we would restrict by user ID)
CREATE POLICY "Allow public access to video_notes"
  ON public.video_notes
  USING (true)
  WITH CHECK (true);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_video_notes_video_id ON public.video_notes (video_id); 