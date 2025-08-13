import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ChatBot from './components/AI/ChatBot';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Leaderboard from './pages/Leaderboard';
import Admin from './pages/Admin';
import Payment from './pages/Payment';
import Instructors from './pages/Instructors';
import InstructorProfile from './pages/InstructorProfile';

function AppContent() {
  const { state, dispatch } = useApp();

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/payment/:courseId" element={<Payment />} />
            <Route path="/instructors" element={<Instructors />} />
            <Route path="/instructors/:id" element={<InstructorProfile />} />
          </Routes>
        </main>
        <Footer />
        <ChatBot 
          isOpen={state.isChatOpen} 
          onToggle={(open) => dispatch({ type: 'TOGGLE_CHAT', payload: open })}
        />
      </div>
    </Router>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;