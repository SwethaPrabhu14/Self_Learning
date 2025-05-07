# Applying Database Migrations

This document explains how to apply database migrations to your Supabase project.

## About the Video Notes Feature

The Video Note Maker component now supports saving notes to Supabase. When you click "Save", your notes are stored in a `video_notes` table, which allows them to persist between sessions. When you reopen the page and select the same video, your saved notes will be loaded automatically.

## Database Schema

The database schema includes a `video_notes` table with the following structure:

```sql
CREATE TABLE public.video_notes (
  id BIGSERIAL PRIMARY KEY,
  video_id TEXT NOT NULL UNIQUE,
  video_title TEXT NOT NULL,
  notes_content TEXT NOT NULL,
  last_updated TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

## Applying Migrations Manually

1. Log in to your Supabase dashboard at https://app.supabase.com
2. Select your project
3. Go to the SQL Editor
4. Create a new query
5. Copy and paste the SQL from `supabase/migrations/20240807_create_video_notes.sql`
6. Run the query

## Automatic Migrations (Advanced)

For development environments, you can use the script in `scripts/apply-migrations.js` to apply migrations:

1. Make sure you have a service role key for your Supabase project
2. Set the environment variable `SUPABASE_SERVICE_KEY` with your service role key
3. Run the migration script:

```bash
node scripts/apply-migrations.js
```

## Troubleshooting

If you encounter any issues:

1. Check the Supabase logs in the dashboard
2. Ensure your Supabase client is properly configured in `src/integrations/supabase/client.ts`
3. Verify that your database permissions allow public access to the `video_notes` table 