import { QUIZ_REQUEST, QUIZ_SUCCESS, QUIZ_FAILURE, NEXT_QUESTION, SUBMIT_ANSWER } from "./actionTypes";

const initialState = {
  loading: false,
  questions: [],
  currentIndex: 0,
  score: 0,
  error: null,
};

export const quizReducer = (state = initialState, action) => {
  switch (action.type) {
    case QUIZ_REQUEST:
      return { ...state, loading: true };
    case QUIZ_SUCCESS:
      return { ...state, loading: false, questions: action.payload };
    case QUIZ_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case NEXT_QUESTION:
      return { ...state, currentIndex: state.currentIndex + 1 };
    case SUBMIT_ANSWER:
      return { ...state, score: state.score + action.payload };
    default:
      return state;
  }
};
