import "./App.css";
import "./index.css"
import { Route, Routes } from "react-router-dom";
import Signup1 from "./pages/Signup1";
import Signup2 from "./pages/Signup2";
import Signup3 from "./pages/Signup3";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import ForgetPassword from "./pages/ForgetPassword";
import EventsPage from "./pages/EventsPage";
import NetworkPage from "./pages/NetworkPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgetPassword />} />
      <Route path="/signup1" element={<Signup1 />} />
      <Route path="/signup2" element={<Signup2 />} />
      <Route path="/signup3" element={<Signup3 />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/network" element={<NetworkPage />} />
    </Routes>
  );
}

export default App;
