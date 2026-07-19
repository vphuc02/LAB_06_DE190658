import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addQuestion, setActiveTab } from '../features/quiz/quizSlice';

const CreateQuestion = () => {
  const dispatch = useDispatch();
  
  const [text, setText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(0);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || options.some(opt => !opt.trim())) {
      alert("Please fill in all fields.");
      return;
    }
    
    dispatch(addQuestion({
      text,
      options,
      correctAnswer: options[correctAnswerIndex]
    }));
    
    // Reset form
    setText('');
    setOptions(['', '', '', '']);
    setCorrectAnswerIndex(0);
    alert("Question added successfully!");
  };

  return (
    <div className="create-container">
      <h2>Create New Question</h2>
      <form onSubmit={handleSubmit} className="create-form">
        <div className="form-group">
          <label>Question Text:</label>
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Enter your question here"
            className="input-field"
          />
        </div>
        
        <div className="options-setup">
          <label>Answer Options:</label>
          {options.map((opt, index) => (
            <div key={index} className="option-input-group">
              <input 
                type="radio" 
                name="correctAnswer" 
                checked={correctAnswerIndex === index}
                onChange={() => setCorrectAnswerIndex(index)}
                title="Mark as correct answer"
              />
              <input 
                type="text" 
                value={opt} 
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
                className={`input-field ${correctAnswerIndex === index ? 'correct-input' : ''}`}
              />
            </div>
          ))}
          <small className="help-text">Select the radio button next to the correct answer.</small>
        </div>

        <button type="submit" className="primary-btn">Add Question</button>
      </form>
    </div>
  );
};

export default CreateQuestion;
