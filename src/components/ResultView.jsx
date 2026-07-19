import React from 'react';
import { useSelector } from 'react-redux';

const ResultView = () => {
  const { questions, userAnswers } = useSelector((state) => state.quiz);

  return (
    <div className="result-view">
      <div className="banner">
        <h2>Quiz Review</h2>
      </div>

      <div className="result-list">
        {questions.map((q) => {
          const selected = userAnswers[q.id];
          const isCorrect = selected === q.correctAnswer;

          return (
            <div 
              key={q.id} 
              className={`result-card ${isCorrect ? 'correct-card' : 'incorrect-card'}`}
            >
              <h3>Q{q.id}. {q.text}</h3>
              <div className="result-options">
                {q.options.map((option, idx) => (
                  <div key={idx} className="result-option-wrapper">
                    <input 
                      type="radio" 
                      checked={selected === option} 
                      readOnly 
                    />
                    <label style={{ 
                      opacity: selected === option ? 1 : 0.6,
                      color: selected === option ? (isCorrect ? '#2c7a7b' : '#c53030') : 'inherit'
                    }}>
                      {option}
                    </label>
                  </div>
                ))}
              </div>
              <div className="right-answer-block">
                Right answer is: <strong>{q.correctAnswer}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultView;
