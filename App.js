import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import { useSelector } from "react-redux";

function PrivateRoute({ children }) {
  const { isAuth } = useSelector((state) => state.auth);
  return isAuth ? children : <Navigate to="/" />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/quiz" element={<PrivateRoute><Quiz /></PrivateRoute>} />
        <Route path="/result" element={<PrivateRoute><Result /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
