import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAnswer, checkAnswersAsync, resetQuiz } from '../features/quiz/quizSlice';

const Quiz = () => {
  const dispatch = useDispatch();
  const { questions, userAnswers, showResults, isChecking } = useSelector((state) => state.quiz);

  const handleSelectAnswer = (questionId, answer) => {
    if (!showResults) {
      dispatch(selectAnswer({ questionId, answer }));
    }
  };

  const handleCheckAnswers = () => {
    dispatch(checkAnswersAsync());
  };

  const handleReset = () => {
    dispatch(resetQuiz());
  };

  return (
    <div className="quiz-container">
      <h2>Take the Quiz</h2>
      {questions.length === 0 ? (
        <p>No questions available. Please add some first.</p>
      ) : (
        <div className="questions-list">
          {questions.map((q, index) => {
            const selected = userAnswers[q.id];
            const isCorrect = selected === q.correctAnswer;
            
            return (
              <div key={q.id} className="question-card">
                <h3>{index + 1}. {q.text}</h3>
                <div className="options-grid">
                  {q.options.map((option, i) => {
                    let optionClass = "option-btn";
                    
                    if (selected === option) {
                      optionClass += " selected";
                    }
                    
                    if (showResults) {
                      if (option === q.correctAnswer) {
                        optionClass += " correct";
                      } else if (selected === option && selected !== q.correctAnswer) {
                        optionClass += " incorrect";
                      }
                    }

                    return (
                      <button
                        key={i}
                        className={optionClass}
                        onClick={() => handleSelectAnswer(q.id, option)}
                        disabled={showResults || isChecking}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {showResults && (
                  <div className={`result-msg ${isCorrect ? 'text-success' : 'text-danger'}`}>
                    {selected ? 
                      (isCorrect ? "Correct!" : `Incorrect. The correct answer is: ${q.correctAnswer}`) 
                      : "You didn't answer this question."}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {questions.length > 0 && (
        <div className="quiz-actions">
          {!showResults ? (
            <button 
              className="primary-btn check-btn" 
              onClick={handleCheckAnswers}
              disabled={isChecking}
            >
              {isChecking ? "Checking..." : "Check Answers"}
            </button>
          ) : (
            <button className="secondary-btn" onClick={handleReset}>
              Retry Quiz
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Quiz;
