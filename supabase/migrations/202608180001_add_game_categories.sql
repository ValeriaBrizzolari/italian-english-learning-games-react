alter table public.game_results
drop constraint if exists game_results_category_check;

alter table public.game_results
add constraint game_results_category_check
check (category in ('animals', 'colors', 'fruit', 'vegetables', 'vehicles', 'clothes'));
