import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MotherDashboard from './components/MotherDashboard'
import BookAppointments from './components/BookAppointments'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/api/v1/motherDashborad" element={<MotherDashboard />} />
        <Route path="/api/v1/bookAppointment" element={<BookAppointments />} />
        {/* Redirect root to dashboard */}
        <Route path="*" element={<Navigate to="/api/v1/motherDashborad" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

