import { useEffect, useState } from "react"
import { api } from "../api"

function Reports() {
  const [stats, setStats]   = useState({ patients:0, doctors:0, todayAppointments:0, appointments:0 })
  const [bills, setBills]   = useState([])

  useEffect(() => {
    api.getStats().then(setStats).catch(console.error)
    api.getBills().then(res => setBills(res.data)).catch(console.error)
  }, [])

  const totalRevenue = bills.filter(b => b.status === "Paid").reduce((s,b) => s + b.amount, 0)
  const totalPending = bills.filter(b => b.status === "Unpaid").reduce((s,b) => s + b.amount, 0)

  const cards = [
    { label:"Total Patients",        value: stats.patients,            color:"#3b82f6" },
    { label:"Total Doctors",         value: stats.doctors,             color:"#22c55e" },
    { label:"Today's Appointments",  value: stats.todayAppointments,   color:"#a855f7" },
    { label:"Total Appointments",    value: stats.appointments,        color:"#f59e0b" },
    { label:"Revenue Collected",     value:`₹${totalRevenue.toLocaleString()}`, color:"#10b981" },
    { label:"Pending Payments",      value:`₹${totalPending.toLocaleString()}`, color:"#ef4444" },
  ]

  return (
    <div style={{ padding:"30px" }}>
      <h1>📊 Hospital Reports</h1>
      <div style={{ marginTop:"20px", display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:"20px" }}>
        {cards.map(c => (
          <div key={c.label} style={{ background:"white", padding:"30px", borderRadius:"16px", boxShadow:"0 4px 15px rgba(0,0,0,0.08)", textAlign:"center", borderLeft:`4px solid ${c.color}` }}>
            <h3 style={{ color:"#64748b", marginBottom:"12px" }}>{c.label}</h3>
            <p style={{ fontSize:"40px", fontWeight:"bold", color:c.color }}>{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reports