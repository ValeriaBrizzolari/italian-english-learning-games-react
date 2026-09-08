# Learn & Play Italian ↔ English

[**Play the live game →**](https://learn-and-play-italian-english.onrender.com/)

A bilingual React vocabulary-learning platform for practising Italian and English through short picture-based games.

## Features

- Six vocabulary categories: animals, colours, fruit, vegetables, clothes, and vehicles
- Multiple difficulty levels
- Italian-to-English and English-to-Italian modes
- Picture and pronunciation audio prompts
- Responsive guest play across desktop, phone, and tablet
- Email/password and Google authentication through Supabase
- Separate scores and saved progress for each game
- Review of missed words after a completed game

## Built with

- React
- Vite
- JavaScript and CSS
- Supabase Authentication and PostgreSQL
- Render

## Run locally

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and add the Supabase values if you want account login and saved progress.

3. Start the development server:

   ```bash
   npm run dev
   ```

Guest play works without Supabase configuration.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/migrations/202608130001_initial_schema.sql` in the SQL Editor.
3. Enable the Google provider under **Authentication → Providers** and add the OAuth client ID and secret.
4. Add the local and Render addresses under **Authentication → URL Configuration**.
5. Add the project URL and publishable key to `.env.local`.

## Production build

```bash
npm run build
```
