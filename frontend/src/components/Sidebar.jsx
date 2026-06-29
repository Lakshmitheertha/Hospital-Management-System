import { Link, useNavigate } from "react-router-dom"
import {
  FaHome, FaUserInjured, FaUserMd, FaCalendarCheck,
  FaChartBar, FaNotesMedical, FaFileInvoiceDollar, FaSignOutAlt
} from "react-icons/fa"
import { useAuth } from "../context/AuthContext"

function Sidebar() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate("/") }

  const isAdmin        = user?.role === "admin"
  const isDoctor       = user?.role === "doctor"
  const isReceptionist = user?.role === "receptionist"

  return (
    <div className="sidebar">
      <h2>🏥 HMS</h2>
      <p>Hospital Management</p>

      {/* Role Badge */}
      <div style={{ textAlign:"center", marginBottom:"20px" }}>
        <span style={{
          background: isAdmin ? "#fef3c7" : isDoctor ? "#dbeafe" : "#dcfce7",
          color:       isAdmin ? "#92400e" : isDoctor ? "#1d4ed8" : "#166534",
          padding:"4px 14px", borderRadius:"20px",
          fontSize:"12px", fontWeight:"bold", textTransform:"uppercase"
        }}>
          {user?.role}
        </span>
      </div>

      <ul>
        {/* All roles see Dashboard */}
        <li><Link to="/dashboard" className="nav-link"><FaHome /> Dashboard</Link></li>

        {/* Patients — all roles */}
        <li><Link to="/patients" className="nav-link"><FaUserInjured /> Patients</Link></li>

        {/* Doctors — admin and receptionist only */}
        {(isAdmin || isReceptionist) && (
          <li><Link to="/doctors" className="nav-link"><FaUserMd /> Doctors</Link></li>
        )}

        {/* Appointments — all roles */}
        <li><Link to="/appointments" className="nav-link"><FaCalendarCheck /> Appointments</Link></li>

        {/* Medical Records — admin and doctor only */}
        {(isAdmin || isDoctor) && (
          <li><Link to="/medical-records" className="nav-link"><FaNotesMedical /> Medical Records</Link></li>
        )}

        {/* Billing — admin and receptionist only */}
        {(isAdmin || isReceptionist) && (
          <li><Link to="/billing" className="nav-link"><FaFileInvoiceDollar /> Billing</Link></li>
        )}

        {/* Reports — admin only */}
        {isAdmin && (
          <li><Link to="/reports" className="nav-link"><FaChartBar /> Reports</Link></li>
        )}

        <li>
          <button className="nav-link logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar