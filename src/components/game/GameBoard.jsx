import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AnswerChoice from "./AnswerChoice.jsx";
import ProgressStars from "./ProgressStars.jsx";
import ScoreSummary from "./ScoreSummary.jsx";
import { playEffectAudio, playPromptAudio, stopAllAudio } from "../../services/audio.js";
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

function SpeakerIcon() {
  return (
    <svg className="speaker-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M4 12.5v7h5l7 6V6.5l-7 6H4Z" fill="currentColor" />
      <path d="M21 11a7 7 0 0 1 0 10M24.5 7.5a12 12 0 0 1 0 17" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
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
  const [round, setRound] = useState(0);
  const advanceTimeoutRef = useRef(null);

  const answer = questions[index];
  // The interface language represents the language the learner already speaks.
  // The game therefore presents words in the language they are learning.
  const promptLanguage = language === "it" ? "en" : "it";

  const beginGame = useCallback(() => {
    window.clearTimeout(advanceTimeoutRef.current);
    stopAllAudio();
    setQuestions(shuffled(category.items));
    setIndex(0);
    setScore(0);
    setMissed([]);
    setChoiceStates({});
    setHadWrongAttempt(false);
    setFinished(false);
    setRound((value) => value + 1);
  }, [category]);

  useEffect(() => () => {
    window.clearTimeout(advanceTimeoutRef.current);
    stopAllAudio();
  }, []);

  useEffect(() => {
    if (!answer || finished) return;
    setChoices(makeChoices(category, answer));
    setChoiceStates({});
    setHadWrongAttempt(false);
    playPromptAudio(answer.audio[promptLanguage]).catch(() => {});
  }, [answer, category, promptLanguage, finished, round]);

  const missedIds = useMemo(() => new Set(missed.map((item) => item.id)), [missed]);

  function choose(item) {
    if (!answer || choiceStates.correct) return;
    if (item.id !== answer.id) {
      setChoiceStates((states) => ({ ...states, [item.id]: "wrong" }));
      if (!hadWrongAttempt) {
        setHadWrongAttempt(true);
        if (!missedIds.has(answer.id)) setMissed((items) => [...items, answer]);
      }
      playEffectAudio("/assets/audio/effects/gameOver.wav").catch(() => {});
      return;
    }

    setChoiceStates((states) => ({ ...states, [item.id]: "correct", correct: true }));
    if (!hadWrongAttempt) setScore((value) => value + 1);
    playEffectAudio("/assets/audio/effects/correctAnswer.wav").catch(() => {});

    advanceTimeoutRef.current = window.setTimeout(() => {
      if (index + 1 >= questions.length) {
        const finalScore = score + (hadWrongAttempt ? 0 : 1);
        const finalMissed = hadWrongAttempt && !missedIds.has(answer.id) ? [...missed, answer] : missed;
        setFinished(true);
        playEffectAudio("/assets/audio/effects/gameWon.wav").catch(() => {});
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
        <div className="prompt-row">
          <h1>{answer?.translations[promptLanguage]}</h1>
          <button className="sound-button" type="button" onClick={() => playPromptAudio(answer.audio[promptLanguage]).catch(() => {})} aria-label={t("Play pronunciation", "Ascolta la pronuncia")}>
            <SpeakerIcon />
          </button>
        </div>
      </div>
      <div className={`answer-grid ${category.choiceType === "color" ? "color-grid" : ""}`}>
        {choices.map((item) => <AnswerChoice key={item.id} item={item} type={category.choiceType} state={choiceStates[item.id]} onSelect={choose} />)}
      </div>
      <p className="score-live">{t("First-try score", "Punteggio al primo tentativo")}: {score}</p>
    </section>
  );
}
