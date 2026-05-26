import React, { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AppProvider } from "@/context/AppContext";

import Login from "@/screens/Login";
import OtpVerification from "@/screens/OtpVerification";
import AccessCode from "@/screens/AccessCode";
import Onboarding from "@/screens/Onboarding";
import Communities from "@/screens/Communities";
import InviteResult from "@/screens/InviteResult";
import Dashboard from "@/screens/Dashboard";
import MyCourses from "@/screens/MyCourses";
import CourseDetail from "@/screens/CourseDetail";
import LessonPlayer from "@/screens/LessonPlayer";
import TestAttempt from "@/screens/TestAttempt";
import LiveClasses from "@/screens/LiveClasses";
import Profile from "@/screens/Profile";

function ScrollToTopOnRouteChange() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  return null;
}

function App() {
  return (
    <AppProvider>
      <div className="App">
        <BrowserRouter>
          <ScrollToTopOnRouteChange />
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/otp" element={<OtpVerification />} />
            <Route path="/access-code" element={<AccessCode />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/communities" element={<Communities />} />
            <Route path="/invite-result" element={<InviteResult />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/my-courses" element={<MyCourses />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/course/:id/lesson/:lessonId" element={<LessonPlayer />} />
            <Route path="/course/:id/test/:testId" element={<TestAttempt />} />
            <Route path="/live-classes" element={<LiveClasses />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" richColors />
      </div>
    </AppProvider>
  );
}

export default App;
