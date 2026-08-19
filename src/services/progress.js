import { supabase } from "../lib/supabase.js";

export async function saveGameResult({ userId, category, difficulty, score, totalQuestions, missedWordIds }) {
  if (!supabase || !userId) return;
  const { error } = await supabase.from("game_results").insert({
    user_id: userId,
    category,
    difficulty: difficulty || null,
    score,
    total_questions: totalQuestions,
    missed_word_ids: missedWordIds,
  });
  if (error) console.error("Could not save the game result", error.message);
}

export async function getProgress(userId) {
  if (!supabase || !userId) return [];
  const { data, error } = await supabase
    .from("game_results")
    .select("id, category, difficulty, score, total_questions, completed_at")
    .eq("user_id", userId)
    .order("completed_at", { ascending: false });
  if (error) throw error;
  return data;
}
