import { useState, useCallback } from "react";
import QUESTIONS from "../../questions";
import Question from "./Question";
import Summary from "./Summary";

export default function Quiz() {
  const [userAnswer, setUserAnswers] = useState([]);

  const activeQuestionIndex = userAnswer.length;
  const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

  const handleSelectAnswer = useCallback(
    function handleSelectAnswer(selectedAnswer) {
      setUserAnswers((prevUserAnswers) => {
        return [...prevUserAnswers, selectedAnswer];
      });
    }, []
  );

  const handleSkipAnswer = useCallback(
    () => handleSelectAnswer(null),
    [handleSelectAnswer]
  );

  if (quizIsComplete) return <Summary userAnswers={ userAnswer } />

  const activeQuestion = QUESTIONS[activeQuestionIndex];

  return (
    <section id="quiz">
      <Question
        key={activeQuestionIndex}
        index={activeQuestionIndex}
        answers={activeQuestion.answers}
        onSelectAnswer={handleSelectAnswer}
        onSkipAnswer={handleSkipAnswer}
      />
    </section>
  );
}
