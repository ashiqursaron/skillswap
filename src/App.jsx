import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import SkillDetails from "./pages/SkillDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import UpdateProfile from "./pages/UpdateProfile";
import ForgotPassword from "./pages/ForgotPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import AOS from "aos";
import { Toaster } from "react-hot-toast";

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 600 });
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="skill/:skillId" element={
            <ProtectedRoute><SkillDetails /></ProtectedRoute>
          } />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          } />
          <Route path="profile/update" element={
            <ProtectedRoute><UpdateProfile /></ProtectedRoute>
          } />
          <Route path="forgot-password" element={<ForgotPassword />} />
          {/* fallback */}
          <Route path="*" element={<div style={{padding:20}}>404 - Not Found</div>} />
        </Route>
      </Routes>
    </>
  );
}
