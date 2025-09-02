import { legacy_createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { authReducer } from "./auth.reducer";
import { quizReducer } from "./quiz.reducer";

const rootReducer = combineReducers({
  auth: authReducer,
  quiz: quizReducer,
});

export const store = legacy_createStore(rootReducer, applyMiddleware(thunk));
