import { Box, Button, Heading, Text, Stack } from "@chakra-ui/react";

export default function QuestionCard({ question, onSubmit, onSkip }) {
  return (
    <Box p={6} bg="white" shadow="md" borderRadius="md" maxW="xl" mx="auto" mt={10}>
      <Heading size="md" mb={4}>{question.question}</Heading>
      <Stack spacing={3}>
        {question.options.map((opt, idx) => (
          <Button key={idx} variant="outline" onClick={() => onSubmit(opt === question.correctAnswer ? 1 : 0)}>
            {opt}
          </Button>
        ))}
      </Stack>
      <Button mt={4} colorScheme="gray" onClick={onSkip}>
        Skip
      </Button>
    </Box>
  );
}
