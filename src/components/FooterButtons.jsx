import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { checkAnswersAsync } from '../features/quiz/quizSlice';

const FooterButtons = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = () => {
    dispatch(checkAnswersAsync());
    navigate('/quiz/result');
  };

  return (
    <div className="footer-buttons">
      <button className="footer-btn" onClick={() => navigate('/quizzes')}>Quiz</button>
      <button className="footer-btn" onClick={() => navigate('/quiz/review')}>Quiz Review</button>
      <button className="footer-btn submit-btn" onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default FooterButtons;
