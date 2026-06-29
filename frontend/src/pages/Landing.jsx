import { useNavigate } from "react-router-dom"
import { useState, useRef } from "react"
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaSearch,
  FaUserMd, FaAward, FaClock, FaHeartbeat, FaBars, FaTimes
} from "react-icons/fa"

function Landing() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mailForm, setMailForm] = useState({ name:"", email:"", message:"" })
  const [mailStatus, setMailStatus] = useState("")
  const [mailLoading, setMailLoading] = useState(false)

  // Section refs for smooth scroll
  const homeRef       = useRef(null)
  const aboutRef      = useRef(null)
  const deptRef       = useRef(null)
  const doctorsRef    = useRef(null)
  const contactRef    = useRef(null)

  const scrollTo = (ref) => {
    setMenuOpen(false)
    ref.current?.scrollIntoView({ behavior:"smooth", block:"start" })
  }

  const departments = [
    { icon:"🫀", name:"Cardiology",     desc:"Advanced heart care, cardiac surgery and interventional cardiology." },
    { icon:"🧠", name:"Neurology",      desc:"Brain, spine and nervous system diagnosis and treatment." },
    { icon:"🦴", name:"Orthopedics",    desc:"Bone, joint, muscle and spine specialists." },
    { icon:"👁️", name:"Ophthalmology",  desc:"Complete eye care, cataract and vision correction surgery." },
    { icon:"🫁", name:"Pulmonology",    desc:"Lungs and respiratory system care and treatment." },
    { icon:"🧒", name:"Pediatrics",     desc:"Specialized and compassionate care for children." },
  ]

  const doctors = [
    { name:"Dr. Arun Thomas",   spec:"Cardiologist",  exp:"15 Years", img:"https://cdn-icons-png.flaticon.com/512/3774/3774299.png" },
    { name:"Dr. Priya Nair",    spec:"Neurologist",   exp:"12 Years", img:"https://cdn-icons-png.flaticon.com/512/3774/3774299.png" },
    { name:"Dr. Rajesh Menon",  spec:"Orthopedic",    exp:"10 Years", img:"https://cdn-icons-png.flaticon.com/512/3774/3774299.png" },
    { name:"Dr. Anitha Joseph", spec:"Pediatrician",  exp:"8 Years",  img:"https://cdn-icons-png.flaticon.com/512/3774/3774299.png" },
  ]

  const stats = [
    { number:"10,000+", label:"Patients Served" },
    { number:"120+",    label:"Expert Doctors" },
    { number:"25+",     label:"Departments" },
    { number:"24/7",    label:"Emergency Care" },
  ]

  const navLinks = [
    { label:"Home",         ref: homeRef },
    { label:"About Us",     ref: aboutRef },
    { label:"Departments",  ref: deptRef },
    { label:"Find a Doctor",ref: doctorsRef },
    { label:"Contact",      ref: contactRef },
  ]

  // Send email using EmailJS (free service — no backend needed)
  const handleMailSubmit = async (e) => {
    e.preventDefault()
    if (!mailForm.name || !mailForm.email || !mailForm.message) {
      setMailStatus("error"); return
    }
    setMailLoading(true)
    setMailStatus("")

    // Using EmailJS public API
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id:  "YOUR_SERVICE_ID",    // ← replace after setup
          template_id: "YOUR_TEMPLATE_ID",   // ← replace after setup
          user_id:     "YOUR_PUBLIC_KEY",    // ← replace after setup
          template_params: {
            from_name:    mailForm.name,
            from_email:   mailForm.email,
            message:      mailForm.message,
            to_name:      "HMS Hospital",
          }
        })
      })
      if (res.ok) {
        setMailStatus("success")
        setMailForm({ name:"", email:"", message:"" })
      } else {
        setMailStatus("fail")
      }
    } catch {
      setMailStatus("fail")
    } finally {
      setMailLoading(false)
    }
  }

  return (
    <div style={{ fontFamily:"'Segoe UI', sans-serif", margin:0, padding:0, background:"#fff" }}>

      {/* ===== TOP BAR ===== */}
      <div style={{ background:"#1a3c8f", color:"white", padding:"8px 40px", display:"flex", justifyContent:"space-between", alignItems:"center", fontSize:"13px" }}>
        <div style={{ display:"flex", gap:"24px" }}>
          <span><FaPhoneAlt style={{ marginRight:"6px" }} />+91 98765 43210</span>
          <span><FaEnvelope style={{ marginRight:"6px" }} />info@hmshospital.com</span>
        </div>
        <div style={{ display:"flex", gap:"12px" }}>
          <button onClick={() => navigate("/login")}
            style={{ background:"transparent", color:"white", border:"1px solid white", padding:"6px 16px", borderRadius:"20px", cursor:"pointer", fontSize:"13px" }}>
            Staff Login
          </button>
          <button onClick={() => scrollTo(contactRef)}
            style={{ background:"white", color:"#1a3c8f", border:"none", padding:"6px 16px", borderRadius:"20px", cursor:"pointer", fontSize:"13px", fontWeight:"bold" }}>
            Book Appointment
          </button>
        </div>
      </div>

      {/* ===== NAVBAR ===== */}
      <nav style={{ background:"white", padding:"16px 40px", display:"flex", justifyContent:"space-between", alignItems:"center", boxShadow:"0 2px 10px rgba(0,0,0,0.08)", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
          <div style={{ width:"45px", height:"45px", background:"#1a3c8f", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"22px" }}>🏥</div>
          <div>
            <div style={{ fontWeight:"bold", fontSize:"18px", color:"#1a3c8f" }}>HMS Hospital</div>
            <div style={{ fontSize:"11px", color:"#64748b" }}>Embrace Good Health</div>
          </div>
        </div>

        {/* Desktop nav */}
        <div style={{ display:"flex", gap:"28px", fontSize:"15px", fontWeight:"500" }}>
          {navLinks.map(n => (
            <span key={n.label}
              onClick={() => scrollTo(n.ref)}
              style={{ color:"#1e293b", cursor:"pointer", transition:"color 0.2s" }}
              onMouseEnter={e => e.target.style.color="#1a3c8f"}
              onMouseLeave={e => e.target.style.color="#1e293b"}>
              {n.label}
            </span>
          ))}
        </div>

        <button onClick={() => navigate("/login")}
          style={{ background:"#1a3c8f", color:"white", border:"none", padding:"10px 22px", borderRadius:"25px", cursor:"pointer", fontWeight:"bold", fontSize:"14px" }}>
          Patient Login
        </button>
      </nav>

      {/* ===== HERO ===== */}
      <div ref={homeRef} style={{
        background:"linear-gradient(135deg, #0f2d6b 0%, #1a3c8f 50%, #2563eb 100%)",
        color:"white", padding:"80px 40px",
        display:"flex", justifyContent:"space-between", alignItems:"center",
        minHeight:"500px", position:"relative", overflow:"hidden"
      }}>
        <div style={{ position:"absolute", width:"400px", height:"400px", borderRadius:"50%", background:"rgba(255,255,255,0.04)", top:"-100px", right:"200px" }} />
        <div style={{ position:"absolute", width:"300px", height:"300px", borderRadius:"50%", background:"rgba(255,255,255,0.06)", bottom:"-80px", right:"100px" }} />

        <div style={{ maxWidth:"600px", zIndex:1 }}>
          <div style={{ background:"rgba(255,255,255,0.15)", display:"inline-block", padding:"6px 16px", borderRadius:"20px", fontSize:"13px", marginBottom:"20px" }}>
            🏆 Trusted by 10,000+ Patients
          </div>
          <h1 style={{ fontSize:"52px", fontWeight:"800", lineHeight:"1.15", margin:"0 0 20px 0" }}>
            Transforming Lives<br />with Better<br />
            <span style={{ color:"#60a5fa" }}>Healthcare</span>
          </h1>
          <p style={{ fontSize:"18px", opacity:0.85, marginBottom:"32px", lineHeight:"1.6" }}>
            World-class medical treatment with empathy, compassion and cutting-edge technology. Your health is our priority.
          </p>
          <div style={{ display:"flex", gap:"16px", flexWrap:"wrap" }}>
            <button onClick={() => scrollTo(contactRef)}
              style={{ background:"white", color:"#1a3c8f", border:"none", padding:"14px 32px", borderRadius:"30px", fontWeight:"bold", fontSize:"16px", cursor:"pointer" }}>
              📅 Book Appointment
            </button>
            <button onClick={() => scrollTo(aboutRef)}
              style={{ background:"transparent", color:"white", border:"2px solid white", padding:"14px 32px", borderRadius:"30px", fontWeight:"bold", fontSize:"16px", cursor:"pointer" }}>
              Learn More →
            </button>
          </div>
        </div>

        <div style={{ zIndex:1, textAlign:"center" }}>
          <img src="https://cdn-icons-png.flaticon.com/512/2382/2382461.png"
            alt="doctor" style={{ width:"320px", filter:"drop-shadow(0 20px 40px rgba(0,0,0,0.3))" }} />
        </div>
      </div>

      {/* ===== SEARCH BAR ===== */}
      <div style={{ background:"#f8fafc", padding:"30px 40px", boxShadow:"0 4px 20px rgba(0,0,0,0.06)" }}>
        <div style={{ display:"flex", gap:"16px", alignItems:"center", maxWidth:"900px", margin:"0 auto", flexWrap:"wrap" }}>
          <select style={{ flex:1, padding:"14px 16px", borderRadius:"12px", border:"1px solid #e2e8f0", fontSize:"15px", minWidth:"200px" }}>
            <option>Select Treatment</option>
            <option>Cardiology</option><option>Neurology</option>
            <option>Orthopedics</option><option>Pediatrics</option>
          </select>
          <select style={{ flex:1, padding:"14px 16px", borderRadius:"12px", border:"1px solid #e2e8f0", fontSize:"15px", minWidth:"200px" }}>
            <option>Select Department</option>
            <option>OPD</option><option>Emergency</option>
            <option>ICU</option><option>Surgery</option>
          </select>
          <button onClick={() => scrollTo(deptRef)}
            style={{ background:"#1a3c8f", color:"white", border:"none", padding:"14px 32px", borderRadius:"12px", fontWeight:"bold", fontSize:"15px", cursor:"pointer", display:"flex", alignItems:"center", gap:"8px" }}>
            <FaSearch /> Search
          </button>
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div style={{ background:"#1a3c8f", padding:"40px", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"20px", textAlign:"center" }}>
        {stats.map(s => (
          <div key={s.label} style={{ color:"white" }}>
            <div style={{ fontSize:"42px", fontWeight:"800", color:"#60a5fa" }}>{s.number}</div>
            <div style={{ fontSize:"15px", opacity:0.85, marginTop:"4px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ===== ABOUT US ===== */}
      <div ref={aboutRef} style={{ padding:"80px 40px", background:"white" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>

          <div style={{ textAlign:"center", marginBottom:"50px" }}>
            <span style={{ background:"#dbeafe", color:"#1a3c8f", padding:"6px 16px", borderRadius:"20px", fontSize:"13px", fontWeight:"600" }}>
              About HMS Hospital
            </span>
            <h2 style={{ fontSize:"38px", color:"#0f172a", fontWeight:"700", margin:"16px 0 12px" }}>
              A Legacy of Healing &<br />Excellence in Healthcare
            </h2>
            <p style={{ color:"#64748b", fontSize:"16px", maxWidth:"600px", margin:"0 auto", lineHeight:"1.8" }}>
              Founded in 1998, HMS Hospital has been at the forefront of medical innovation, delivering compassionate care to over 10,000 patients across Kerala and beyond.
            </p>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"60px", alignItems:"center" }}>

            <div>
              <img src="https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
                alt="hospital" style={{ width:"100%", maxWidth:"420px", borderRadius:"24px" }} />
            </div>

            <div>
              <h3 style={{ fontSize:"26px", color:"#1a3c8f", fontWeight:"700", marginBottom:"16px" }}>
                Our Mission
              </h3>
              <p style={{ color:"#475569", lineHeight:"1.8", marginBottom:"20px", fontSize:"15px" }}>
                At HMS Hospital, our mission is to provide accessible, affordable and world-class healthcare to every patient who walks through our doors. We believe that quality medical care is a fundamental right, not a privilege.
              </p>

              <h3 style={{ fontSize:"26px", color:"#1a3c8f", fontWeight:"700", marginBottom:"16px" }}>
                Our Vision
              </h3>
              <p style={{ color:"#475569", lineHeight:"1.8", marginBottom:"28px", fontSize:"15px" }}>
                To be the most trusted healthcare institution in South India — known for clinical excellence, cutting-edge research, and patient-first approach in everything we do.
              </p>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
                {[
                  { icon:<FaAward />,     title:"NABH Accredited",     desc:"Nationally certified for quality standards" },
                  { icon:<FaUserMd />,    title:"120+ Specialists",     desc:"Experts across all medical fields" },
                  { icon:<FaHeartbeat />, title:"Patient First",        desc:"Compassionate care always" },
                  { icon:<FaClock />,     title:"24/7 Emergency",       desc:"Round the clock critical care" },
                ].map(f => (
                  <div key={f.title} style={{ background:"#f0f4ff", borderRadius:"14px", padding:"18px" }}>
                    <div style={{ color:"#1a3c8f", fontSize:"22px", marginBottom:"8px" }}>{f.icon}</div>
                    <div style={{ fontWeight:"700", color:"#1e293b", fontSize:"14px", marginBottom:"4px" }}>{f.title}</div>
                    <div style={{ color:"#64748b", fontSize:"13px" }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values */}
          <div style={{ marginTop:"60px", display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"24px" }}>
            {[
              { icon:"🏆", title:"Excellence",    desc:"We maintain the highest standards in medical care, research and patient safety protocols." },
              { icon:"❤️", title:"Compassion",    desc:"Every patient is treated with dignity, empathy and respect regardless of their background." },
              { icon:"🔬", title:"Innovation",    desc:"We continuously adopt the latest medical technologies to provide better outcomes." },
            ].map(v => (
              <div key={v.title} style={{ background:"#f8fafc", borderRadius:"20px", padding:"32px", textAlign:"center", borderBottom:"3px solid #1a3c8f" }}>
                <div style={{ fontSize:"40px", marginBottom:"14px" }}>{v.icon}</div>
                <h3 style={{ color:"#1a3c8f", fontWeight:"700", marginBottom:"10px" }}>{v.title}</h3>
                <p style={{ color:"#64748b", fontSize:"14px", lineHeight:"1.7" }}>{v.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ===== DEPARTMENTS ===== */}
      <div ref={deptRef} style={{ padding:"60px 40px", background:"#f8fafc" }}>
        <div style={{ textAlign:"center", marginBottom:"40px" }}>
          <span style={{ background:"#dbeafe", color:"#1a3c8f", padding:"6px 16px", borderRadius:"20px", fontSize:"13px", fontWeight:"600" }}>
            Our Specialities
          </span>
          <h2 style={{ fontSize:"36px", color:"#0f172a", fontWeight:"700", margin:"16px 0 8px" }}>
            Departments & Centers
          </h2>
          <p style={{ color:"#64748b", fontSize:"16px" }}>Specialized care across all medical disciplines</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px,1fr))", gap:"24px", maxWidth:"1100px", margin:"0 auto" }}>
          {departments.map(d => (
            <div key={d.name}
              style={{ background:"white", padding:"30px", borderRadius:"20px", boxShadow:"0 4px 15px rgba(0,0,0,0.06)", cursor:"pointer", transition:"all 0.3s", borderBottom:"3px solid #1a3c8f" }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow="0 12px 30px rgba(0,0,0,0.12)" }}
              onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 15px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize:"40px", marginBottom:"14px" }}>{d.icon}</div>
              <h3 style={{ color:"#1a3c8f", fontSize:"18px", marginBottom:"8px", fontWeight:"600" }}>{d.name}</h3>
              <p style={{ color:"#64748b", fontSize:"14px", lineHeight:"1.6" }}>{d.desc}</p>
              <div style={{ marginTop:"16px", color:"#1a3c8f", fontWeight:"600", fontSize:"14px" }}>Learn More →</div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== DOCTORS ===== */}
      <div ref={doctorsRef} style={{ padding:"60px 40px", background:"white" }}>
        <div style={{ textAlign:"center", marginBottom:"40px" }}>
          <span style={{ background:"#dbeafe", color:"#1a3c8f", padding:"6px 16px", borderRadius:"20px", fontSize:"13px", fontWeight:"600" }}>
            Our Team
          </span>
          <h2 style={{ fontSize:"36px", color:"#0f172a", fontWeight:"700", margin:"16px 0 8px" }}>Meet Our Doctors</h2>
          <p style={{ color:"#64748b", fontSize:"16px" }}>Highly qualified and experienced medical professionals</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px,1fr))", gap:"24px", maxWidth:"1100px", margin:"0 auto" }}>
          {doctors.map(d => (
            <div key={d.name}
              style={{ background:"#f8fafc", borderRadius:"20px", padding:"30px", textAlign:"center", boxShadow:"0 4px 15px rgba(0,0,0,0.06)", transition:"transform 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.transform="translateY(-6px)"}
              onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
              <img src={d.img} alt={d.name} style={{ width:"90px", height:"90px", borderRadius:"50%", marginBottom:"16px", border:"3px solid #1a3c8f" }} />
              <h3 style={{ color:"#1e293b", fontSize:"16px", fontWeight:"700", marginBottom:"4px" }}>{d.name}</h3>
              <p style={{ color:"#1a3c8f", fontSize:"14px", fontWeight:"600", marginBottom:"4px" }}>{d.spec}</p>
              <p style={{ color:"#64748b", fontSize:"13px", marginBottom:"16px" }}>Experience: {d.exp}</p>
              <button onClick={() => scrollTo(contactRef)}
                style={{ background:"#1a3c8f", color:"white", border:"none", padding:"8px 20px", borderRadius:"20px", cursor:"pointer", fontSize:"13px", fontWeight:"600" }}>
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ===== WHY CHOOSE US ===== */}
      <div style={{ padding:"60px 40px", background:"linear-gradient(135deg, #0f2d6b, #1a3c8f)", color:"white" }}>
        <div style={{ textAlign:"center", marginBottom:"40px" }}>
          <h2 style={{ fontSize:"36px", fontWeight:"700" }}>Why Choose HMS Hospital?</h2>
          <p style={{ opacity:0.8, fontSize:"16px", marginTop:"8px" }}>We are committed to providing the best healthcare experience</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px,1fr))", gap:"24px", maxWidth:"1100px", margin:"0 auto" }}>
          {[
            { icon:"🏆", title:"NABH Accredited",     desc:"Certified for excellence in healthcare standards and patient safety" },
            { icon:"⚡", title:"Advanced Technology",  desc:"Latest medical equipment and minimally invasive procedures" },
            { icon:"❤️", title:"Patient First Always", desc:"Compassionate and personalized care at every step of treatment" },
            { icon:"🕐", title:"24/7 Emergency",       desc:"Round the clock critical care and emergency response team" },
          ].map(w => (
            <div key={w.title} style={{ background:"rgba(255,255,255,0.1)", borderRadius:"16px", padding:"28px", textAlign:"center" }}>
              <div style={{ fontSize:"40px", marginBottom:"12px" }}>{w.icon}</div>
              <h3 style={{ fontSize:"17px", fontWeight:"700", marginBottom:"8px" }}>{w.title}</h3>
              <p style={{ opacity:0.8, fontSize:"14px", lineHeight:"1.6" }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== CONTACT + EMAIL FORM ===== */}
      <div ref={contactRef} style={{ padding:"80px 40px", background:"#f8fafc" }}>
        <div style={{ textAlign:"center", marginBottom:"50px" }}>
          <span style={{ background:"#dbeafe", color:"#1a3c8f", padding:"6px 16px", borderRadius:"20px", fontSize:"13px", fontWeight:"600" }}>
            Get In Touch
          </span>
          <h2 style={{ fontSize:"36px", color:"#0f172a", fontWeight:"700", margin:"16px 0 8px" }}>Contact Us</h2>
          <p style={{ color:"#64748b", fontSize:"16px" }}>We're here to help. Reach out to us anytime.</p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"40px", maxWidth:"1000px", margin:"0 auto" }}>

          {/* Contact Info */}
          <div>
            <h3 style={{ fontSize:"22px", color:"#1a3c8f", fontWeight:"700", marginBottom:"24px" }}>Reach Us At</h3>
            {[
              { icon:<FaPhoneAlt />, title:"Phone",     info:"+91 98765 43210",        sub:"Available 24/7 for emergencies" },
              { icon:<FaEnvelope />, title:"Email",     info:"info@hmshospital.com",   sub:"We reply within 24 hours" },
              { icon:<FaMapMarkerAlt />, title:"Address", info:"MG Road, Kochi, Kerala", sub:"Open Mon–Sat, 8am–8pm" },
            ].map(c => (
              <div key={c.title} style={{ display:"flex", gap:"16px", alignItems:"flex-start", marginBottom:"24px", background:"white", padding:"20px", borderRadius:"16px", boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
                <div style={{ background:"#dbeafe", color:"#1a3c8f", width:"44px", height:"44px", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"18px", flexShrink:0 }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontWeight:"700", color:"#1e293b", marginBottom:"4px" }}>{c.title}</div>
                  <div style={{ color:"#1a3c8f", fontWeight:"600", marginBottom:"2px" }}>{c.info}</div>
                  <div style={{ color:"#64748b", fontSize:"13px" }}>{c.sub}</div>
                </div>
              </div>
            ))}

            {/* Emergency Banner */}
            <div style={{ background:"linear-gradient(135deg,#1a3c8f,#2563eb)", color:"white", borderRadius:"16px", padding:"24px", textAlign:"center", marginTop:"8px" }}>
              <div style={{ fontSize:"32px", marginBottom:"8px" }}>🚨</div>
              <h3 style={{ fontWeight:"700", marginBottom:"6px" }}>Emergency?</h3>
              <p style={{ opacity:0.85, fontSize:"14px", marginBottom:"12px" }}>Call our 24/7 emergency helpline immediately</p>
              <div style={{ fontSize:"22px", fontWeight:"800", color:"#60a5fa" }}>+91 98765 43210</div>
            </div>
          </div>

          {/* Email Form */}
          <div style={{ background:"white", borderRadius:"20px", padding:"36px", boxShadow:"0 4px 20px rgba(0,0,0,0.08)" }}>
            <h3 style={{ fontSize:"22px", color:"#1a3c8f", fontWeight:"700", marginBottom:"8px" }}>Send Us a Message</h3>
            <p style={{ color:"#64748b", fontSize:"14px", marginBottom:"24px" }}>Fill the form below and we'll get back to you within 24 hours.</p>

            <form onSubmit={handleMailSubmit}>
              <div style={{ marginBottom:"16px" }}>
                <label style={{ display:"block", fontWeight:"600", color:"#374151", fontSize:"14px", marginBottom:"6px" }}>Your Name</label>
                <input
                  type="text" placeholder="John Doe"
                  value={mailForm.name}
                  onChange={e => setMailForm({...mailForm, name:e.target.value})}
                  style={{ width:"100%", padding:"12px 14px", border:"1px solid #e2e8f0", borderRadius:"10px", fontSize:"15px", boxSizing:"border-box" }}
                />
              </div>

              <div style={{ marginBottom:"16px" }}>
                <label style={{ display:"block", fontWeight:"600", color:"#374151", fontSize:"14px", marginBottom:"6px" }}>Email Address</label>
                <input
                  type="email" placeholder="you@example.com"
                  value={mailForm.email}
                  onChange={e => setMailForm({...mailForm, email:e.target.value})}
                  style={{ width:"100%", padding:"12px 14px", border:"1px solid #e2e8f0", borderRadius:"10px", fontSize:"15px", boxSizing:"border-box" }}
                />
              </div>

              <div style={{ marginBottom:"20px" }}>
                <label style={{ display:"block", fontWeight:"600", color:"#374151", fontSize:"14px", marginBottom:"6px" }}>Message / Appointment Request</label>
                <textarea
                  placeholder="Describe your symptoms or appointment request..."
                  value={mailForm.message}
                  onChange={e => setMailForm({...mailForm, message:e.target.value})}
                  rows={5}
                  style={{ width:"100%", padding:"12px 14px", border:"1px solid #e2e8f0", borderRadius:"10px", fontSize:"15px", resize:"vertical", fontFamily:"inherit", boxSizing:"border-box" }}
                />
              </div>

              {mailStatus === "success" && (
                <div style={{ background:"#f0fff4", color:"#166534", padding:"12px", borderRadius:"10px", marginBottom:"16px", fontSize:"14px", fontWeight:"600" }}>
                  ✅ Message sent! We'll get back to you within 24 hours.
                </div>
              )}
              {mailStatus === "fail" && (
                <div style={{ background:"#fff0f0", color:"#dc2626", padding:"12px", borderRadius:"10px", marginBottom:"16px", fontSize:"14px" }}>
                  ❌ Failed to send. Please try again or call us directly.
                </div>
              )}
              {mailStatus === "error" && (
                <div style={{ background:"#fff0f0", color:"#dc2626", padding:"12px", borderRadius:"10px", marginBottom:"16px", fontSize:"14px" }}>
                  ⚠️ Please fill all fields before sending.
                </div>
              )}

              <button type="submit" disabled={mailLoading}
                style={{ width:"100%", padding:"14px", background:"#1a3c8f", color:"white", border:"none", borderRadius:"12px", fontWeight:"bold", fontSize:"16px", cursor:"pointer" }}>
                {mailLoading ? "Sending..." : "📨 Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <div style={{ background:"#0f172a", color:"white", padding:"40px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:"40px", maxWidth:"1100px", margin:"0 auto 30px" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px" }}>
              <span style={{ fontSize:"28px" }}>🏥</span>
              <div>
                <div style={{ fontWeight:"bold", fontSize:"18px" }}>HMS Hospital</div>
                <div style={{ fontSize:"12px", opacity:0.6 }}>Embrace Good Health</div>
              </div>
            </div>
            <p style={{ opacity:0.6, fontSize:"14px", lineHeight:"1.8", maxWidth:"280px" }}>
              Providing world-class healthcare with compassion and cutting-edge technology since 1998.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom:"16px", color:"#60a5fa" }}>Quick Links</h4>
            {navLinks.map(n => (
              <div key={n.label} onClick={() => scrollTo(n.ref)}
                style={{ color:"rgba(255,255,255,0.6)", fontSize:"14px", marginBottom:"10px", cursor:"pointer" }}
                onMouseEnter={e => e.target.style.color="white"}
                onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.6)"}>
                {n.label}
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ marginBottom:"16px", color:"#60a5fa" }}>Contact</h4>
            <div style={{ color:"rgba(255,255,255,0.6)", fontSize:"14px", lineHeight:"2" }}>
              <div>📞 +91 98765 43210</div>
              <div>✉️ info@hmshospital.com</div>
              <div>📍 MG Road, Kochi, Kerala</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:"20px", display:"flex", justifyContent:"space-between", alignItems:"center", maxWidth:"1100px", margin:"0 auto" }}>
          <div style={{ opacity:0.5, fontSize:"13px" }}>© 2026 HMS Hospital. All rights reserved.</div>
          <button onClick={() => navigate("/login")}
            style={{ background:"#1a3c8f", color:"white", border:"none", padding:"10px 24px", borderRadius:"20px", cursor:"pointer", fontWeight:"bold", fontSize:"13px" }}>
            Staff Portal →
          </button>
        </div>
      </div>

    </div>
  )
}

export default Landing