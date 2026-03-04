import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MotherDashboard from './components/MotherDashboard'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/api/v1/motherDashborad" element={<MotherDashboard />} />
        {/* Redirect root to dashboard */}
        <Route path="*" element={<Navigate to="/api/v1/motherDashborad" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
