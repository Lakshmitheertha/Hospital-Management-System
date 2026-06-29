import { useState, useEffect } from "react"
import { api } from "../api"

const empty = { name:"", age:"", gender:"Male", phone:"", email:"", bloodGroup:"", address:"", medicalHistory:"" }

function Patients() {
  const [patients, setPatients] = useState([])
  const [formData, setFormData] = useState(empty)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => { fetchPatients() }, [])

  async function fetchPatients() {
    try {
      const res = await api.getPatients()
      setPatients(res.data)
    } catch (err) { setError(err.message) }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!formData.name || !formData.age || !formData.phone) {
      alert("Please fill required fields: Name, Age, Phone"); return
    }
    setLoading(true)
    try {
      if (editId) {
        await api.updatePatient(editId, formData)
        setEditId(null)
      } else {
        await api.createPatient(formData)
      }
      setFormData(empty)
      fetchPatients()
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleEdit = (p) => {
    setFormData({
      name: p.name, age: p.age, gender: p.gender || "Male",
      phone: p.phone, email: p.email || "",
      bloodGroup: p.bloodGroup || "", address: p.address || "",
      medicalHistory: p.medicalHistory || ""
    })
    setEditId(p._id)
    window.scrollTo(0, 0)
  }

  const handleDelete = async (id) => {
    if (!confirm("Delete this patient?")) return
    try { await api.deletePatient(id); fetchPatients() }
    catch (err) { setError(err.message) }
  }

  const handleCancel = () => { setFormData(empty); setEditId(null) }

  return (
    <div className="patients-page">
      <h1>Patients Management</h1>

      <div className="patient-stats">
        <div className="patient-count-card">
          <h3>Total Patients</h3>
          <h1>{patients.length}</h1>
        </div>
      </div>

      {error && <p style={{ color:"red", marginBottom:"10px" }}>{error}</p>}

      <div className="patient-form">
        <input type="text"   name="name"           placeholder="Patient Name *"  value={formData.name}           onChange={handleChange} />
        <input type="number" name="age"            placeholder="Age *"           value={formData.age}            onChange={handleChange} />
        <select              name="gender"                                        value={formData.gender}         onChange={handleChange}>
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
        <input type="text"   name="phone"          placeholder="Phone *"         value={formData.phone}          onChange={handleChange} />
        <input type="email"  name="email"          placeholder="Email"           value={formData.email}          onChange={handleChange} />
        <select              name="bloodGroup"                                    value={formData.bloodGroup}     onChange={handleChange}>
          <option value="">Blood Group</option>
          {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b => <option key={b}>{b}</option>)}
        </select>
        <input type="text"   name="address"        placeholder="Address"         value={formData.address}        onChange={handleChange} />
        <input type="text"   name="medicalHistory" placeholder="Medical History" value={formData.medicalHistory} onChange={handleChange} />

        <button onClick={handleSubmit} disabled={loading}
          style={{ background: editId ? "#f59e0b" : "#2563eb" }}>
          {loading ? "Saving..." : editId ? "Update Patient" : "Add Patient"}
        </button>
        {editId && (
          <button onClick={handleCancel} style={{ background:"#6b7280" }}>Cancel</button>
        )}
      </div>

      <div className="patient-table">
        <h2>Patients List</h2>
        <table>
          <thead>
            <tr>
              <th>Reg ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Blood Group</th>
              <th>Medical History</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign:"center", color:"#999", padding:"20px" }}>
                  No patients found
                </td>
              </tr>
            ) : patients.map(p => (
              <tr key={p._id}>
                <td>
                  <span style={{
                    background:"#dbeafe", color:"#1d4ed8",
                    padding:"4px 10px", borderRadius:"20px",
                    fontSize:"12px", fontWeight:"bold",
                    whiteSpace:"nowrap"
                  }}>
                    {p.registrationId || "—"}
                  </span>
                </td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.phone}</td>
                <td>{p.bloodGroup || "—"}</td>
                <td>{p.medicalHistory || "—"}</td>
                <td>
                  <button onClick={() => handleEdit(p)}
                    style={{ marginRight:"8px", padding:"6px 12px", background:"#f59e0b", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"bold" }}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Patients