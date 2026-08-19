# Learn & Play Italian English

A React and JavaScript vocabulary-learning app with optional Supabase accounts and separate progress for each game.

## Planned first version

- Guest play
- Email/password and Google sign-in through Supabase
- Animals, colors, and fruit games
- English-to-Italian and Italian-to-English modes
- Separate scores and saved progress per game
- Review of missed words after every completed game

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add the Supabase project values when available.
3. Start the app with `npm run dev`.

## Supabase setup

1. Create a Supabase project.
2. Open the SQL Editor and run `supabase/migrations/202608130001_initial_schema.sql`.
3. Enable the Google provider under Authentication > Providers and add the Google OAuth client ID and secret.
4. Add the local and Render URLs under Authentication > URL Configuration.
5. Copy `.env.example` to `.env.local` and enter the project URL and publishable key.

Guest play works without Supabase. Account login and saved progress activate when the two environment values are present.
