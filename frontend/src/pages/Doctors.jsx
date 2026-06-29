import { useState, useEffect } from "react"
import { api } from "../api"

const empty = { name:"", specialization:"", phone:"", email:"", experience:"", qualification:"" }

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [formData, setFormData] = useState(empty)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => { fetchDoctors() }, [])

  async function fetchDoctors() {
    try {
      const res = await api.getDoctors()
      setDoctors(res.data)
    } catch (err) { setError(err.message) }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!formData.name || !formData.specialization || !formData.phone) {
      alert("Please fill required fields: Name, Specialization, Phone"); return
    }
    setLoading(true)
    try {
      if (editId) {
        await api.updateDoctor(editId, formData)
        setEditId(null)
      } else {
        await api.createDoctor(formData)
      }
      setFormData(empty)
      fetchDoctors()
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleEdit = (d) => {
    setFormData({ name:d.name, specialization:d.specialization, phone:d.phone, email:d.email||"", experience:d.experience||"", qualification:d.qualification||"" })
    setEditId(d._id)
    window.scrollTo(0, 0)
  }

  const handleDelete = async (id) => {
    if (!confirm("Delete this doctor?")) return
    try { await api.deleteDoctor(id); fetchDoctors() }
    catch (err) { setError(err.message) }
  }

  return (
    <div className="patients-page">
      <h1>Doctors Management</h1>

      <div className="patient-stats">
        <div className="patient-count-card">
          <h3>Total Doctors</h3>
          <h1>{doctors.length}</h1>
        </div>
      </div>

      {error && <p style={{ color:"red", marginBottom:"10px" }}>{error}</p>}

      <div className="patient-form">
        <input type="text"   name="name"           placeholder="Doctor Name *"       value={formData.name}           onChange={handleChange} />
        <input type="text"   name="specialization" placeholder="Specialization *"    value={formData.specialization} onChange={handleChange} />
        <input type="text"   name="phone"          placeholder="Phone *"             value={formData.phone}          onChange={handleChange} />
        <input type="email"  name="email"          placeholder="Email"               value={formData.email}          onChange={handleChange} />
        <input type="number" name="experience"     placeholder="Experience (Years)"  value={formData.experience}     onChange={handleChange} />
        <input type="text"   name="qualification"  placeholder="Qualification"       value={formData.qualification}  onChange={handleChange} />

        <button onClick={handleSubmit} disabled={loading}
          style={{ background: editId ? "#f59e0b" : "#2563eb" }}>
          {loading ? "Saving..." : editId ? "Update Doctor" : "Add Doctor"}
        </button>
        {editId && (
          <button onClick={() => { setFormData(empty); setEditId(null) }}
            style={{ background:"#6b7280" }}>Cancel</button>
        )}
      </div>

      <div className="patient-table">
        <h2>Doctors List</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Specialization</th><th>Phone</th><th>Experience</th><th>Qualification</th><th>Availability</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign:"center", color:"#999", padding:"20px" }}>No doctors found</td></tr>
            ) : doctors.map(d => (
              <tr key={d._id}>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
                <td>{d.phone}</td>
                <td>{d.experience ? `${d.experience} yrs` : "—"}</td>
                <td>{d.qualification || "—"}</td>
                <td><span className="confirmed">{d.availability}</span></td>
                <td>
                  <button onClick={() => handleEdit(d)}
                    style={{ marginRight:"8px", padding:"6px 12px", background:"#f59e0b", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"bold" }}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(d._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Doctors