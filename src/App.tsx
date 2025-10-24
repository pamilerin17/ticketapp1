// import { useState } from 'react'


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/Landing/Landing';
import Login from './components/Login/Login';
import Signup from './components/Sign/Sign';
import Dashboard from './components/Dashboard/Dashboard';

import Protected from './components/Protected/Protected';
import Ticket from './components/ticket/Ticket'
import './App.css'

export default function App() {
  return (
  <Router>
  <Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/auth/login" element={<Login />} />
  <Route path="/auth/signup" element={<Signup />} />
  <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
  <Route path="/tickets" element={<Protected><Ticket /></Protected>} />
  <Route path="*" element={<Navigate to="/" />} />
  </Routes>
  </Router>
  );
  }
