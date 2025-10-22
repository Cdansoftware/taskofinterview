
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LogIn from "./pages/login/Login";
import Dashboard from "./pages/dashboard/Dashboard";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LogIn />} />
          <Route path="/dashboard" element={ <Dashboard/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
