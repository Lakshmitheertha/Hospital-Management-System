import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { api } from "../api"
import "./Login.css"

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name:"", email:"", password:"", role:"admin" })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(""); setSuccess("")
    setLoading(true)
    try {
      if (isRegister) {
        await api.register({ name:form.name, email:form.email, password:form.password, role:form.role })
        setSuccess("Registered successfully! Please login.")
        setIsRegister(false)
        setForm({ name:"", email:"", password:"", role:"admin" })
      } else {
        await login(form.email, form.password)
        navigate("/dashboard")
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-icon">🏥</div>
        <h1>HMS Hospital</h1>
        <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

        {error   && <p style={{ color:"red",   background:"#fff0f0", padding:"10px", borderRadius:"8px", marginBottom:"12px", fontSize:"14px" }}>{error}</p>}
        {success && <p style={{ color:"green", background:"#f0fff4", padding:"10px", borderRadius:"8px", marginBottom:"12px", fontSize:"14px" }}>{success}</p>}

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
          )}
          <input name="email" type="email" placeholder="Enter Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Enter Password" value={form.password} onChange={handleChange} required />
          {isRegister && (
            <select name="role" value={form.role} onChange={handleChange}
              style={{ padding:"14px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"15px", background:"#f8fafc" }}>
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
            </select>
          )}
          <button type="submit" disabled={loading}>
            {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
          </button>
        </form>

        {/* Toggle Register/Login */}
        <p style={{ marginTop:"16px", color:"#666", fontSize:"14px" }}>
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <span onClick={() => { setIsRegister(!isRegister); setError(""); setSuccess("") }}
            style={{ color:"#2563eb", cursor:"pointer", fontWeight:"bold" }}>
            {isRegister ? "Login" : "Register"}
          </span>
        </p>

        <p className="footer-text">Secure Hospital Management Portal</p>

        {/* ✅ Back to Home — paste it here */}
        <p style={{ marginTop:"8px", fontSize:"14px" }}>
          <span onClick={() => navigate("/")}
            style={{ color:"#2563eb", cursor:"pointer", fontWeight:"bold" }}>
            ← Back to Home
          </span>
        </p>

      </div>
    </div>
  )
}

export default Login