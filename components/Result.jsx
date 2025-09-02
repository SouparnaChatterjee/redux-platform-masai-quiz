import { useSelector } from "react-redux";
import { Box, Heading, Text } from "@chakra-ui/react";

export default function Result() {
  const { score, questions } = useSelector((state) => state.quiz);

  return (
    <Box textAlign="center" mt={20}>
      <Heading mb={4}>Quiz Completed 🎉</Heading>
      <Text fontSize="xl">Your Score: {score} / {questions.length}</Text>
    </Box>
  );
}
