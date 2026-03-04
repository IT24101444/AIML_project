import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MotherDashboard from './components/MotherDashboard'
import BookAppointments from './components/BookAppointments'
import ChildDashboard from './components/ChildDashboard'
import DoctorDashboard from './components/DoctorDashboard'
import CreateMidwife from './components/CreateMidwife'
import ChildFeedingDetails from './components/ChildFeedingDetails'
import ViewFoodLog from './components/ViewFoodLog'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/api/v1/motherDashborad" element={<MotherDashboard />} />
        <Route path="/api/v1/bookAppointment" element={<BookAppointments />} />
        <Route path="/api/v1/childDashboard" element={<ChildDashboard />} />
        <Route path="/api/v1/doctorDashboard" element={<DoctorDashboard />} />
        <Route path="/api/v1/createMidwife" element={<CreateMidwife />} />
        <Route path="/api/v1/childFeedingDetails" element={<ChildFeedingDetails />} />
        <Route path="/api/v1/viewFoodlog" element={<ViewFoodLog />} />
        {/* Redirect root to dashboard */}
        <Route path="*" element={<Navigate to="/api/v1/motherDashborad" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

