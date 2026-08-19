import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AnswerChoice from "./AnswerChoice.jsx";
import ProgressStars from "./ProgressStars.jsx";
import ScoreSummary from "./ScoreSummary.jsx";
import { playAudio } from "../../services/audio.js";
import { saveGameResult } from "../../services/progress.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

function shuffled(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function makeChoices(category, answer) {
  const choiceCount = category.choiceType === "color" ? 4 : 3;
  const alternatives = shuffled(category.items.filter((item) => item.id !== answer.id)).slice(0, choiceCount - 1);
  return shuffled([answer, ...alternatives]);
}

export default function GameBoard({ category }) {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const [questions, setQuestions] = useState(() => shuffled(category.items));
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState([]);
  const [choiceStates, setChoiceStates] = useState({});
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState([]);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [finished, setFinished] = useState(false);
  const advanceTimeoutRef = useRef(null);

  const answer = questions[index];
  // The interface language represents the language the learner already speaks.
  // The game therefore presents words in the language they are learning.
  const promptLanguage = language === "it" ? "en" : "it";

  const beginGame = useCallback(() => {
    window.clearTimeout(advanceTimeoutRef.current);
    setQuestions(shuffled(category.items));
    setIndex(0);
    setScore(0);
    setMissed([]);
    setChoiceStates({});
    setHadWrongAttempt(false);
    setFinished(false);
  }, [category]);

  useEffect(() => () => window.clearTimeout(advanceTimeoutRef.current), []);

  useEffect(() => {
    if (!answer || finished) return;
    setChoices(makeChoices(category, answer));
    setChoiceStates({});
    setHadWrongAttempt(false);
    playAudio(answer.audio[promptLanguage]).catch(() => {});
  }, [answer, category, promptLanguage, finished]);

  const missedIds = useMemo(() => new Set(missed.map((item) => item.id)), [missed]);

  function choose(item) {
    if (!answer || choiceStates.correct) return;
    if (item.id !== answer.id) {
      setChoiceStates((states) => ({ ...states, [item.id]: "wrong" }));
      if (!hadWrongAttempt) {
        setHadWrongAttempt(true);
        if (!missedIds.has(answer.id)) setMissed((items) => [...items, answer]);
      }
      playAudio("/assets/audio/effects/gameOver.wav").catch(() => {});
      return;
    }

    setChoiceStates((states) => ({ ...states, [item.id]: "correct", correct: true }));
    if (!hadWrongAttempt) setScore((value) => value + 1);
    playAudio(answer.audio[promptLanguage]).catch(() => {});
    playAudio("/assets/audio/effects/correctAnswer.wav").catch(() => {});

    advanceTimeoutRef.current = window.setTimeout(() => {
      if (index + 1 >= questions.length) {
        const finalScore = score + (hadWrongAttempt ? 0 : 1);
        const finalMissed = hadWrongAttempt && !missedIds.has(answer.id) ? [...missed, answer] : missed;
        setFinished(true);
        playAudio("/assets/audio/effects/gameWon.wav").catch(() => {});
        if (user) saveGameResult({ userId: user.id, category: category.id, difficulty: category.level, score: finalScore, totalQuestions: questions.length, missedWordIds: finalMissed.map((word) => word.id) });
      } else {
        setIndex((value) => value + 1);
      }
    }, 900);
  }

  if (finished) return <ScoreSummary score={score} total={questions.length} missedWords={missed} onReplay={beginGame} difficultyPath={category.level ? `/games/${category.id}` : null} />;

  return (
    <section className="game-board">
      <div className="game-toolbar">
        <ProgressStars current={index} total={questions.length} />
        <div className="game-toolbar-actions">
          <button className="btn game-control-button" type="button" onClick={beginGame}>{t("Start again", "Ricomincia")}</button>
        </div>
      </div>
      <div className="prompt-area">
        <p>{category.choiceType === "color" ? t("Click the right color", "Clicca il colore giusto") : category.id === "fruit" ? t("Click the right fruit", "Clicca la frutta giusta") : category.id === "vegetables" ? t("Click the right vegetable", "Clicca la verdura giusta") : category.id === "vehicles" ? t("Click the right vehicle or machine", "Clicca il veicolo o la macchina giusta") : category.id === "clothes" ? t("Click the right item of clothing", "Clicca il vestito giusto") : t("Click the right animal", "Clicca l'animale giusto")}</p>
        <div className="prompt-row"><h1>{answer?.translations[promptLanguage]}</h1><button className="sound-button" type="button" onClick={() => playAudio(answer.audio[promptLanguage]).catch(() => {})} aria-label={t("Play pronunciation", "Ascolta la pronuncia")}>🔊</button></div>
      </div>
      <div className={`answer-grid ${category.choiceType === "color" ? "color-grid" : ""}`}>
        {choices.map((item) => <AnswerChoice key={item.id} item={item} type={category.choiceType} state={choiceStates[item.id]} onSelect={choose} />)}
      </div>
      <p className="score-live">{t("First-try score", "Punteggio al primo tentativo")}: {score}</p>
    </section>
  );
}
