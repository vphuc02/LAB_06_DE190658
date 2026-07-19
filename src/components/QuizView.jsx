import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAnswer } from '../features/quiz/quizSlice';

const QuizView = () => {
  const dispatch = useDispatch();
  const { questions, userAnswers } = useSelector((state) => state.quiz);
  const [currentIndex, setCurrentIndex] = useState(0);

  const question = questions[currentIndex];
  const selectedAnswer = userAnswers[question.id];

  const handleSelect = (option) => {
    dispatch(selectAnswer({ questionId: question.id, answer: option }));
  };

  const goFirst = () => setCurrentIndex(0);
  const goPrev = () => setCurrentIndex((prev) => Math.max(0, prev - 1));
  const goNext = () => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
  const goLast = () => setCurrentIndex(questions.length - 1);

  return (
    <div className="quiz-view">
      <div className="banner">
        <h2>JavaScript Quiz</h2>
      </div>

      <div className="question-container">
        <h3>Q.{question.id} {question.text}</h3>
        
        <div className="options-grid">
          {question.options.map((option, idx) => (
            <div 
              key={idx} 
              className="option-btn-wrapper"
              onClick={() => handleSelect(option)}
            >
              <input 
                type="radio" 
                name={`question-${question.id}`}
                checked={selectedAnswer === option}
                onChange={() => handleSelect(option)}
              />
              <label>{option}</label>
            </div>
          ))}
        </div>

        <div className="pagination">
          <button onClick={goFirst}>First</button>
          <button onClick={goPrev}>Prev</button>
          <button onClick={goNext}>Next</button>
          <button onClick={goLast}>Last</button>
        </div>
      </div>
    </div>
  );
};

export default QuizView;
