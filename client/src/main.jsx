import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import {
  FaBell,
  FaBrain,
  FaCalendarCheck,
  FaCapsules,
  FaChartLine,
  FaCircleCheck,
  FaDumbbell,
  FaFileMedical,
  FaHeartPulse,
  FaHospital,
  FaMagnifyingGlass,
  FaMicroscope,
  FaRegClock,
  FaShieldHeart,
  FaSpa,
  FaStar,
  FaStethoscope,
  FaTruckMedical,
  FaUser,
  FaUserDoctor,
} from "react-icons/fa6";

const API_BASE =
  import.meta.env.VITE_API_URL ||
  (window.location.port && window.location.port !== "5000" ? `${window.location.protocol}//${window.location.hostname}:5000/api` : "/api");

const medicineImages = {
  Fever: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=82",
  Allergy: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=82",
  Antibiotic: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=700&q=82",
  Diabetes: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=700&q=82",
  Hydration: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=700&q=82",
  "Pain Relief": "https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=700&q=82",
  Acidity: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=700&q=82",
  Vitamins: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=82",
  "Bone Health": "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=700&q=82",
  "Cold & Cough": "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=700&q=82",
  "Medical Devices": "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=700&q=82",
  "First Aid": "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=700&q=82",
};

const doctorPortraits = [
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=82",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=82",
  "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=700&q=82",
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=82",
  "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=700&q=82",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=82",
  "https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=700&q=82",
  "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=700&q=82",
];

const fallbackMedicines = [
  { _id: "demo-paracetamol", name: "Paracetamol 500mg", category: "Fever", price: 35, stock: 120, prescriptionRequired: false },
  { _id: "demo-cetirizine", name: "Cetirizine 10mg", category: "Allergy", price: 28, stock: 80, prescriptionRequired: false },
  { _id: "demo-amoxicillin", name: "Amoxicillin 500mg", category: "Antibiotic", price: 120, stock: 25, prescriptionRequired: true },
  { _id: "demo-metformin", name: "Metformin 500mg", category: "Diabetes", price: 60, stock: 40, prescriptionRequired: true },
  { _id: "demo-ors", name: "ORS Sachet", category: "Hydration", price: 20, stock: 200, prescriptionRequired: false },
  { _id: "demo-ibuprofen", name: "Ibuprofen 200mg", category: "Pain Relief", price: 45, stock: 95, prescriptionRequired: false },
  { _id: "demo-pantoprazole", name: "Pantoprazole 40mg", category: "Acidity", price: 75, stock: 70, prescriptionRequired: false },
  { _id: "demo-vitamin-d3", name: "Vitamin D3 60000 IU", category: "Vitamins", price: 110, stock: 55, prescriptionRequired: false },
  { _id: "demo-cough-syrup", name: "Cough Syrup 100ml", category: "Cold & Cough", price: 95, stock: 85, prescriptionRequired: false },
  { _id: "demo-glucometer", name: "Glucometer Kit", category: "Medical Devices", price: 899, stock: 18, prescriptionRequired: false },
  { _id: "demo-thermometer", name: "Digital Thermometer", category: "Medical Devices", price: 199, stock: 60, prescriptionRequired: false },
  { _id: "demo-first-aid", name: "First Aid Kit", category: "First Aid", price: 299, stock: 45, prescriptionRequired: false },
];

function doctorImage(doctor) {
  if (doctor?.userId?.profilePhoto) return doctor.userId.profilePhoto;
  const seed = `${doctor?.specialization || ""}${doctor?.userId?.name || doctor?._id || ""}`;
  const index = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0) % doctorPortraits.length;
  return doctorPortraits[index];
}

const pagePaths = {
  Home: "/",
  "Appointment Booking": "/appointments",
  Doctors: "/doctors",
  Wellness: "/wellness",
  Notifications: "/notifications",
  "AI Assistant": "/ai-assistant",
  Records: "/records",
  Pharmacy: "/pharmacy",
  Login: "/login",
  Register: "/register",
  Admin: "/admin",
  "Patient Dashboard": "/patient-dashboard",
  "Doctor Dashboard": "/doctor-dashboard",
  About: "/about",
  Contact: "/contact",
};

function pageToPath(page) {
  return pagePaths[page] || "/";
}

function pathToPage(pathname) {
  if (/^\/doctors\/[^/]+/.test(pathname)) return "Doctor Details";
  if (pathname === "/doctors") return "Appointment Booking";
  return Object.entries(pagePaths).find(([, path]) => path === pathname)?.[0] || "Home";
}

const styles = `
* { box-sizing: border-box; }
:root {
  --blue: #0f8fcf;
  --blue-dark: #086ca0;
  --green: #0f9f6e;
  --ink: #122033;
  --muted: #64748b;
  --line: #dce7f2;
  --soft: #f5f9fc;
  --danger: #dc2626;
  --shadow: 0 16px 38px rgba(18, 32, 51, .1);
}
body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: var(--ink);
  background: #f8fbfd;
}
button, input, select, textarea { font: inherit; }
button {
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 800;
  letter-spacing: 0;
}
input, select, textarea {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  color: var(--ink);
  padding: 11px 12px;
  outline: none;
}
textarea { min-height: 112px; resize: vertical; }
label { display: grid; gap: 7px; color: #31445d; font-size: 13px; font-weight: 900; }
.app { min-height: 100vh; }
.topbar {
  background: #07324c;
  color: #e5f6ff;
  font-size: 13px;
}
.topbar-inner, .nav-inner, .wrap {
  width: min(1220px, calc(100% - 32px));
  margin: 0 auto;
}
.topbar-inner {
  min-height: 38px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.topbar span { display: inline-flex; align-items: center; gap: 8px; font-weight: 800; }
.navbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(255, 255, 255, .94);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
}
.nav-inner {
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}
.brand { display: flex; align-items: center; gap: 10px; font-size: 23px; font-weight: 950; white-space: nowrap; }
.brand-mark {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  color: #fff;
  background: linear-gradient(135deg, var(--blue), #39c6ef);
  box-shadow: var(--shadow);
}
.nav-links { display: flex; gap: 5px; flex: 1; justify-content: center; flex-wrap: wrap; }
.nav-links button {
  padding: 10px 11px;
  color: #2d4360;
  background: transparent;
}
.nav-links button.active, .nav-links button:hover { color: var(--blue-dark); background: #eaf7fd; }
.nav-actions { display: flex; align-items: center; gap: 9px; }
.btn, .btn-muted, .btn-green, .btn-danger {
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 15px;
}
.btn { color: #fff; background: linear-gradient(135deg, var(--blue), #35c3ea); }
.btn-green { color: #fff; background: var(--green); }
.btn-danger { color: #fff; background: var(--danger); }
.btn-muted { color: #19364f; background: #eef6fb; border: 1px solid var(--line); }
.icon-btn {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  color: #19364f;
  background: #eef6fb;
  border: 1px solid var(--line);
  position: relative;
}
.dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: #ef4444;
}
.page { padding: 34px 0 58px; }
.hero {
  min-height: 560px;
  display: grid;
  align-items: center;
  color: #fff;
  background:
    linear-gradient(90deg, rgba(6, 25, 45, .9), rgba(7, 64, 92, .72)),
    url("https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=85") center/cover;
}
.hero-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 34px; align-items: center; }
.hero h1 { margin: 0; font-size: clamp(40px, 6vw, 74px); line-height: 1; letter-spacing: 0; }
.hero p { max-width: 680px; color: #dff4ff; font-size: 18px; line-height: 1.65; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 25px; }
.hero-panel {
  padding: 22px;
  border-radius: 8px;
  background: rgba(255, 255, 255, .94);
  color: var(--ink);
  box-shadow: var(--shadow);
}
.hero-list { display: grid; gap: 12px; margin-top: 18px; }
.hero-list div { display: flex; align-items: center; gap: 10px; padding: 13px; background: #eef8fd; border-radius: 8px; font-weight: 850; }
.hero-photo-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 10px; margin-bottom: 16px; }
.hero-photo-grid img, .card-image {
  width: 100%;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--line);
}
.hero-photo-grid img { height: 155px; }
.hero-photo-grid img:last-child { height: 115px; align-self: end; }
.card-image { height: 150px; margin: -4px 0 10px; background: #eef6fb; }
.doctor-photo { height: 210px; object-position: center top; }
.grid, .two-grid, .three-grid, .four-grid { display: grid; gap: 18px; }
.two-grid { grid-template-columns: repeat(2, 1fr); }
.three-grid { grid-template-columns: repeat(3, 1fr); }
.four-grid { grid-template-columns: repeat(4, 1fr); }
.card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow);
  padding: 18px;
}
.card h2, .card h3 { margin: 0 0 10px; }
.card p { color: var(--muted); line-height: 1.55; }
.section-head { display: flex; justify-content: space-between; gap: 18px; align-items: end; margin-bottom: 22px; }
.section-head h1, .section-head h2 { margin: 0; font-size: clamp(30px, 4vw, 45px); letter-spacing: 0; }
.section-head p { color: var(--muted); max-width: 720px; line-height: 1.6; }
.eyebrow { margin: 0 0 8px; color: var(--blue-dark); font-size: 12px; font-weight: 950; text-transform: uppercase; }
.auth-shell { min-height: calc(100vh - 114px); display: grid; align-items: center; }
.auth-card { max-width: 980px; margin: 0 auto; display: grid; grid-template-columns: .9fr 1.1fr; overflow: hidden; padding: 0; }
.auth-side {
  padding: 30px;
  color: #fff;
  background:
    linear-gradient(145deg, rgba(6, 41, 66, .94), rgba(15, 143, 207, .78)),
    url("https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1000&q=82") center/cover;
}
.auth-form { padding: 30px; display: grid; gap: 14px; }
.segmented { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.segmented.three { grid-template-columns: repeat(3, 1fr); }
.segmented button { padding: 10px; color: #27445f; background: #eef6fb; border: 1px solid var(--line); }
.segmented button.active { color: #fff; background: var(--blue); border-color: var(--blue); }
.form-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; min-width: 720px; }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid var(--line); vertical-align: top; }
th { color: #344960; font-size: 12px; text-transform: uppercase; background: #f3f8fc; }
.status, .badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 5px 9px;
  border-radius: 999px;
  background: #eaf7fd;
  color: var(--blue-dark);
  font-size: 12px;
  font-weight: 900;
}
.status.green { color: #087352; background: #e6f8ef; }
.status.red { color: #b91c1c; background: #fee2e2; }
.doctor-card { display: grid; gap: 12px; }
.doctor-top { display: flex; justify-content: space-between; gap: 12px; align-items: start; }
.meta-list { display: grid; gap: 8px; color: var(--muted); font-weight: 750; }
.slot-grid { display: grid; gap: 8px; margin: 12px 0; }
.slot-grid button { text-align: left; padding: 10px; color: #19364f; background: #f2f8fc; border: 1px solid var(--line); }
.slot-grid button.active { color: #fff; background: var(--blue); border-color: var(--blue); }
.cart-line, .notification-line, .record-line {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
}
.notification-line.unread { background: #f1f9ff; margin: 0 -10px; padding: 12px 10px; border-radius: 8px; }
.toast-stack {
  position: fixed;
  top: 92px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 50;
  display: grid;
  gap: 10px;
  width: min(440px, calc(100% - 28px));
}
.toast {
  padding: 14px 16px;
  border-radius: 8px;
  color: #063b28;
  background: #e8fff3;
  border: 1px solid #b7f0d5;
  box-shadow: var(--shadow);
  font-weight: 900;
}
.empty { padding: 20px; border: 1px dashed var(--line); border-radius: 8px; color: var(--muted); background: #fbfdff; }
.error { color: #b91c1c; font-weight: 850; }
.footer { padding: 28px 0; background: #071d2f; color: #cfe5f7; }
@media (max-width: 980px) {
  .nav-inner { align-items: flex-start; flex-direction: column; padding: 13px 0; }
  .nav-links { justify-content: flex-start; }
  .hero-grid, .hero-photo-grid, .auth-card, .two-grid, .three-grid, .four-grid { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .section-head { align-items: start; flex-direction: column; }
}
`;

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const page = pathToPage(location.pathname);
  const [authMode, setAuthMode] = useState("login");
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => readStoredUser());
  const [toasts, setToasts] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const api = useMemo(() => createApi(token), [token]);

  useEffect(() => {
    if (!token) return;
    api.get("/notifications")
      .then((items) => setUnreadCount(items.filter((item) => !item.read).length))
      .catch(() => setUnreadCount(0));
  }, [api, token]);

  function notify(message) {
    const id = crypto.randomUUID();
    setToasts((items) => [...items, { id, message }]);
    setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 3500);
  }

  function handleAuth(auth) {
    localStorage.setItem("token", auth.token);
    localStorage.setItem("user", JSON.stringify(auth.user));
    setToken(auth.token);
    setUser(auth.user);
    openPage(auth.user.role === "admin" ? "Admin" : auth.user.role === "doctor" ? "Doctor Dashboard" : "Patient Dashboard");
    notify(`Welcome, ${auth.user.name}`);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken("");
    setUser(null);
    setUnreadCount(0);
    openPage("Home");
    notify("Signed out");
  }

  function openPage(nextPage) {
    navigate(pageToPath(nextPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const links = user?.role === "admin"
    ? ["Admin", "Appointment Booking", "Wellness", "Notifications", "AI Assistant", "Records", "Pharmacy", "About", "Contact"]
    : user?.role === "doctor"
      ? ["Doctor Dashboard", "Appointment Booking", "Wellness", "Notifications", "AI Assistant", "Records", "Pharmacy", "About", "Contact"]
      : ["Home", "Appointment Booking", "Wellness", "Patient Dashboard", "Notifications", "AI Assistant", "Records", "Pharmacy", "About", "Contact"];

  return (
    <div className="app">
      <style>{styles}</style>
      <ToastStack items={toasts} />
      <TopBar />
      <Navbar
        links={links}
        page={page}
        setPage={openPage}
        user={user}
        logout={logout}
        unreadCount={unreadCount}
        setAuthMode={setAuthMode}
      />
      {renderPage()}
      <footer className="footer">
        <div className="wrap">S Hospital Healthcare Platform - Appointments, pharmacy, records, AI guidance, and admin control.</div>
      </footer>
    </div>
  );

  function renderPage() {
    const shared = { api, user, token, notify, setPage: openPage, setUnreadCount };
    if (page === "Login" || page === "Register") {
      const effectiveAuthMode = page === "Register" ? "register" : "login";
      return (
        <AuthPage
          mode={effectiveAuthMode}
          setMode={(mode) => {
            setAuthMode(mode);
            openPage(mode === "register" ? "Register" : "Login");
          }}
          onAuth={handleAuth}
          notify={notify}
        />
      );
    }
    if (page === "Admin") return <RequireAuth user={user} role="admin"><AdminDashboard {...shared} /></RequireAuth>;
    if (page === "Patient Dashboard") return <RequireAuth user={user}><PatientDashboard {...shared} /></RequireAuth>;
    if (page === "Doctor Dashboard") return <RequireAuth user={user} role="doctor"><DoctorDashboard {...shared} /></RequireAuth>;
    if (page === "Appointment Booking" || page === "Doctors") return <DoctorBooking {...shared} />;
    if (page === "Doctor Details") return <DoctorDetails {...shared} />;
    if (page === "Wellness") return <Wellness />;
    if (page === "Notifications") return <RequireAuth user={user}><NotificationCenter {...shared} /></RequireAuth>;
    if (page === "AI Assistant") return <RequireAuth user={user}><AiAssistant {...shared} /></RequireAuth>;
    if (page === "Records") return <RequireAuth user={user}><MedicalRecords {...shared} /></RequireAuth>;
    if (page === "Pharmacy") return <Pharmacy {...shared} />;
    if (page === "About") return <About />;
    if (page === "Contact") return <Contact />;
    return <Home setPage={openPage} user={user} />;
  }
}

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function createApi(token) {
  async function request(path, options = {}) {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    if (!response.ok) throw new Error(data?.message || "Request failed");
    return data;
  }

  return {
    get: (path) => request(path),
    post: (path, body) => request(path, { method: "POST", body: JSON.stringify(body) }),
    put: (path, body) => request(path, { method: "PUT", body: JSON.stringify(body) }),
    delete: (path) => request(path, { method: "DELETE" }),
    upload: async (path, formData) => {
      const response = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });
      const text = await response.text();
      const data = text ? JSON.parse(text) : null;
      if (!response.ok) throw new Error(data?.message || "Upload failed");
      return data;
    },
  };
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <span><FaRegClock /> 24/7 Emergency Service</span>
        <span><FaTruckMedical /> Ambulance: 1088 222 999</span>
        <span>Support: 1800 456 789</span>
      </div>
    </div>
  );
}

function Navbar({ links, page, setPage, user, logout, unreadCount, setAuthMode }) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <button className="brand" onClick={() => setPage("Home")}>
          <span className="brand-mark"><FaHospital /></span>
          <span>S Hospital</span>
        </button>
        <nav className="nav-links">
          {links.map((link) => (
            <button key={link} className={page === link ? "active" : ""} onClick={() => setPage(link)}>
              {link}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <button className="icon-btn" aria-label="Notifications" onClick={() => setPage("Notifications")}>
                <FaBell />
                {unreadCount > 0 ? <span className="dot" /> : null}
              </button>
              <span className="badge"><FaUser /> {user.role}</span>
              <button className="btn-muted" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <button className="btn-muted" onClick={() => { setAuthMode("login"); setPage("Login"); }}>Login</button>
              <button className="btn" onClick={() => { setAuthMode("register"); setPage("Register"); }}>Register</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function Home({ setPage, user }) {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Digital healthcare for patients, doctors, and admins.</h1>
            <p>Book appointments from real doctor slots, manage records, order medicines, receive notifications, and use AI guidance from one MERN platform.</p>
            <div className="hero-actions">
              <button className="btn" onClick={() => setPage(user ? "Appointment Booking" : "Register")}><FaCalendarCheck /> Book Appointment</button>
              <button className="btn-muted" onClick={() => setPage("AI Assistant")}><FaBrain /> AI Assistant</button>
              <button className="btn-muted" onClick={() => setPage("Wellness")}><FaSpa /> Wellness & Yoga</button>
            </div>
          </div>
          <div className="hero-panel">
            <div className="hero-photo-grid">
              <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=720&q=82" alt="Modern hospital building" />
              <img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=620&q=82" alt="Hospital care team" />
            </div>
            <h2>Main Modules</h2>
            <div className="hero-list">
              <div><FaUser /> Login and role-based registration</div>
              <div><FaChartLine /> Admin dashboard with analytics</div>
              <div><FaStethoscope /> Real doctor API appointment booking</div>
              <div><FaSpa /> Wellness, yoga, meditation and fitness</div>
              <div><FaCapsules /> Online pharmacy and cart</div>
              <div><FaFileMedical /> Medical record management</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const wellnessPrograms = [
  {
    title: "Yoga Therapy",
    icon: FaSpa,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=82",
    text: "Guided morning and evening yoga routines for flexibility, breathing, posture, and stress relief.",
    items: ["Beginner yoga", "Back pain stretches", "Breathing practice"],
  },
  {
    title: "Meditation",
    icon: FaBrain,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=82",
    text: "Short mindfulness sessions for anxiety control, better focus, emotional balance, and restful sleep.",
    items: ["5-minute calm", "Sleep meditation", "Mindful breathing"],
  },
  {
    title: "Fitness Coaching",
    icon: FaDumbbell,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=82",
    text: "Simple home workouts, step goals, mobility routines, and recovery plans for everyday health.",
    items: ["Daily steps", "Strength basics", "Mobility drills"],
  },
  {
    title: "Diet Planning",
    icon: FaCapsules,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=82",
    text: "Balanced Indian meal guidance for diabetes, BP, weight care, hydration, and digestive wellness.",
    items: ["Diabetes plate", "Low salt diet", "Protein planning"],
  },
  {
    title: "Heart Wellness",
    icon: FaHeartPulse,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=700&q=82",
    text: "Preventive routines for blood pressure, cholesterol awareness, walking plans, and stress tracking.",
    items: ["BP care", "Walking plan", "Heart check reminders"],
  },
  {
    title: "Preventive Care",
    icon: FaShieldHeart,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=82",
    text: "Health checkup reminders, vaccination planning, risk screening, and early consultation guidance.",
    items: ["Annual checkup", "Vaccination", "Risk screening"],
  },
  {
    title: "Lab Wellness",
    icon: FaMicroscope,
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df7b?auto=format&fit=crop&w=700&q=82",
    text: "Suggested lab packages and follow-up tracking for routine preventive healthcare monitoring.",
    items: ["CBC", "Thyroid", "Lipid profile"],
  },
  {
    title: "Daily Habits",
    icon: FaCircleCheck,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=82",
    text: "Small habit cards for water intake, sleep schedule, medicine reminders, and screen breaks.",
    items: ["Water goal", "Sleep routine", "Medicine time"],
  },
];

function Wellness() {
  return (
    <main className="page">
      <div className="wrap">
        <SectionHead
          eyebrow="Wellness & Yoga"
          title="Yoga, fitness, diet, meditation, and preventive care."
          text="A calm wellness area for daily routines, healthy habits, and lifestyle support alongside hospital care."
        />
        <div className="three-grid">
          {wellnessPrograms.map((program) => {
            const Icon = program.icon;
            return (
              <article className="card doctor-card" key={program.title}>
                <img className="card-image" src={program.image} alt={program.title} />
                <span className="brand-mark"><Icon /></span>
                <h3>{program.title}</h3>
                <p>{program.text}</p>
                <div className="meta-list">
                  {program.items.map((item) => <span key={item}><FaCircleCheck /> {item}</span>)}
                </div>
              </article>
            );
          })}
        </div>
        <div className="two-grid" style={{ marginTop: 18 }}>
          <div className="card">
            <h2>7-Day Yoga Plan</h2>
            {["Day 1: Breathing and neck mobility", "Day 2: Surya Namaskar basics", "Day 3: Back and shoulder stretches", "Day 4: Balance poses", "Day 5: Core and posture", "Day 6: Relaxation flow", "Day 7: Meditation and recovery"].map((item) => (
              <div className="record-line" key={item}>
                <span>{item}</span>
                <span className="status green">20 min</span>
              </div>
            ))}
          </div>
          <div className="card">
            <h2>Wellness Reminders</h2>
            {["Drink 2-3 liters of water", "Walk at least 30 minutes", "Sleep before 11 PM", "Take medicines on time", "Book preventive checkup every year"].map((item) => (
              <div className="record-line" key={item}>
                <span>{item}</span>
                <FaCircleCheck />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function RequireAuth({ user, role, children }) {
  if (!user) {
    return (
      <main className="page">
        <div className="wrap">
          <div className="card">
            <h2>Login required</h2>
            <p>Please login or register to open this module.</p>
          </div>
        </div>
      </main>
    );
  }
  if (role && user.role !== role) {
    return (
      <main className="page">
        <div className="wrap">
          <div className="card">
            <h2>Admin access required</h2>
            <p>This dashboard is available only for admin accounts.</p>
          </div>
        </div>
      </main>
    );
  }
  return children;
}

function AuthPage({ mode, setMode, onAuth, notify }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    specialization: "General Physician",
    location: "",
    qualifications: "",
    experience: 1,
    fee: 500,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const body =
        mode === "login"
          ? { email: form.email, password: form.password }
          : {
              name: form.name,
              email: form.email,
              password: form.password,
              role: form.role,
              doctorProfile:
                form.role === "doctor"
                  ? {
                      specialization: form.specialization,
                      location: form.location,
                      qualifications: form.qualifications,
                      experience: Number(form.experience),
                      fee: Number(form.fee),
                    }
                  : undefined,
            };
      const auth = await createApi("").post(`/auth/${mode === "login" ? "login" : "register"}`, body);
      onAuth(auth);
    } catch (err) {
      setError(err.message);
      notify(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page auth-shell">
      <div className="wrap">
        <section className="card auth-card">
          <div className="auth-side">
            <h1>{mode === "login" ? "Welcome back" : "Create healthcare account"}</h1>
            <p>Patients can book and manage care. Doctors can register for verification. Admins can access users, doctors, analytics, and appointments.</p>
          </div>
          <form className="auth-form" onSubmit={submit}>
            <div className="segmented">
              <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Login</button>
              <button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Register</button>
            </div>
            {mode === "register" ? (
              <>
                <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
                <label>Role
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                    <option value="admin">Admin</option>
                  </select>
                </label>
              </>
            ) : null}
            <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
            <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
            {mode === "register" && form.role === "doctor" ? (
              <>
                <div className="form-row">
                  <label>Specialization<input value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} /></label>
                  <label>Location<input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></label>
                </div>
                <div className="form-row">
                  <label>Experience<input type="number" min="0" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} /></label>
                  <label>Fee<input type="number" min="0" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} /></label>
                </div>
                <label>Qualifications<input value={form.qualifications} onChange={(e) => setForm({ ...form, qualifications: e.target.value })} /></label>
              </>
            ) : null}
            {error ? <div className="error">{error}</div> : null}
            <button className="btn" disabled={loading}>{loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}</button>
          </form>
        </section>
      </div>
    </main>
  );
}

function AdminDashboard({ api, notify }) {
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const [stats, usersData, doctorsData, appointmentData] = await Promise.all([
        api.get("/admin/analytics"),
        api.get("/admin/users"),
        api.get("/admin/doctors/pending"),
        api.get("/admin/appointments"),
      ]);
      setAnalytics(stats);
      setUsers(usersData);
      setPendingDoctors(doctorsData);
      setAppointments(appointmentData);
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateUserStatus(id, isActive) {
    try {
      await api.put(`/admin/users/${id}/status`, { isActive });
      notify("User status updated");
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  async function verifyDoctor(id, status) {
    try {
      await api.put(`/admin/doctors/${id}/verify`, { status });
      notify(`Doctor ${status}`);
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Admin Dashboard" title="Users, doctors, appointments, and analytics." text="Monitor platform activity and manage verification from one control panel." />
        {error ? <p className="error">{error}</p> : null}
        <div className="four-grid">
          <Stat title="Users" value={analytics?.users ?? "-"} icon={<FaUser />} />
          <Stat title="Doctors" value={analytics?.doctors ?? "-"} icon={<FaUserDoctor />} />
          <Stat title="Appointments" value={analytics?.appointments ?? "-"} icon={<FaCalendarCheck />} />
          <Stat title="AI Usage" value={analytics?.aiAssistantUsage ?? "-"} icon={<FaBrain />} />
        </div>
        <div className="two-grid" style={{ marginTop: 18 }}>
          <div className="card">
            <h2>Pending Doctor Verification</h2>
            {pendingDoctors.length ? pendingDoctors.map((doctor) => (
              <div className="record-line" key={doctor._id}>
                <div>
                  <strong>{doctor.userId?.name}</strong>
                  <p>{doctor.specialization} - {doctor.location || "Location not set"}</p>
                </div>
                <div>
                  <button className="btn-green" onClick={() => verifyDoctor(doctor._id, "verified")}>Verify</button>
                </div>
              </div>
            )) : <Empty text="No pending doctors." />}
          </div>
          <div className="card">
            <h2>Recent Appointments</h2>
            {appointments.length ? appointments.slice(0, 8).map((appointment) => (
              <div className="record-line" key={appointment._id}>
                <div>
                  <strong>{appointment.patientId?.name || "Patient"}</strong>
                  <p>{appointment.doctorId?.userId?.name || "Doctor"} - {formatDate(appointment.dateTime)}</p>
                </div>
                <span className="status">{appointment.status}</span>
              </div>
            )) : <Empty text="No appointments yet." />}
          </div>
        </div>
        <div className="card" style={{ marginTop: 18 }}>
          <h2>User Management</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {users.map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.role}</td>
                    <td><span className={item.isActive ? "status green" : "status red"}>{item.isActive ? "active" : "disabled"}</span></td>
                    <td>
                      <button className={item.isActive ? "btn-danger" : "btn-green"} onClick={() => updateUserStatus(item._id, !item.isActive)}>
                        {item.isActive ? "Disable" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

function DoctorBooking({ api, user, token, notify, setPage }) {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [query, setQuery] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [selectedSlots, setSelectedSlots] = useState({});
  const [modeByDoctor, setModeByDoctor] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (specialization) params.set("specialization", specialization);
    api.get(`/doctors${params.toString() ? `?${params}` : ""}`)
      .then(setDoctors)
      .catch((err) => setError(err.message));
  }, [api, query, specialization]);

  const specializations = [...new Set(doctors.map((doctor) => doctor.specialization))].sort();

  async function book(doctor) {
    if (!token) {
      notify("Please login to book an appointment");
      setPage("Login");
      return;
    }
    if (!selectedSlots[doctor._id]) {
      notify("Choose an available slot first");
      return;
    }
    try {
      await api.post("/appointments", {
        doctorId: doctor._id,
        dateTime: selectedSlots[doctor._id],
        mode: modeByDoctor[doctor._id] || doctor.consultationModes?.[0] || "online",
      });
      notify("Appointment booked successfully");
      const refreshed = await api.get("/doctors");
      setDoctors(refreshed);
    } catch (err) {
      notify(err.message);
    }
  }

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Appointment Booking" title="Book from real doctor API slots." text="Search verified doctors, choose an open slot, select consultation mode, and create an appointment." />
        <div className="card" style={{ marginBottom: 18 }}>
          <div className="form-row">
            <label>Search<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Doctor, specialization, qualification" /></label>
            <label>Specialization
              <select value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
                <option value="">All</option>
                {specializations.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
        </div>
        {error ? <p className="error">{error}</p> : null}
        <div className="three-grid">
          {doctors.map((doctor) => (
            <article className="card doctor-card" key={doctor._id}>
              <img className="card-image doctor-photo" src={doctorImage(doctor)} alt={doctor.userId?.name || "Doctor"} />
              <div className="doctor-top">
                <div>
                  <h3>{doctor.userId?.name || "Doctor"}</h3>
                  <p>{doctor.qualifications || "Qualified specialist"}</p>
                </div>
                <span className="status green"><FaStar /> {doctor.rating || 0}</span>
              </div>
              <div className="meta-list">
                <span><FaStethoscope /> {doctor.specialization}</span>
                <span>{doctor.experience || 0} years - Rs {doctor.fee}</span>
                <span>{doctor.location || doctor.hospital?.name || "Clinic location"}</span>
              </div>
              <label>Mode
                <select value={modeByDoctor[doctor._id] || doctor.consultationModes?.[0] || "online"} onChange={(e) => setModeByDoctor({ ...modeByDoctor, [doctor._id]: e.target.value })}>
                  {(doctor.consultationModes?.length ? doctor.consultationModes : ["online"]).map((mode) => <option key={mode}>{mode}</option>)}
                </select>
              </label>
              <div className="slot-grid">
                {(doctor.availability || []).filter((slot) => !slot.isBooked).slice(0, 3).map((slot) => (
                  <button
                    key={slot.dateTime}
                    className={selectedSlots[doctor._id] === slot.dateTime ? "active" : ""}
                    onClick={() => setSelectedSlots({ ...selectedSlots, [doctor._id]: slot.dateTime })}
                  >
                    {formatDate(slot.dateTime)}
                  </button>
                ))}
              </div>
              <div className="form-row">
                <button className="btn-muted" onClick={() => navigate(`/doctors/${doctor._id}`)}>Details</button>
                <button className="btn" onClick={() => book(doctor)}><FaCalendarCheck /> Book Appointment</button>
              </div>
            </article>
          ))}
        </div>
        {!doctors.length ? <Empty text="No verified doctors found." /> : null}
      </div>
    </main>
  );
}

function DoctorDetails({ api, token, notify, setPage }) {
  const location = useLocation();
  const id = decodeURIComponent(location.pathname.split("/").filter(Boolean).at(-1) || "");
  const [details, setDetails] = useState(null);
  const [error, setError] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [mode, setMode] = useState("online");

  useEffect(() => {
    loadDetails();
  }, [api, id]);

  async function loadDetails() {
    try {
      setError("");
      const data = await api.get(`/doctors/${id}`);
      setDetails(data);
      setMode(data.doctor?.consultationModes?.[0] || "online");
    } catch (err) {
      setDetails(null);
      setError(err.message);
      notify(err.message);
    }
  }

  async function book() {
    if (!token) {
      notify("Please login to book this doctor");
      setPage("Login");
      return;
    }
    if (!selectedSlot) {
      notify("Choose a slot first");
      return;
    }
    try {
      await api.post("/appointments", { doctorId: id, dateTime: selectedSlot, mode });
      notify("Appointment booked successfully");
      await loadDetails();
      setSelectedSlot("");
    } catch (err) {
      notify(err.message);
    }
  }

  if (error) {
    return (
      <main className="page">
        <div className="wrap">
          <div className="card">
            <h2>Unable to load doctor details</h2>
            <p className="error">{error}</p>
            <button className="btn" onClick={loadDetails}>Try Again</button>
          </div>
        </div>
      </main>
    );
  }

  if (!details) return <main className="page"><div className="wrap"><Empty text="Loading doctor details..." /></div></main>;
  const doctor = details.doctor;
  const slots = (doctor.availability || []).filter((slot) => !slot.isBooked);

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Doctor Details" title={doctor.userId?.name || "Doctor Profile"} text={`${doctor.specialization} - ${doctor.experience || 0} years experience - Rs ${doctor.fee}`} />
        <div className="two-grid">
          <div className="card">
            <img className="card-image doctor-photo" src={doctorImage(doctor)} alt={doctor.userId?.name || "Doctor"} />
            <h2>{doctor.userId?.name}</h2>
            <p>{doctor.qualifications || "Qualified specialist"}</p>
            <div className="meta-list">
              <span><FaStethoscope /> {doctor.specialization}</span>
              <span><FaStar /> Rating {doctor.rating || 0}</span>
              <span>{doctor.location || doctor.hospital?.name || "Clinic location"}</span>
              <span>{doctor.userId?.email}</span>
            </div>
          </div>
          <div className="card">
            <h2>Book Appointment</h2>
            <label>Consultation Mode
              <select value={mode} onChange={(event) => setMode(event.target.value)}>
                {(doctor.consultationModes || ["online"]).map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <div className="slot-grid">
              {slots.slice(0, 6).map((slot) => (
                <button key={slot.dateTime} className={selectedSlot === slot.dateTime ? "active" : ""} onClick={() => setSelectedSlot(slot.dateTime)}>
                  {formatDate(slot.dateTime)}
                </button>
              ))}
            </div>
            {!slots.length ? <Empty text="No open slots right now." /> : null}
            <button className="btn" onClick={book}>Book This Doctor</button>
          </div>
        </div>
        <div className="card" style={{ marginTop: 18 }}>
          <h2>Patient Reviews</h2>
          {details.reviews?.length ? details.reviews.map((review) => (
            <div className="record-line" key={review._id}>
              <div><strong>{review.patientId?.name || "Patient"}</strong><p>{review.comment || "No comment"}</p></div>
              <span className="status green"><FaStar /> {review.rating}</span>
            </div>
          )) : <Empty text="No reviews yet." />}
        </div>
      </div>
    </main>
  );
}

function PatientDashboard({ api, user, notify }) {
  const [appointments, setAppointments] = useState([]);
  const [profile, setProfile] = useState({ name: user?.name || "", contactNumber: user?.contactNumber || "", address: user?.address || "" });

  useEffect(() => {
    load();
  }, [user?._id]);

  async function load() {
    if (!user?._id) return;
    setAppointments(await api.get(`/appointments/patient/${user._id}`));
  }

  async function updateProfile(event) {
    event.preventDefault();
    try {
      await api.put(`/users/${user._id}`, profile);
      notify("Profile updated");
    } catch (err) {
      notify(err.message);
    }
  }

  async function updateAppointment(id, body) {
    try {
      await api.put(`/appointments/${id}`, body);
      notify("Appointment updated");
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Patient Dashboard" title="Profile, appointments, reports, and care history." text="Manage your healthcare activity from one protected patient dashboard." />
        <div className="two-grid">
          <form className="card" onSubmit={updateProfile}>
            <h2>Profile Management</h2>
            <label>Name<input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></label>
            <label>Contact Number<input value={profile.contactNumber} onChange={(event) => setProfile({ ...profile, contactNumber: event.target.value })} /></label>
            <label>Address<input value={profile.address} onChange={(event) => setProfile({ ...profile, address: event.target.value })} /></label>
            <button className="btn">Save Profile</button>
          </form>
          <ReportUpload api={api} user={user} notify={notify} />
        </div>
        <div className="card" style={{ marginTop: 18 }}>
          <h2>Appointment History</h2>
          {appointments.length ? appointments.map((appointment) => (
            <div className="record-line" key={appointment._id}>
              <div>
                <strong>{appointment.doctorId?.userId?.name || "Doctor"}</strong>
                <p>{formatDate(appointment.dateTime)} - {appointment.mode}</p>
                <span className="status">{appointment.status}</span>
              </div>
              <div className="form-row">
                <button className="btn-muted" onClick={() => updateAppointment(appointment._id, { status: "cancelled" })}>Cancel</button>
                <button className="btn-muted" onClick={() => updateAppointment(appointment._id, { dateTime: new Date(Date.now() + 3 * 86400000).toISOString() })}>Reschedule</button>
              </div>
            </div>
          )) : <Empty text="No appointments yet." />}
        </div>
      </div>
    </main>
  );
}

function DoctorDashboard({ api, user, notify }) {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [slot, setSlot] = useState("");

  useEffect(() => {
    load();
  }, [user?._id]);

  async function load() {
    const doctors = await api.get("/doctors?status=all");
    const mine = doctors.find((item) => item.userId?._id === user?._id);
    setDoctor(mine || null);
    if (mine?._id) setAppointments(await api.get(`/appointments/doctor/${mine._id}`));
  }

  async function addSlot(event) {
    event.preventDefault();
    if (!doctor?._id || !slot) return;
    try {
      await api.post(`/doctors/${doctor._id}/slots`, { dateTime: slot });
      setSlot("");
      notify("Availability slot added");
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  async function setStatus(id, status) {
    try {
      await api.put(`/appointments/${id}`, { status });
      notify(`Appointment ${status}`);
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  const earnings = appointments.filter((item) => item.paymentStatus === "paid" || item.status === "completed").length * (doctor?.fee || 0);

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Doctor Dashboard" title="Availability, patients, appointments, and earnings." text="Manage appointment requests and your practice schedule." />
        {!doctor ? <Empty text="Doctor profile is pending or not found. Register with role Doctor first." /> : (
          <>
            <div className="four-grid">
              <Stat title="Requests" value={appointments.filter((item) => item.status === "pending").length} icon={<FaCalendarCheck />} />
              <Stat title="Patients" value={new Set(appointments.map((item) => item.patientId?._id)).size} icon={<FaUser />} />
              <Stat title="Fee" value={`Rs ${doctor.fee}`} icon={<FaCapsules />} />
              <Stat title="Earnings" value={`Rs ${earnings}`} icon={<FaChartLine />} />
            </div>
            <div className="two-grid" style={{ marginTop: 18 }}>
              <form className="card" onSubmit={addSlot}>
                <h2>Manage Availability</h2>
                <label>New Slot<input type="datetime-local" value={slot} onChange={(event) => setSlot(event.target.value)} /></label>
                <button className="btn">Add Slot</button>
              </form>
              <div className="card">
                <h2>Open Slots</h2>
                {(doctor.availability || []).filter((item) => !item.isBooked).slice(0, 6).map((item) => (
                  <div className="record-line" key={item.dateTime}><span>{formatDate(item.dateTime)}</span><span className="status green">open</span></div>
                ))}
              </div>
            </div>
            <div className="card" style={{ marginTop: 18 }}>
              <h2>Appointment Requests & History</h2>
              {appointments.length ? appointments.map((appointment) => (
                <div className="record-line" key={appointment._id}>
                  <div>
                    <strong>{appointment.patientId?.name || "Patient"}</strong>
                    <p>{formatDate(appointment.dateTime)} - {appointment.mode}</p>
                    <span className="status">{appointment.status}</span>
                  </div>
                  <div className="form-row">
                    <button className="btn-green" onClick={() => setStatus(appointment._id, "confirmed")}>Accept</button>
                    <button className="btn-danger" onClick={() => setStatus(appointment._id, "rejected")}>Reject</button>
                  </div>
                </div>
              )) : <Empty text="No appointment history yet." />}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function NotificationCenter({ api, notify, setUnreadCount }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await api.get("/notifications");
      setItems(data);
      setUnreadCount(data.filter((item) => !item.read).length);
    } catch (err) {
      setError(err.message);
    }
  }

  async function markRead(id) {
    try {
      await api.put(`/notifications/${id}/read`, {});
      notify("Notification marked as read");
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  async function loadDemoNotifications() {
    try {
      const data = await api.post("/notifications/demo", {});
      setItems(data);
      setUnreadCount(data.filter((item) => !item.read).length);
      notify("Demo notifications added");
    } catch (err) {
      notify(err.message);
    }
  }

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Notification Center" title="Appointment, medicine, lab, and system alerts." text="View database-backed notifications and mark them as read." />
        <div className="card">
          <div className="doctor-top" style={{ marginBottom: 12 }}>
            <h2>Alerts</h2>
            <button className="btn-muted" onClick={loadDemoNotifications}>Load Demo Notifications</button>
          </div>
          {error ? <p className="error">{error}</p> : null}
          {items.length ? items.map((item) => (
            <div className={`notification-line ${item.read ? "" : "unread"}`} key={item._id}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.message}</p>
                <span className="badge">{item.channel}</span>
              </div>
              <div>
                <small>{formatDate(item.createdAt)}</small>
                {!item.read ? <button className="btn-muted" onClick={() => markRead(item._id)}>Mark Read</button> : null}
              </div>
            </div>
          )) : <Empty text="No notifications yet." />}
        </div>
      </div>
    </main>
  );
}

function AiAssistant({ api, notify }) {
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/ai/history").then(setHistory).catch(() => setHistory([]));
  }, [api]);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    try {
      const data = await api.post("/ai/recommend", { problem });
      setResult(data);
      setProblem("");
      setHistory(await api.get("/ai/history"));
    } catch (err) {
      notify(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="AI Healthcare Assistant" title="Symptom-based doctor recommendation." text="Describe symptoms to get a specialization recommendation and matching available doctors." />
        <div className="two-grid">
          <form className="card" onSubmit={submit}>
            <h2>Describe Patient Problem</h2>
            <label>Symptoms<textarea value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Example: I have cough and wheezing for three days" required /></label>
            <button className="btn" disabled={loading}><FaBrain /> {loading ? "Checking..." : "Get Recommendation"}</button>
          </form>
          <div className="card">
            <h2>Recommendation</h2>
            {result ? (
              <>
                <h3>{result.recommendation.recommendedDoctor || "More details needed"}</h3>
                <p>{result.recommendation.reason}</p>
                {result.recommendation.emergencyStatus ? <span className="status red">Emergency guidance</span> : null}
                {result.assistantIntake ? <p>{result.assistantIntake.message}</p> : null}
                <h3>Matching Doctors</h3>
                {result.matchingDoctors?.length ? result.matchingDoctors.map((doctor) => (
                  <div className="record-line" key={doctor._id}>
                    <strong>{doctor.userId?.name}</strong>
                    <span>{doctor.specialization}</span>
                  </div>
                )) : <Empty text="No immediate matching slots returned." />}
              </>
            ) : <Empty text="Your recommendation will appear here." />}
          </div>
        </div>
        <div className="card" style={{ marginTop: 18 }}>
          <h2>Assistant History</h2>
          {history.length ? history.slice(0, 8).map((item) => (
            <div className="record-line" key={item._id}>
              <div>
                <strong>{item.recommendedSpecializations?.join(", ") || "Details requested"}</strong>
                <p>{item.reason}</p>
              </div>
              <small>{formatDate(item.createdAt)}</small>
            </div>
          )) : <Empty text="No assistant history yet." />}
        </div>
      </div>
    </main>
  );
}

function MedicalRecords({ api, user, notify }) {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ title: "", recordType: "note", description: "", fileUrl: "" });

  useEffect(() => {
    if (user?._id) load();
  }, [user?._id]);

  async function load() {
    const data = await api.get(`/medical-records/${user._id}`);
    setRecords(data);
  }

  async function submit(event) {
    event.preventDefault();
    try {
      await api.post("/medical-records", form);
      setForm({ title: "", recordType: "note", description: "", fileUrl: "" });
      notify("Medical record added");
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  async function remove(id) {
    try {
      await api.delete(`/medical-records/${id}`);
      notify("Record deleted");
      load();
    } catch (err) {
      notify(err.message);
    }
  }

  async function loadDemoRecords() {
    try {
      const data = await api.post("/medical-records/demo", {});
      setRecords(data);
      notify("Demo medical records added");
    } catch (err) {
      notify(err.message);
    }
  }

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Medical Records" title="Create, view, and delete health records." text="Store notes, reports, prescriptions, treatment summaries, and file links." />
        <div className="two-grid">
          <form className="card" onSubmit={submit}>
            <h2>Add Record</h2>
            <label>Title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
            <label>Type
              <select value={form.recordType} onChange={(e) => setForm({ ...form, recordType: e.target.value })}>
                <option value="note">Note</option>
                <option value="report">Report</option>
                <option value="prescription">Prescription</option>
                <option value="treatment">Treatment</option>
              </select>
            </label>
            <label>Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
            <label>File URL<input value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} placeholder="https://..." /></label>
            <button className="btn"><FaFileMedical /> Save Record</button>
          </form>
          <div className="card">
            <div className="doctor-top" style={{ marginBottom: 12 }}>
              <h2>Your Records</h2>
              <button className="btn-muted" onClick={loadDemoRecords}>Load Demo Records</button>
            </div>
            {records.length ? records.map((record) => (
              <div className="record-line" key={record._id}>
                <div>
                  <strong>{record.title}</strong>
                  <p>{record.description || "No description"}</p>
                  <span className="badge">{record.recordType}</span>
                </div>
                <button className="btn-danger" onClick={() => remove(record._id)}>Delete</button>
              </div>
            )) : <Empty text="No medical records added yet." />}
          </div>
        </div>
      </div>
    </main>
  );
}

function ReportUpload({ api, user, notify }) {
  const [reports, setReports] = useState([]);
  const [title, setTitle] = useState("");
  const [reportType, setReportType] = useState("medical");
  const [file, setFile] = useState(null);

  useEffect(() => {
    loadReports();
  }, [user?._id]);

  async function loadReports() {
    if (!user?._id) return;
    try {
      setReports(await api.get(`/reports/${user._id}`));
    } catch {
      setReports([]);
    }
  }

  async function submit(event) {
    event.preventDefault();
    if (!file) {
      notify("Choose a report file first");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("title", title || file.name);
      formData.append("reportType", reportType);
      formData.append("report", file);
      await api.upload("/reports", formData);
      setTitle("");
      setFile(null);
      notify("Medical report uploaded");
      loadReports();
    } catch (err) {
      notify(err.message);
    }
  }

  return (
    <div className="card">
      <h2>Upload Medical Reports</h2>
      <form className="grid" onSubmit={submit}>
        <label>Report Title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Blood test, X-ray, prescription" /></label>
        <label>Report Type
          <select value={reportType} onChange={(event) => setReportType(event.target.value)}>
            <option value="medical">Medical</option>
            <option value="lab">Lab</option>
            <option value="prescription">Prescription</option>
            <option value="scan">Scan</option>
          </select>
        </label>
        <label>File<input type="file" onChange={(event) => setFile(event.target.files?.[0] || null)} /></label>
        <button className="btn"><FaFileMedical /> Upload Report</button>
      </form>
      <h3 style={{ marginTop: 18 }}>Recent Reports</h3>
      {reports.length ? reports.slice(0, 4).map((report) => (
        <div className="record-line" key={report._id}>
          <div><strong>{report.title}</strong><p>{report.reportType}</p></div>
          <a className="btn-muted" href={report.fileUrl} target="_blank" rel="noreferrer">Open</a>
        </div>
      )) : <Empty text="No uploaded reports yet." />}
    </div>
  );
}

function About() {
  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="About" title="A MERN-only doctor appointment platform." text="S Hospital connects patients, doctors, and admins through a secure appointment, records, reports, pharmacy, wellness, and notification system." />
        <div className="three-grid">
          {[
            ["Patients", FaUser, "Search doctors, book appointments, upload reports, manage profile, and view notifications."],
            ["Doctors", FaUserDoctor, "Manage availability, accept or reject visits, track patient history, and view earnings."],
            ["Admins", FaShieldHeart, "Monitor users, appointments, doctor verification, analytics, and platform reports."],
          ].map(([title, Icon, text]) => (
            <article className="card doctor-card" key={title}>
              <span className="brand-mark"><Icon /></span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

function Contact() {
  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Contact" title="Hospital support and emergency contact." text="Reach the care desk for appointments, pharmacy support, reports, and emergency guidance." />
        <div className="two-grid">
          <div className="card">
            <h2>S Hospital</h2>
            <div className="meta-list">
              <span><FaTruckMedical /> Ambulance: 1088 222 999</span>
              <span>Support: 1800 456 789</span>
              <span>Email: care@shospital.com</span>
              <span>Address: Health Avenue, Care City</span>
            </div>
          </div>
          <form className="card">
            <h2>Contact Form</h2>
            <label>Name<input placeholder="Your name" /></label>
            <label>Email<input type="email" placeholder="you@example.com" /></label>
            <label>Message<textarea placeholder="How can we help?" /></label>
            <button className="btn" type="button">Send Message</button>
          </form>
        </div>
      </div>
    </main>
  );
}

function Pharmacy({ api, user, token, notify, setPage }) {
  const [medicines, setMedicines] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const params = query ? `?q=${encodeURIComponent(query)}` : "";
    api.get(`/medicines${params}`)
      .then((items) => setMedicines(items.length ? items : fallbackMedicines))
      .catch(() => setMedicines(fallbackMedicines));
  }, [api, query]);

  useEffect(() => {
    if (user?._id) api.get(`/medicine-orders/${user._id}`).then(setOrders).catch(() => setOrders([]));
  }, [api, user?._id]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const usingDemoMedicines = medicines.some((medicine) => `${medicine._id}`.startsWith("demo-"));
  const categories = ["All", ...new Set(medicines.map((medicine) => medicine.category).filter(Boolean))].sort((a, b) =>
    a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)
  );
  const visibleMedicines = category === "All" ? medicines : medicines.filter((medicine) => medicine.category === category);

  function add(medicine) {
    setCart((items) => {
      const found = items.find((item) => item.medicineId === medicine._id);
      if (found) return items.map((item) => item.medicineId === medicine._id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...items, { medicineId: medicine._id, name: medicine.name, price: medicine.price, quantity: 1 }];
    });
  }

  async function placeOrder() {
    if (!token) {
      notify("Please login to place a medicine order");
      setPage("Login");
      return;
    }
    if (!cart.length) {
      notify("Add medicines to cart first");
      return;
    }
    try {
      await api.post("/medicine-orders", { items: cart.map(({ medicineId, quantity }) => ({ medicineId, quantity })) });
      setCart([]);
      setOrders(await api.get(`/medicine-orders/${user._id}`));
      notify("Medicine order placed");
    } catch (err) {
      notify(err.message);
    }
  }

  return (
    <main className="page">
      <div className="wrap">
        <SectionHead eyebrow="Online Pharmacy" title="Medicine catalog, stock, cart, and orders." text="Browse backend medicines, add items to cart, and place authenticated medicine orders." />
        <div className="card" style={{ marginBottom: 18 }}>
          <label>Search Medicines<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tablets, category, supplies" /></label>
          {usingDemoMedicines ? <p>Showing built-in demo medicines because the pharmacy API returned no products.</p> : null}
          <div className="nav-links" style={{ justifyContent: "flex-start", marginTop: 14 }}>
            {categories.map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="two-grid">
          <div className="grid">
            {visibleMedicines.map((medicine) => (
              <article className="card" key={medicine._id}>
                <img className="card-image" src={medicine.image || medicineImages[medicine.category] || medicineImages.Vitamins} alt={medicine.name} />
                <div className="doctor-top">
                  <div>
                    <h3>{medicine.name}</h3>
                    <p>{medicine.category || "General medicine"}</p>
                  </div>
                  <span className={medicine.stock > 0 ? "status green" : "status red"}>{medicine.stock > 0 ? `${medicine.stock} in stock` : "Out of stock"}</span>
                </div>
                <p>Rs {medicine.price} {medicine.prescriptionRequired ? "- Prescription required" : "- OTC available"}</p>
                <button className="btn" disabled={medicine.stock <= 0} onClick={() => add(medicine)}><FaCapsules /> Add To Cart</button>
              </article>
            ))}
            {!visibleMedicines.length ? <Empty text="No medicines found for this category." /> : null}
          </div>
          <aside className="card">
            <h2>Cart</h2>
            {cart.length ? cart.map((item) => (
              <div className="cart-line" key={item.medicineId}>
                <span>{item.name} x {item.quantity}</span>
                <strong>Rs {item.price * item.quantity}</strong>
              </div>
            )) : <Empty text="No medicines added yet." />}
            <h3>Total: Rs {total}</h3>
            <button className="btn" onClick={placeOrder}>Place Order</button>
            <h2 style={{ marginTop: 24 }}>Recent Orders</h2>
            {orders.length ? orders.slice(0, 5).map((order) => (
              <div className="cart-line" key={order._id}>
                <span>{order.status}</span>
                <strong>Rs {order.total}</strong>
              </div>
            )) : <Empty text="No orders yet." />}
          </aside>
        </div>
      </div>
    </main>
  );
}

function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
}

function Stat({ title, value, icon }) {
  return (
    <div className="card">
      <div className="doctor-top">
        <div>
          <p>{title}</p>
          <h2>{value}</h2>
        </div>
        <span className="brand-mark">{icon}</span>
      </div>
    </div>
  );
}

function Empty({ text }) {
  return <div className="empty">{text}</div>;
}

function ToastStack({ items }) {
  return (
    <div className="toast-stack">
      {items.map((item) => <div className="toast" key={item.id}>{item.message}</div>)}
    </div>
  );
}

function formatDate(value) {
  if (!value) return "Not scheduled";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
