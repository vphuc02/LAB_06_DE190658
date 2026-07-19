import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import QuizView from './components/QuizView';
import ReviewView from './components/ReviewView';
import ResultView from './components/ResultView';
import FooterButtons from './components/FooterButtons';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/">About</Link></li>
            <li><Link to="/">News</Link></li>
            <li><Link to="/quizzes">Quiz</Link></li>
            <li><Link to="/">Contact</Link></li>
          </ul>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/quizzes" replace />} />
            <Route path="/quizzes" element={<QuizView />} />
            <Route path="/quiz/review" element={<ReviewView />} />
            <Route path="/quiz/result" element={<ResultView />} />
          </Routes>
        </main>

        <FooterButtons />
      </div>
    </Router>
  );
}

export default App;
