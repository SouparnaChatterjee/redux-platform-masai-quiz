import { useDispatch, useSelector } from "react-redux";
import { Box, Button, Input, Stack, Heading, Text } from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";
import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE } from "../redux/actionTypes";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    dispatch({ type: LOGIN_REQUEST });
    try {
      const res = await axios.post("https://reqres.in/api/login", {
        email,
        password,
      });
      dispatch({ type: LOGIN_SUCCESS, payload: res.data.token });
      navigate("/quiz");
    } catch (err) {
      dispatch({ type: LOGIN_FAILURE, payload: "Invalid credentials" });
    }
  };

  return (
    <Box maxW="sm" mx="auto" mt={20} p={6} shadow="md" bg="white" borderRadius="md">
      <Heading mb={4}>Login</Heading>
      <Stack spacing={3}>
        <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button colorScheme="teal" onClick={handleLogin} isLoading={loading}>
          Login
        </Button>
        {error && <Text color="red.500">{error}</Text>}
      </Stack>
    </Box>
  );
}
