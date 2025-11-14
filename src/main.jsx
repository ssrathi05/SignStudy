import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import HeroPage from "./pages/HeroPage";
import SelectRole from "./pages/SelectRole";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import PracticeDeck from "./pages/PracticeDeck";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/select-role" element={<SelectRole />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
        <Route path="/practice" element={<PracticeDeck />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
