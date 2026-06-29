import { useState, useEffect } from "react"
import { api } from "../api"

const empty = { patientId:"", description:"", amount:"", status:"Unpaid" }

function Billing() {
  const [bills, setBills] = useState([])
  const [patients, setPatients] = useState([])
  const [formData, setFormData] = useState(empty)
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    try {
      const [b, p] = await Promise.all([api.getBills(), api.getPatients()])
      setBills(b.data)
      setPatients(p.data)
    } catch (err) { setError(err.message) }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!formData.patientId || !formData.amount || !formData.description) {
      alert("Patient, Description and Amount are required"); return
    }
    setLoading(true)
    try {
      await api.createBill(formData)
      setFormData(empty)
      fetchAll()
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleMarkPaid = async (id) => {
    try { await api.updateBill(id, { status:"Paid" }); fetchAll() }
    catch (err) { setError(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm("Delete this bill?")) return
    try { await api.deleteBill(id); fetchAll() }
    catch (err) { setError(err.message) }
  }

  const totalRevenue = bills.filter(b => b.status === "Paid").reduce((s,b) => s + b.amount, 0)
  const totalPending = bills.filter(b => b.status === "Unpaid").reduce((s,b) => s + b.amount, 0)

  const filtered = bills.filter(b =>
    b.patientId?.name?.toLowerCase().includes(search.toLowerCase()) ||
    b.patientId?.registrationId?.toLowerCase().includes(search.toLowerCase()) ||
    b.description?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="patients-page">
      <h1>Billing & Payments</h1>

      <div className="patient-stats" style={{ gap:"20px", justifyContent:"flex-start", marginBottom:"25px" }}>
        <div className="patient-count-card">
          <h3>Total Bills</h3>
          <h1>{bills.length}</h1>
        </div>
        <div className="patient-count-card" style={{ borderLeft:"4px solid #22c55e" }}>
          <h3>Revenue Collected</h3>
          <h1 style={{ color:"#22c55e", fontSize:"28px" }}>₹{totalRevenue.toLocaleString()}</h1>
        </div>
        <div className="patient-count-card" style={{ borderLeft:"4px solid #ef4444" }}>
          <h3>Pending Amount</h3>
          <h1 style={{ color:"#ef4444", fontSize:"28px" }}>₹{totalPending.toLocaleString()}</h1>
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
        <input type="text"   name="description" placeholder="Description (e.g. Consultation, Surgery)" value={formData.description} onChange={handleChange} />
        <input type="number" name="amount"       placeholder="Amount (₹) *"                            value={formData.amount}      onChange={handleChange} />
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Unpaid">Unpaid</option>
          <option value="Paid">Paid</option>
        </select>
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Saving..." : "Generate Bill"}
        </button>
      </div>

      {/* Search */}
      <div style={{ margin:"16px 0" }}>
        <input
          type="text"
          placeholder="🔍 Search by patient name, Reg ID or description..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding:"12px", border:"1px solid #d1d5db", borderRadius:"10px", fontSize:"15px", width:"100%", maxWidth:"400px" }}
        />
      </div>

      <div className="patient-table">
        <h2>Bills List</h2>
        <table>
          <thead>
            <tr>
              <th>Reg ID</th>
              <th>Patient</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign:"center", color:"#999", padding:"20px" }}>No bills found</td></tr>
            ) : filtered.map(b => (
              <tr key={b._id}>
                <td>
                  <span style={{ background:"#dbeafe", color:"#1d4ed8", padding:"4px 10px", borderRadius:"20px", fontSize:"12px", fontWeight:"bold" }}>
                    {b.patientId?.registrationId || "—"}
                  </span>
                </td>
                <td>{b.patientId?.name || "—"}</td>
                <td>{b.description}</td>
                <td>₹{b.amount?.toLocaleString()}</td>
                <td><span className={b.status === "Paid" ? "confirmed" : "pending"}>{b.status}</span></td>
                <td>{b.createdAt?.slice(0,10) || "—"}</td>
                <td>
                  {b.status === "Unpaid" && (
                    <button onClick={() => handleMarkPaid(b._id)}
                      style={{ marginRight:"8px", padding:"6px 12px", background:"#22c55e", color:"#fff", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"bold" }}>
                      Mark Paid
                    </button>
                  )}
                  <button className="delete-btn" onClick={() => handleDelete(b._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Billing