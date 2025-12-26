import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <Routes>
      <Route element={<Home />} path="/"></Route>
      <Route element={<SignUp />} path="/signup"></Route>
      <Route element={<Login />} path="/login"></Route>
      <Route element={<Profile />} path="/profile"></Route>
    </Routes>
  );
};

export default App;