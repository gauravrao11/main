// import React from 'react';
// import Home from './components/Home';
// import About from './components/About';
// import Blogs from './components/Blogs';
// import Contact from './components/Contact';
// import Header from './components/Header';
// import Shop from './components/Shop';
// import { BrowserRouter, Routes, Route } from 'react-router-dom'; 

// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//         <Header />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/blogs" element={<Blogs />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/Shop" element={<Shop />} />
//           <Route path="/conta" element={<Contact />} />
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// };

// export default App;


import React, { useMemo, useState } from "react";

/**
 * Hospital Website – Single File React Example
 * -----------------------------------------------------
 * Paste this into your src/App.jsx (or any component file)
 * and set it as your app's root.
 *
 * No extra libraries required. Uses plain React + basic CSS (inline) so it runs anywhere.
 * You can later swap styles with Tailwind/Bootstrap easily.
 */

// ---------- Dummy Data (replace with real hospital data/images) ----------
const HOSPITAL = {
  name: "Seva Care Multispeciality Hospital",
  tagline: "Compassion. Care. Cure.",
  phone: "+91 98765 43210",
  email: "contact@sevahospital.in",
  address: "B-12, Main Market Road, Near City Park, Alwar, Rajasthan 301001",
  hours: {
    opd: "9:00 AM – 6:00 PM",
    emergency: "24×7 Emergency Available",
  },
  heroImage:
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1600&auto=format&fit=crop",
};

const SERVICES = [
  {
    id: 1,
    title: "Emergency Care (24×7)",
    desc: "Immediate treatment for accidents, trauma, chest pain, and critical care.",
    icon: "🚑",
  },
  {
    id: 2,
    title: "OPD & General Medicine",
    desc: "Routine check-ups, fever, infections, BP, diabetes & overall health.",
    icon: "🩺",
  },
  {
    id: 3,
    title: "Orthopedics",
    desc: "Bone/joint pain, fractures, sports injuries, back & knee problems.",
    icon: "🦴",
  },
  {
    id: 4,
    title: "Gynecology & Maternity",
    desc: "Pregnancy care, ultrasound coordination, women health & counseling.",
    icon: "👶",
  },
  {
    id: 5,
    title: "Pediatrics",
    desc: "Child specialist care, vaccination schedule & growth monitoring.",
    icon: "🧸",
  },
  {
    id: 6,
    title: "Diagnostics & Pharmacy",
    desc: "Pathology tests, X-Ray tie-ups, in-house pharmacy for quick meds.",
    icon: "🧪",
  },
];

const DOCTORS = [
  {
    id: 1,
    name: "Dr. Nisha Verma",
    qual: "MBBS, MD (Medicine)",
    spec: "General Physician",
    exp: "12+ years",
    photo:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Dr. Rahul Sharma",
    qual: "MBBS, MS (Ortho)",
    spec: "Orthopedic Surgeon",
    exp: "10+ years",
    photo:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Dr. Priya Kapoor",
    qual: "MBBS, DGO",
    spec: "Gynecologist",
    exp: "9+ years",
    photo:
      "https://images.unsplash.com/photo-1609203644034-5a52a08352b2?q=80&w=800&auto=format&fit=crop",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Amit Kumar",
    text: "Emergency ward response was quick and caring. Doctors explained everything clearly.",
  },
  {
    id: 2,
    name: "Ritu Singh",
    text: "Great maternity care. Staff is polite and supportive. Highly recommended!",
  },
  {
    id: 3,
    name: "Sanjay Meena",
    text: "OPD experience was smooth. Hardly any waiting and clean premises.",
  },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1587825140400-5fc7f51923d0?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580281657527-47a4c9c7cc9a?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=800&auto=format&fit=crop",
];

// ---------- Small UI Helpers ----------
const Container = ({ children, style }) => (
  <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px", ...style }}>{children}</div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div style={{ textAlign: "center", marginBottom: 24 }}>
    <h2 style={{ fontSize: 32, margin: 0 }}>{title}</h2>
    {subtitle && (
      <p style={{ marginTop: 8, color: "#5b5b5b" }}>{subtitle}</p>
    )}
  </div>
);

// ---------- Navbar ----------
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <div style={{
      position: "sticky",
      top: 0,
      zIndex: 20,
      background: "white",
      boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    }}>
      <Container style={{ display: "flex", alignItems: "center", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: "#0ea5e9",
            display: "grid",
            placeItems: "center",
            color: "white",
            fontWeight: 700,
          }}>SC</div>
          <div>
            <div style={{ fontWeight: 700 }}>{HOSPITAL.name}</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{HOSPITAL.tagline}</div>
          </div>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "none" }} className="_mobile-show" />
          <div className="_nav-links" style={{ display: open ? "flex" : "flex", gap: 16 }}>
            {[
              { id: "home", label: "Home" },
              { id: "services", label: "Services" },
              { id: "doctors", label: "Doctors" },
              { id: "gallery", label: "Gallery" },
              { id: "contact", label: "Contact" },
            ].map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  padding: 8,
                  borderRadius: 8,
                  fontWeight: 600,
                }}
              >
                {l.label}
              </button>
            ))}
          </div>
          <a href={`tel:${HOSPITAL.phone}`} style={{
            textDecoration: "none",
            background: "#0ea5e9",
            color: "white",
            padding: "10px 14px",
            borderRadius: 10,
            fontWeight: 700,
          }}>
            Call: {HOSPITAL.phone}
          </a>
        </div>
      </Container>
    </div>
  );
};

// ---------- Hero ----------
const Hero = () => (
  <div id="home" style={{ position: "relative" }}>
    <div
      style={{
        backgroundImage: `url(${HOSPITAL.heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: 420,
        filter: "brightness(0.72)",
      }}
    />
    <Container>
      <div style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        placeItems: "center",
        color: "white",
        textAlign: "center",
        padding: 16,
      }}>
        <div>
          <h1 style={{ fontSize: 42, marginBottom: 8 }}>{HOSPITAL.tagline}</h1>
          <p style={{ maxWidth: 720, margin: "0 auto" }}>
            Quality healthcare with experienced doctors, 24×7 emergency, and patient-first service.
          </p>
          <div style={{ marginTop: 16, display: "flex", gap: 12, justifyContent: "center" }}>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{
                textDecoration: "none",
                background: "white",
                color: "#0ea5e9",
                padding: "10px 16px",
                borderRadius: 10,
                fontWeight: 700,
              }}
            >Book Appointment</a>
            <a
              href="#services"
              onClick={(e) => { e.preventDefault(); document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{
                textDecoration: "none",
                border: "2px solid white",
                color: "white",
                padding: "8px 16px",
                borderRadius: 10,
                fontWeight: 700,
              }}
            >View Services</a>
          </div>
        </div>
      </div>
    </Container>
  </div>
);

// ---------- About ----------
const About = () => (
  <section style={{ padding: "64px 0", background: "#f8fafc" }}>
    <Container>
      <SectionTitle title="About Us" subtitle="We care like family." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <p>
            {HOSPITAL.name} is a patient-centric hospital offering comprehensive healthcare services.
            Our team of experienced doctors and caring staff ensures accurate diagnosis,
            effective treatment, and compassionate support throughout recovery.
          </p>
          <ul style={{ lineHeight: 1.9 }}>
            <li>✓ 24×7 Emergency & Ambulance</li>
            <li>✓ Experienced Specialists</li>
            <li>✓ In-house Pharmacy & Diagnostics</li>
            <li>✓ Hygiene-first Clean Premises</li>
          </ul>
        </div>
        <div>
          <div style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: 16,
            boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
          }}>
            <h3 style={{ marginTop: 0 }}>Quick Facts</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Fact label="OPD Timing" value={HOSPITAL.hours.opd} />
              <Fact label="Emergency" value={HOSPITAL.hours.emergency} />
              <Fact label="Phone" value={HOSPITAL.phone} />
              <Fact label="Email" value={HOSPITAL.email} />
              <Fact label="Address" value={HOSPITAL.address} full />
            </div>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

const Fact = ({ label, value, full }) => (
  <div style={{
    background: "#f1f5f9",
    borderRadius: 12,
    padding: 12,
    gridColumn: full ? "span 2" : "span 1",
  }}>
    <div style={{ fontSize: 12, color: "#6b7280" }}>{label}</div>
    <div style={{ fontWeight: 700 }}>{value}</div>
  </div>
);

// ---------- Services ----------
const Services = () => (
  <section id="services" style={{ padding: "64px 0" }}>
    <Container>
      <SectionTitle title="Our Services" subtitle="All major specialties under one roof." />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 16,
      }}>
        {SERVICES.map((s) => (
          <div key={s.id} style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: 16,
            boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
          }}>
            <div style={{ fontSize: 40 }}>{s.icon}</div>
            <h3 style={{ marginBottom: 8 }}>{s.title}</h3>
            <p style={{ color: "#4b5563" }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// ---------- Doctors ----------
const Doctors = () => (
  <section id="doctors" style={{ padding: "64px 0", background: "#f8fafc" }}>
    <Container>
      <SectionTitle title="Our Doctors" subtitle="Qualified specialists with years of experience." />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 16,
      }}>
        {DOCTORS.map((d) => (
          <div key={d.id} style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: 16,
            boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
          }}>
            <img src={d.photo} alt={d.name} style={{
              width: "100%",
              height: 220,
              objectFit: "cover",
              borderRadius: 12,
              marginBottom: 12,
            }} />
            <div style={{ fontWeight: 700 }}>{d.name}</div>
            <div style={{ fontSize: 14, color: "#6b7280" }}>{d.qual}</div>
            <div style={{ marginTop: 4 }}>{d.spec} • {d.exp}</div>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// ---------- Testimonials ----------
const Testimonials = () => (
  <section style={{ padding: "64px 0" }}>
    <Container>
      <SectionTitle title="What Patients Say" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {TESTIMONIALS.map((t) => (
          <div key={t.id} style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: 16,
            boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
          }}>
            <p style={{ color: "#374151", fontStyle: "italic" }}>“{t.text}”</p>
            <div style={{ marginTop: 8, fontWeight: 700 }}>— {t.name}</div>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// ---------- Gallery ----------
const Gallery = () => (
  <section id="gallery" style={{ padding: "64px 0", background: "#f8fafc" }}>
    <Container>
      <SectionTitle title="Gallery" subtitle="Snapshots from our hospital." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {GALLERY.map((src, i) => (
          <img key={i} src={src} alt={`gallery-${i}`} style={{
            width: "100%",
            height: 180,
            objectFit: "cover",
            borderRadius: 12,
          }} />
        ))}
      </div>
    </Container>
  </section>
);

// ---------- Contact / Appointment ----------
const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    department: "General Medicine",
    date: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!form.name || !form.phone || !form.date) {
      alert("Please fill Name, Phone and Date.");
      return;
    }
    setLoading(true);
    // Simulate API
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({ name: "", phone: "", department: "General Medicine", date: "", message: "" });
  };

  return (
    <section id="contact" style={{ padding: "64px 0" }}>
      <Container>
        <SectionTitle title="Book an Appointment" subtitle="We will call you to confirm your slot." />
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 24 }}>
          <form onSubmit={onSubmit} style={{
            background: "#ffffff",
            borderRadius: 16,
            padding: 16,
            boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
          }}>
            <Field label="Full Name">
              <input name="name" value={form.name} onChange={handle} placeholder="Enter your name" style={inputStyle} />
            </Field>
            <Field label="Phone">
              <input name="phone" value={form.phone} onChange={handle} placeholder="Enter phone" style={inputStyle} />
            </Field>
            <Field label="Department">
              <select name="department" value={form.department} onChange={handle} style={inputStyle}>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
              </select>
            </Field>
            <Field label="Preferred Date">
              <input type="date" name="date" value={form.date} onChange={handle} style={inputStyle} />
            </Field>
            <Field label="Message (optional)">
              <textarea name="message" value={form.message} onChange={handle} placeholder="Describe symptoms or query" rows={4} style={inputStyle} />
            </Field>
            <button type="submit" disabled={loading} style={{
              background: "#0ea5e9",
              color: "white",
              padding: "12px 16px",
              borderRadius: 10,
              border: "none",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              width: "100%",
            }}>
              {loading ? "Submitting..." : "Submit Appointment Request"}
            </button>
            {submitted && (
              <div style={{
                marginTop: 12,
                background: "#ecfdf5",
                color: "#065f46",
                border: "1px solid #10b981",
                padding: 12,
                borderRadius: 10,
                fontWeight: 600,
              }}>
                Thank you! We will call you shortly to confirm your appointment.
                <button onClick={reset} type="button" style={{ marginLeft: 12, padding: "6px 10px", borderRadius: 8, border: "1px solid #10b981", background: "white", cursor: "pointer" }}>Book another</button>
              </div>
            )}
          </form>

          <div>
            <div style={{
              background: "#ffffff",
              borderRadius: 16,
              padding: 16,
              boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
            }}>
              <h3 style={{ marginTop: 0 }}>Contact Details</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.9 }}>
                <li><b>Phone:</b> {HOSPITAL.phone}</li>
                <li><b>Email:</b> {HOSPITAL.email}</li>
                <li><b>Address:</b> {HOSPITAL.address}</li>
                <li><b>OPD:</b> {HOSPITAL.hours.opd}</li>
                <li><b>Emergency:</b> {HOSPITAL.hours.emergency}</li>
              </ul>
              <div style={{ marginTop: 12 }}>
                <iframe
                  title="map"
                  loading="lazy"
                  style={{ width: "100%", height: 220, border: 0, borderRadius: 12 }}
                  src="https://www.google.com/maps?q=Alwar%20Rajasthan&output=embed"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px 12px",
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  outline: "none",
};

const Field = ({ label, children }) => (
  <div style={{ marginBottom: 12 }}>
    <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 6 }}>{label}</div>
    {children}
  </div>
);

// ---------- Footer ----------
const Footer = () => (
  <footer style={{ background: "#0f172a", color: "white", padding: "28px 0", marginTop: 24 }}>
    <Container>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18 }}>{HOSPITAL.name}</div>
          <div style={{ opacity: 0.8 }}>{HOSPITAL.tagline}</div>
        </div>
        <div style={{ textAlign: "center" }}>© {new Date().getFullYear()} {HOSPITAL.name}. All rights reserved.</div>
        <div style={{ textAlign: "right" }}>
          <a href={`tel:${HOSPITAL.phone}`} style={{
            textDecoration: "none",
            background: "white",
            color: "#0ea5e9",
            padding: "8px 12px",
            borderRadius: 10,
            fontWeight: 700,
          }}>Call Now</a>
        </div>
      </div>
    </Container>
  </footer>
);

// ---------- Root App ----------
export default function HospitalWebsite() {
  // Preload hero for smoother display
  useMemo(() => {
    const img = new Image();
    img.src = HOSPITAL.heroImage;
  }, []);

  return (
    <div style={{ fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial" }}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Doctors />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
