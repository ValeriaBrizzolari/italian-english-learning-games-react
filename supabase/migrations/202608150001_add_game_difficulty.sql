alter table public.game_results
add column difficulty text
check (difficulty is null or difficulty in ('easy', 'medium', 'hard', 'difficult', 'basic', 'advanced'));

create index game_results_user_category_difficulty_idx
on public.game_results(user_id, category, difficulty, completed_at desc);
