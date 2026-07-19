import React from 'react';
import { useSelector } from 'react-redux';

const ReviewView = () => {
  const { questions, userAnswers } = useSelector((state) => state.quiz);

  return (
    <div className="review-view">
      <div className="banner">
        <h2>Quiz Review</h2>
      </div>
      
      <div className="review-grid">
        {questions.map((q) => {
          const isAnswered = !!userAnswers[q.id];
          return (
            <div key={q.id} className={`review-card ${isAnswered ? 'answered' : ''}`}>
              <p>Question No {q.id}</p>
              <strong>{isAnswered ? 'Answered' : 'Not Answered'}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReviewView;
