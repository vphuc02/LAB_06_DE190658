import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  questions: [
    {
      id: 1,
      text: "Inside which HTML element do we put the JavaScript?",
      options: ["javascript", "scripting", "script", "js"],
      correctAnswer: "script"
    },
    {
      id: 2,
      text: "What are variables used for in JavaScript Programs?",
      options: [
        "Storing numbers, dates, or other values",
        "Varying randomly",
        "Causing high-school algebra flashbacks",
        "None of these"
      ],
      correctAnswer: "Storing numbers, dates, or other values"
    },
    {
      id: 3,
      text: "Which of the following can't be done with client-side JavaScript?",
      options: [
        "Validating a form",
        "Sending a form's contents by email",
        "Storing the form's contents to a database file on the server",
        "None of the above"
      ],
      correctAnswer: "Storing the form's contents to a database file on the server"
    },
    {
      id: 4,
      text: "Which built-in method returns the length of the string?",
      options: ["length()", "size()", "index()", "None of the above"],
      correctAnswer: "length()"
    },
    {
      id: 5,
      text: "Which built-in method returns the calling string value converted to lower case?",
      options: ["toLowerCase()", "toLower()", "changeCase(case)", "None of the above"],
      correctAnswer: "toLowerCase()"
    },
    {
      id: 6,
      text: "Which of the following function of Number object returns a string value version of the current number?",
      options: ["toString()", "toFixed()", "toLocaleString()", "toPrecision()"],
      correctAnswer: "toString()"
    },
    {
      id: 7,
      text: "Which of the following function of Array object joins all elements of an array into a string?",
      options: ["concat()", "join()", "pop()", "map()"],
      correctAnswer: "join()"
    },
    {
      id: 8,
      text: "How to write an IF statement in JavaScript?",
      options: ["if i = 5", "if i == 5 then", "if (i == 5)", "if i = 5 then"],
      correctAnswer: "if (i == 5)"
    },
    {
      id: 9,
      text: "How does a WHILE loop start?",
      options: ["while i = 1 to 10", "while (i <= 10; i++)", "while (i <= 10)", "None of these"],
      correctAnswer: "while (i <= 10)"
    },
    {
      id: 10,
      text: "How can you add a comment in a JavaScript?",
      options: ["'This is a comment", "//This is a comment", "<!--This is a comment-->", "*This is a comment*"],
      correctAnswer: "//This is a comment"
    }
  ],
  userAnswers: {},
  showResults: false,
  isChecking: false
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    selectAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      state.userAnswers[questionId] = answer;
    },
    setChecking: (state, action) => {
      state.isChecking = action.payload;
    },
    checkAnswers: (state) => {
      state.showResults = true;
      state.isChecking = false;
    },
    resetQuiz: (state) => {
      state.userAnswers = {};
      state.showResults = false;
    }
  }
});

export const { 
  selectAnswer, 
  checkAnswers, 
  resetQuiz, 
  setChecking
} = quizSlice.actions;

export const checkAnswersAsync = () => (dispatch) => {
  dispatch(setChecking(true));
  setTimeout(() => {
    dispatch(checkAnswers());
  }, 100);
};

export default quizSlice.reducer;
