import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"

import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import Landing from "./pages/Landing"        // ← NEW
import Dashboard from "./pages/Dashboard"
import Patients from "./pages/Patients"
import Doctors from "./pages/Doctors"
import Appointments from "./pages/Appointments"
import MedicalRecords from "./pages/MedicalRecords"
import Billing from "./pages/Billing"
import Reports from "./pages/Reports"
import Login from "./pages/Login"
import "./App.css"

function Layout({ children }) {
  return (
    <div className="container">
      <Sidebar />
      <div className="main">
        <Header />
        {children}
      </div>
    </div>
  )
}

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" replace />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                element={<Landing />} />        {/* ← Landing page */}
        <Route path="/login"           element={<Login />} />          {/* ← Login now at /login */}
        <Route path="/dashboard"       element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/patients"        element={<PrivateRoute><Patients /></PrivateRoute>} />
        <Route path="/doctors"         element={<PrivateRoute><Doctors /></PrivateRoute>} />
        <Route path="/appointments"    element={<PrivateRoute><Appointments /></PrivateRoute>} />
        <Route path="/medical-records" element={<PrivateRoute><MedicalRecords /></PrivateRoute>} />
        <Route path="/billing"         element={<PrivateRoute><Billing /></PrivateRoute>} />
        <Route path="/reports"         element={<PrivateRoute><Reports /></PrivateRoute>} />
        <Route path="*"                element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
