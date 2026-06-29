import { useState, useEffect } from "react"
import { api } from "../api"

const empty = { patientId:"", diagnosis:"", prescription:"", notes:"", date:"" }

function MedicalRecords() {
  const [records, setRecords] = useState([])
  const [patients, setPatients] = useState([])
  const [formData, setFormData] = useState(empty)
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    try {
      const [r, p] = await Promise.all([api.getMedicalRecords(), api.getPatients()])
      setRecords(r.data)
      setPatients(p.data)
    } catch (err) { setError(err.message) }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!formData.patientId || !formData.diagnosis) {
      alert("Patient and Diagnosis are required"); return
    }
    setLoading(true)
    try {
      await api.createMedicalRecord(formData)
      setFormData(empty)
      fetchAll()
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm("Delete this record?")) return
    try { await api.deleteMedicalRecord(id); fetchAll() }
    catch (err) { setError(err.message) }
  }

  const filtered = records.filter(r =>
    r.patientId?.name?.toLowerCase().includes(search.toLowerCase()) ||
    r.patientId?.registrationId?.toLowerCase().includes(search.toLowerCase()) ||
    r.diagnosis?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="patients-page">
      <h1>Medical Records</h1>

      <div className="patient-stats">
        <div className="patient-count-card">
          <h3>Total Records</h3>
          <h1>{records.length}</h1>
        </div>
      </div>

      {error && <p style={{ color:"red", marginBottom:"10px" }}>{error}</p>}

      {/* Form */}
      <div style={{ background:"white", padding:"25px", borderRadius:"20px", boxShadow:"0 8px 20px rgba(0,0,0,0.08)", marginBottom:"25px" }}>
        <h2 style={{ marginBottom:"16px", color:"#1e293b" }}>Add Medical Record</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:"12px" }}>

          <select name="patientId" value={formData.patientId} onChange={handleChange}
            style={inputStyle}>
            <option value="">Select Patient *</option>
            {patients.map(p => (
              <option key={p._id} value={p._id}>
                {p.name} {p.registrationId ? `(${p.registrationId})` : ""}
              </option>
            ))}
          </select>

          <input style={inputStyle} type="text" name="diagnosis"
            placeholder="Diagnosis *" value={formData.diagnosis} onChange={handleChange} />

          <input style={inputStyle} type="date" name="date"
            value={formData.date} onChange={handleChange} />
        </div>

        {/* Larger prescription area */}
        <div style={{ marginTop:"12px" }}>
          <label style={{ fontWeight:"600", color:"#374151", fontSize:"14px" }}>
            Prescription
          </label>
          <textarea
            name="prescription"
            placeholder="Enter medicines, dosage, frequency... e.g. Paracetamol 500mg - 3 times daily for 5 days"
            value={formData.prescription}
            onChange={handleChange}
            rows={4}
            style={{ ...inputStyle, width:"100%", marginTop:"6px", resize:"vertical", fontFamily:"inherit" }}
          />
        </div>

        <div style={{ marginTop:"12px" }}>
          <label style={{ fontWeight:"600", color:"#374151", fontSize:"14px" }}>
            Additional Notes
          </label>
          <textarea
            name="notes"
            placeholder="Extra notes, follow-up instructions, diet recommendations..."
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            style={{ ...inputStyle, width:"100%", marginTop:"6px", resize:"vertical", fontFamily:"inherit" }}
          />
        </div>

        <button onClick={handleSubmit} disabled={loading}
          style={{ marginTop:"16px", padding:"12px 28px", background:"#2563eb", color:"white", border:"none", borderRadius:"10px", cursor:"pointer", fontWeight:"bold", fontSize:"15px" }}>
          {loading ? "Saving..." : "Add Record"}
        </button>
      </div>

      {/* Search */}
      <div style={{ marginBottom:"16px" }}>
        <input
          type="text"
          placeholder="🔍 Search by patient name, Reg ID or diagnosis..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ ...inputStyle, width:"100%", maxWidth:"400px" }}
        />
      </div>

      {/* Table */}
      <div className="patient-table">
        <h2>Records List</h2>
        <table>
          <thead>
            <tr>
              <th>Reg ID</th>
              <th>Patient</th>
              <th>Diagnosis</th>
              <th>Prescription</th>
              <th>Notes</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign:"center", color:"#999", padding:"20px" }}>No records found</td></tr>
            ) : filtered.map(r => (
              <tr key={r._id}>
                <td>
                  <span style={regBadge}>{r.patientId?.registrationId || "—"}</span>
                </td>
                <td>{r.patientId?.name || "—"}</td>
                <td>{r.diagnosis}</td>
                <td style={{ maxWidth:"200px", whiteSpace:"pre-wrap", fontSize:"13px" }}>
                  {r.prescription || "—"}
                </td>
                <td style={{ maxWidth:"150px", fontSize:"13px" }}>{r.notes || "—"}</td>
                <td>{r.date?.slice(0,10) || "—"}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(r._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const inputStyle = {
  padding:"12px", border:"1px solid #d1d5db",
  borderRadius:"10px", fontSize:"15px",
  background:"white", color:"#1e293b", width:"100%"
}

const regBadge = {
  background:"#dbeafe", color:"#1d4ed8",
  padding:"4px 10px", borderRadius:"20px",
  fontSize:"12px", fontWeight:"bold", whiteSpace:"nowrap"
}

export default MedicalRecords