import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaUserInjured, FaUserMd, FaCalendarCheck, FaHospital } from "react-icons/fa"
import { api } from "../api"
import { useAuth } from "../context/AuthContext"

function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ patients:0, doctors:0, todayAppointments:0, appointments:0 })
  const [recentAppointments, setRecentAppointments] = useState([])

  useEffect(() => {
    api.getStats().then(setStats).catch(console.error)
    api.getAppointments()
      .then(res => setRecentAppointments(res.data.slice(0, 4)))
      .catch(console.error)
  }, [])

  return (
    <div className="dashboard">
      <div className="hero-card">
        <div className="hero-left">
          <h1>Admin Control Panel 🛡️</h1>
          <p>Full access to all hospital operations and data.</p>
          <button onClick={() => navigate('/reports')}>View Reports</button>
        </div>
        <div className="hero-right">
          <img src="https://cdn-icons-png.flaticon.com/512/387/387561.png" alt="hospital" />
        </div>
      </div>

      <div className="stats">
        <div className="stat-card"><div className="icon-circle"><FaUserInjured /></div><div><h3>Total Patients</h3><h1>{stats.patients}</h1></div></div>
        <div className="stat-card"><div className="icon-circle"><FaUserMd /></div><div><h3>Total Doctors</h3><h1>{stats.doctors}</h1></div></div>
        <div className="stat-card"><div className="icon-circle"><FaCalendarCheck /></div><div><h3>Today's Appointments</h3><h1>{stats.todayAppointments}</h1></div></div>
        <div className="stat-card"><div className="icon-circle"><FaHospital /></div><div><h3>Total Appointments</h3><h1>{stats.appointments}</h1></div></div>
      </div>

      <div className="bottom-section">
        <div className="appointments">
          <h2>Recent Appointments</h2>
          <table>
            <thead><tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {recentAppointments.length === 0 ? (
                <tr><td colSpan="4" style={{ textAlign:"center", color:"#999" }}>No appointments yet</td></tr>
              ) : recentAppointments.map(a => (
                <tr key={a._id}>
                  <td>{a.patientId?.name || "—"}</td>
                  <td>{a.doctorId?.name || "—"}</td>
                  <td>{a.date?.slice(0,10) || "—"}</td>
                  <td><span className={a.status === "Scheduled" ? "pending" : "confirmed"}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-card" onClick={() => navigate('/patients')}>➕ Add Patient</div>
          <div className="action-card" onClick={() => navigate('/doctors')}>🩺 Add Doctor</div>
          <div className="action-card" onClick={() => navigate('/appointments')}>📅 New Appointment</div>
          <div className="action-card" onClick={() => navigate('/billing')}>💰 Manage Billing</div>
          <div className="action-card" onClick={() => navigate('/reports')}>📊 Generate Report</div>
        </div>
      </div>
    </div>
  )
}

// ======= DOCTOR DASHBOARD =======
function DoctorDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState([])
  const [stats, setStats] = useState({ total:0, scheduled:0, completed:0 })

  useEffect(() => {
    api.getAppointments()
      .then(res => {
        const all = res.data
        setAppointments(all.slice(0, 6))
        setStats({
          total:     all.length,
          scheduled: all.filter(a => a.status === "Scheduled").length,
          completed: all.filter(a => a.status === "Completed").length,
        })
      }).catch(console.error)
  }, [])

  return (
    <div className="dashboard">
      <div className="hero-card">
        <div className="hero-left">
          <h1>Welcome, {user?.name} 👨‍⚕️</h1>
          <p>View your appointments and manage patient medical records.</p>
          <button onClick={() => navigate('/appointments')}>View Appointments</button>
        </div>
        <div className="hero-right">
          <img src="https://cdn-icons-png.flaticon.com/512/387/387561.png" alt="doctor" />
        </div>
      </div>

      <div className="stats">
        <div className="stat-card"><div className="icon-circle"><FaCalendarCheck /></div><div><h3>Total Appointments</h3><h1>{stats.total}</h1></div></div>
        <div className="stat-card"><div className="icon-circle"><FaUserInjured /></div><div><h3>Scheduled</h3><h1>{stats.scheduled}</h1></div></div>
        <div className="stat-card"><div className="icon-circle"><FaHospital /></div><div><h3>Completed</h3><h1>{stats.completed}</h1></div></div>
      </div>

      <div className="bottom-section">
        <div className="appointments">
          <h2>My Appointments</h2>
          <table>
            <thead><tr><th>Patient</th><th>Reg ID</th><th>Date</th><th>Reason</th><th>Status</th></tr></thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign:"center", color:"#999" }}>No appointments</td></tr>
              ) : appointments.map(a => (
                <tr key={a._id}>
                  <td>{a.patientId?.name || "—"}</td>
                  <td><span style={regBadge}>{a.patientId?.registrationId || "—"}</span></td>
                  <td>{a.date?.slice(0,10) || "—"}</td>
                  <td>{a.reason || "—"}</td>
                  <td><span className={a.status === "Scheduled" ? "pending" : "confirmed"}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ✅ No Generate Report here — doctor only sees medical actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-card" onClick={() => navigate('/appointments')}>📅 My Appointments</div>
          <div className="action-card" onClick={() => navigate('/medical-records')}>🩺 Add Medical Record</div>
          <div className="action-card" onClick={() => navigate('/patients')}>👤 View Patients</div>
        </div>
      </div>
    </div>
  )
}

// ======= RECEPTIONIST DASHBOARD =======
function ReceptionistDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ patients:0, todayAppointments:0, appointments:0 })
  const [recentAppointments, setRecentAppointments] = useState([])

  useEffect(() => {
    api.getStats().then(setStats).catch(console.error)
    api.getAppointments()
      .then(res => setRecentAppointments(res.data.slice(0, 4)))
      .catch(console.error)
  }, [])

  return (
    <div className="dashboard">
      <div className="hero-card">
        <div className="hero-left">
          <h1>Reception Desk 🏥</h1>
          <p>Register patients, book appointments and manage billing.</p>
          <button onClick={() => navigate('/patients')}>Register Patient</button>
        </div>
        <div className="hero-right">
          <img src="https://cdn-icons-png.flaticon.com/512/387/387561.png" alt="reception" />
        </div>
      </div>

      <div className="stats">
        <div className="stat-card"><div className="icon-circle"><FaUserInjured /></div><div><h3>Total Patients</h3><h1>{stats.patients}</h1></div></div>
        <div className="stat-card"><div className="icon-circle"><FaCalendarCheck /></div><div><h3>Today's Appointments</h3><h1>{stats.todayAppointments}</h1></div></div>
        <div className="stat-card"><div className="icon-circle"><FaHospital /></div><div><h3>Total Appointments</h3><h1>{stats.appointments}</h1></div></div>
      </div>

      <div className="bottom-section">
        <div className="appointments">
          <h2>Today's Appointments</h2>
          <table>
            <thead><tr><th>Patient</th><th>Reg ID</th><th>Doctor</th><th>Status</th></tr></thead>
            <tbody>
              {recentAppointments.length === 0 ? (
                <tr><td colSpan="4" style={{ textAlign:"center", color:"#999" }}>No appointments today</td></tr>
              ) : recentAppointments.map(a => (
                <tr key={a._id}>
                  <td>{a.patientId?.name || "—"}</td>
                  <td><span style={regBadge}>{a.patientId?.registrationId || "—"}</span></td>
                  <td>{a.doctorId?.name || "—"}</td>
                  <td><span className={a.status === "Scheduled" ? "pending" : "confirmed"}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-card" onClick={() => navigate('/patients')}>➕ Register Patient</div>
          <div className="action-card" onClick={() => navigate('/appointments')}>📅 Book Appointment</div>
          <div className="action-card" onClick={() => navigate('/billing')}>💰 Generate Bill</div>
        </div>
      </div>
    </div>
  )
}

const regBadge = {
  background:"#dbeafe", color:"#1d4ed8",
  padding:"3px 8px", borderRadius:"20px",
  fontSize:"12px", fontWeight:"bold"
}

function Dashboard() {
  const { user } = useAuth()
  if (user?.role === "doctor")       return <DoctorDashboard />
  if (user?.role === "receptionist") return <ReceptionistDashboard />
  return <AdminDashboard />
}

export default Dashboard