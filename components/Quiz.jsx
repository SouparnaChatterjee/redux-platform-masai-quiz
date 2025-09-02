import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { QUIZ_REQUEST, QUIZ_SUCCESS, QUIZ_FAILURE, NEXT_QUESTION, SUBMIT_ANSWER } from "../redux/actionTypes";
import QuestionCard from "./QuestionCard";
import { Spinner, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, questions, currentIndex } = useSelector((state) => state.quiz);

  useEffect(() => {
    const fetchQuiz = async () => {
      dispatch({ type: QUIZ_REQUEST });
      try {
        const res = await axios.get("https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/get-quiz");
        dispatch({ type: QUIZ_SUCCESS, payload: res.data.data });
      } catch (err) {
        dispatch({ type: QUIZ_FAILURE, payload: err.message });
      }
    };
    fetchQuiz();
  }, [dispatch]);

  const handleSubmit = (scoreInc) => {
    dispatch({ type: SUBMIT_ANSWER, payload: scoreInc });
    if (currentIndex + 1 < questions.length) {
      dispatch({ type: NEXT_QUESTION });
    } else {
      navigate("/result");
    }
  };

  const handleSkip = () => {
    if (currentIndex + 1 < questions.length) {
      dispatch({ type: NEXT_QUESTION });
    } else {
      navigate("/result");
    }
  };

  if (loading) {
    return <Flex justify="center" align="center" minH="80vh"><Spinner size="xl" /></Flex>;
  }

  if (questions.length === 0) return null;

  return (
    <QuestionCard
      question={questions[currentIndex]}
      onSubmit={handleSubmit}
      onSkip={handleSkip}
    />
  );
}
