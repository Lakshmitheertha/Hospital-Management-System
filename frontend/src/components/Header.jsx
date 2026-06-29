import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const [showProfile, setShowProfile] = useState(false)
  const [showNotif, setShowNotif] = useState(false)

  const pages = [
    { label:"Patients",        path:"/patients" },
    { label:"Doctors",         path:"/doctors" },
    { label:"Appointments",    path:"/appointments" },
    { label:"Medical Records", path:"/medical-records" },
    { label:"Billing",         path:"/billing" },
    { label:"Reports",         path:"/reports" },
  ]

  const filtered = search.length > 0
    ? pages.filter(p => p.label.toLowerCase().includes(search.toLowerCase()))
    : []

  const roleColor = user?.role === "admin" ? "#92400e"
    : user?.role === "doctor" ? "#1d4ed8" : "#166534"
  const roleBg = user?.role === "admin" ? "#fef3c7"
    : user?.role === "doctor" ? "#dbeafe" : "#dcfce7"

  return (
    <div className="header" style={{ position:"relative" }}>
      <div>
        <h2>Welcome Back, {user?.name || "User"} 👋</h2>
        <p>Here's what's happening at your hospital today.</p>
      </div>

      <div className="header-right">

        {/* Search */}
        <div className="search-container" style={{ position:"relative" }}>
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search pages..."
            className="search-box"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onBlur={() => setTimeout(() => setSearch(""), 200)}
          />
          {filtered.length > 0 && (
            <div style={{
              position:"absolute", top:"48px", left:0,
              background:"white", borderRadius:"12px",
              boxShadow:"0 8px 20px rgba(0,0,0,0.15)",
              zIndex:999, width:"100%", overflow:"hidden"
            }}>
              {filtered.map(p => (
                <div key={p.path}
                  onClick={() => { navigate(p.path); setSearch("") }}
                  style={{ padding:"12px 16px", cursor:"pointer", borderBottom:"1px solid #f0f0f0", fontSize:"14px" }}
                  onMouseEnter={e => e.target.style.background="#f0f4ff"}
                  onMouseLeave={e => e.target.style.background="white"}
                >
                  🔗 {p.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div style={{ position:"relative" }}>
          <div className="notification" onClick={() => setShowNotif(!showNotif)}>
            <FaBell />
          </div>
          {showNotif && (
            <div style={{
              position:"absolute", right:0, top:"55px",
              background:"white", borderRadius:"12px",
              boxShadow:"0 8px 20px rgba(0,0,0,0.15)",
              zIndex:999, width:"260px", padding:"16px"
            }}>
              <h3 style={{ marginBottom:"12px", fontSize:"15px", color:"#1e293b" }}>🔔 Notifications</h3>
              <p style={{ color:"#64748b", fontSize:"14px" }}>No new notifications</p>
            </div>
          )}
        </div>

        {/* Profile */}
        <div style={{ position:"relative" }}>
          <div onClick={() => setShowProfile(!showProfile)}
            style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:"8px" }}>
            <div style={{
              width:"45px", height:"45px", borderRadius:"50%",
              background:"#dbeafe", display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:"22px", color:"#2563eb", cursor:"pointer"
            }}>
              <FaUserCircle />
            </div>
          </div>

          {showProfile && (
            <div style={{
              position:"absolute", right:0, top:"55px",
              background:"white", borderRadius:"16px",
              boxShadow:"0 8px 25px rgba(0,0,0,0.15)",
              zIndex:999, width:"220px", padding:"20px"
            }}>
              <div style={{ textAlign:"center", marginBottom:"16px" }}>
                <div style={{ fontSize:"48px", color:"#2563eb", marginBottom:"8px" }}>
                  <FaUserCircle />
                </div>
                <h3 style={{ color:"#1e293b", marginBottom:"4px" }}>{user?.name}</h3>
                <p style={{ color:"#64748b", fontSize:"13px", marginBottom:"8px" }}>{user?.email}</p>
                <span style={{
                  background: roleBg, color: roleColor,
                  padding:"4px 14px", borderRadius:"20px",
                  fontSize:"12px", fontWeight:"bold", textTransform:"uppercase"
                }}>
                  {user?.role}
                </span>
              </div>
              <hr style={{ border:"none", borderTop:"1px solid #f0f0f0", margin:"12px 0" }} />
              <button
                onClick={() => { logout(); navigate("/") }}
                style={{
                  width:"100%", padding:"10px", background:"#ef4444",
                  color:"white", border:"none", borderRadius:"10px",
                  cursor:"pointer", fontWeight:"bold", fontSize:"14px"
                }}>
                🚪 Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Header