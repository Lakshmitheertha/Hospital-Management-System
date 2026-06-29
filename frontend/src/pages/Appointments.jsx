import { useState, useEffect } from "react"
import { api } from "../api"

const empty = { patientId:"", doctorId:"", date:"", time:"", reason:"", status:"Scheduled" }

function Appointments() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [formData, setFormData] = useState(empty)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    try {
      const [a, p, d] = await Promise.all([
        api.getAppointments(),
        api.getPatients(),
        api.getDoctors(),
      ])
      setAppointments(a.data)
      setPatients(p.data)
      setDoctors(d.data)
    } catch (err) { setError(err.message) }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const addAppointment = async () => {
    if (!formData.patientId || !formData.doctorId || !formData.date || !formData.time) {
      alert("Please fill all required fields"); return
    }
    setLoading(true)
    try {
      await api.createAppointment(formData)
      setFormData(empty)
      fetchAll()
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const deleteAppointment = async (id) => {
    if (!confirm("Delete this appointment?")) return
    try { await api.deleteAppointment(id); fetchAll() }
    catch (err) { setError(err.message) }
  }

  function statusClass(status) {
    if (status === "Completed") return "confirmed"
    if (status === "Cancelled") return "pending"
    return "pending"
  }

  return (
    <div className="patients-page">
      <h1>Appointments Management</h1>

      <div className="patient-stats">
        <div className="patient-count-card">
          <h3>Total Appointments</h3>
          <h1>{appointments.length}</h1>
        </div>
      </div>

      {error && <p style={{ color:"red", marginBottom:"10px" }}>{error}</p>}

      <div className="patient-form">
        <select name="patientId" value={formData.patientId} onChange={handleChange}>
          <option value="">Select Patient *</option>
          {patients.map(p => (
            <option key={p._id} value={p._id}>
              {p.name} {p.registrationId ? `(${p.registrationId})` : ""}
            </option>
          ))}
        </select>

        <select name="doctorId" value={formData.doctorId} onChange={handleChange}>
          <option value="">Select Doctor *</option>
          {doctors.map(d => (
            <option key={d._id} value={d._id}>
              {d.name} — {d.specialization}
            </option>
          ))}
        </select>

        <input type="date" name="date" value={formData.date} onChange={handleChange} />
        <input type="time" name="time" value={formData.time} onChange={handleChange} />
        <input type="text" name="reason" placeholder="Reason for visit" value={formData.reason} onChange={handleChange} />

        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <button onClick={addAppointment} disabled={loading}>
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </div>

      <div className="patient-table">
        <h2>Appointments List</h2>
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Reg ID</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign:"center", color:"#999", padding:"20px" }}>
                  No appointments found
                </td>
              </tr>
            ) : appointments.map(a => (
              <tr key={a._id}>
                <td>{a.patientId?.name || "—"}</td>
                <td>
                  <span style={{
                    background:"#dbeafe", color:"#1d4ed8",
                    padding:"4px 10px", borderRadius:"20px",
                    fontSize:"12px", fontWeight:"bold",
                    whiteSpace:"nowrap"
                  }}>
                    {a.patientId?.registrationId || "—"}
                  </span>
                </td>
                <td>{a.doctorId?.name || "—"}</td>
                <td>{a.date?.slice(0,10) || "—"}</td>
                <td>{a.time || "—"}</td>
                <td>{a.reason || "—"}</td>
                <td>
                  <span className={statusClass(a.status)}>{a.status}</span>
                </td>
                <td>
                  <button className="delete-btn" onClick={() => deleteAppointment(a._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Appointments