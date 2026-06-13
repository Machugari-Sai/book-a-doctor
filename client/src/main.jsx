import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaBell,
  FaBookMedical,
  FaBrain,
  FaBriefcaseMedical,
  FaCalendarCheck,
  FaCapsules,
  FaCircleCheck,
  FaChevronLeft,
  FaChevronRight,
  FaClipboardList,
  FaCommentMedical,
  FaDumbbell,
  FaFacebookF,
  FaFileMedical,
  FaHeartPulse,
  FaHospital,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaMicroscope,
  FaPhone,
  FaRegClock,
  FaMagnifyingGlass,
  FaShieldHeart,
  FaSpa,
  FaStar,
  FaStethoscope,
  FaSyringe,
  FaTwitter,
  FaTruckMedical,
  FaUser,
  FaUserDoctor,
  FaVideo,
  FaWeightScale,
} from "react-icons/fa6";

const hospitalImage =
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=85";
const doctorsImage =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=85";
const medicalImage =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85";

const styles = `
* { box-sizing: border-box; }
:root {
  --sky: #0ea5e9;
  --sky-dark: #0279bd;
  --purple: #7c3aed;
  --ink: #132238;
  --muted: #65758b;
  --soft: #f4f7fb;
  --line: #e4edf6;
  --shadow: 0 18px 45px rgba(17, 39, 73, .12);
  --shadow-soft: 0 10px 26px rgba(17, 39, 73, .08);
}
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: var(--ink);
  background: #fff;
}
button, input, select { font: inherit; }
button {
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 800;
  letter-spacing: 0;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
.page { min-height: 100vh; overflow-x: hidden; background: #fff; }
.page-panel { min-height: 58vh; }
.records-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.record-card {
  padding: 20px;
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
}
.record-card p { color: var(--muted); line-height: 1.6; }
.info-bar {
  background: linear-gradient(90deg, #e9f8ff, #fff, #f3edff);
  border-bottom: 1px solid var(--line);
  color: #28506d;
  font-size: 13px;
}
.info-inner {
  width: min(1240px, calc(100% - 32px));
  margin: 0 auto;
  min-height: 42px;
  display: grid;
  grid-template-columns: 1fr minmax(220px, 360px) 1fr;
  align-items: center;
  gap: 14px;
}
.info-list { display: flex; gap: 18px; flex-wrap: wrap; align-items: center; }
.info-list.right { justify-content: flex-end; }
.info-item { display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; font-weight: 700; }
.welcome-track {
  overflow: hidden;
  color: var(--sky-dark);
  font-weight: 900;
  text-align: center;
  white-space: nowrap;
}
.welcome-track span {
  display: inline-block;
  min-width: 100%;
  animation: marquee 11s linear infinite;
}
@keyframes marquee {
  from { transform: translateX(100%); }
  to { transform: translateX(-100%); }
}
.navbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(255,255,255,.92);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(226, 236, 248, .9);
}
.nav-inner {
  width: min(1240px, calc(100% - 32px));
  margin: 0 auto;
  min-height: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: 950;
  white-space: nowrap;
}
.brand-mark {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: linear-gradient(135deg, var(--sky), #70d8ff);
  color: white;
  box-shadow: 0 12px 24px rgba(14, 165, 233, .28);
}
.brand-s { color: var(--sky); }
.nav-links { display: flex; align-items: center; gap: 4px; flex: 1; justify-content: center; }
.nav-links button {
  padding: 10px 9px;
  border-radius: 8px;
  color: #334766;
  font-size: 14px;
  font-weight: 800;
  transition: .2s ease;
  background: transparent;
}
.nav-links button:hover, .nav-links button.active { background: #eff8ff; color: var(--sky-dark); }
.nav-actions { display: flex; align-items: center; gap: 9px; }
.icon-btn {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  color: #24415f;
  background: #f5f9fd;
  border: 1px solid var(--line);
  box-shadow: 0 6px 18px rgba(17,39,73,.05);
}
.primary-btn, .ghost-btn, .purple-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  padding: 11px 18px;
}
.primary-btn {
  color: white;
  background: linear-gradient(135deg, var(--sky), #36c8f5);
  box-shadow: 0 14px 26px rgba(14, 165, 233, .24);
}
.purple-btn {
  color: white;
  background: linear-gradient(135deg, var(--purple), #a78bfa);
  box-shadow: 0 14px 26px rgba(124, 58, 237, .22);
}
.ghost-btn {
  color: #18425f;
  background: rgba(255,255,255,.9);
  border: 1px solid rgba(255,255,255,.58);
}
.hero {
  position: relative;
  min-height: 670px;
  display: grid;
  align-items: center;
  color: white;
  overflow: hidden;
  background:
    linear-gradient(90deg, rgba(8, 20, 39, .88), rgba(10, 38, 67, .62) 46%, rgba(4, 16, 31, .74)),
    url("${hospitalImage}") center/cover;
}
.hero::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 74% 25%, rgba(14,165,233,.24), transparent 30%), linear-gradient(0deg, rgba(6,16,31,.56), transparent 36%);
}
.hero-inner {
  position: relative;
  z-index: 1;
  width: min(1240px, calc(100% - 32px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.04fr .96fr;
  gap: 34px;
  align-items: center;
  padding: 86px 0 58px;
}
.hero-copy h1 {
  margin: 0;
  max-width: 780px;
  font-size: clamp(42px, 6vw, 78px);
  line-height: .98;
  letter-spacing: 0;
}
.hero-copy p {
  max-width: 710px;
  margin: 22px 0 0;
  color: #e8f6ff;
  font-size: clamp(16px, 2vw, 20px);
  line-height: 1.65;
}
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.hero-media {
  display: grid;
  grid-template-columns: 1fr .82fr;
  gap: 14px;
  align-items: end;
}
.hero-photo {
  min-height: 395px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  border: 1px solid rgba(255,255,255,.22);
  background: center/cover;
}
.hero-photo.small {
  min-height: 245px;
  margin-bottom: 48px;
}
.stats-ribbon {
  width: min(1240px, calc(100% - 32px));
  margin: -46px auto 0;
  position: relative;
  z-index: 4;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: rgba(255,255,255,.96);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow);
  overflow: hidden;
}
.stat-box { padding: 22px; border-right: 1px solid var(--line); }
.stat-box:last-child { border-right: 0; }
.stat-box strong { display: block; font-size: 27px; color: var(--sky-dark); }
.stat-box span { color: var(--muted); font-weight: 700; font-size: 14px; }
.section {
  padding: 82px 0;
  background: #fff;
}
.section.soft { background: linear-gradient(180deg, #f6f9fd, #fff); }
.wrap { width: min(1240px, calc(100% - 32px)); margin: 0 auto; }
.section-head {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 26px;
}
.eyebrow {
  margin: 0 0 9px;
  color: var(--purple);
  font-size: 13px;
  font-weight: 950;
  text-transform: uppercase;
  letter-spacing: 0;
}
.section-head h2, .simple-head h2 {
  margin: 0;
  font-size: clamp(30px, 4vw, 46px);
  line-height: 1.05;
  letter-spacing: 0;
}
.section-head p, .simple-head p { margin: 10px 0 0; max-width: 660px; color: var(--muted); line-height: 1.65; }
.search-panel {
  padding: 24px;
  border: 1px solid rgba(255,255,255,.62);
  border-radius: 8px;
  background: linear-gradient(135deg, rgba(255,255,255,.86), rgba(236,248,255,.7));
  box-shadow: var(--shadow);
  backdrop-filter: blur(18px);
  margin-bottom: 32px;
}
.search-grid {
  display: grid;
  grid-template-columns: 1.25fr repeat(5, 1fr) auto;
  gap: 12px;
  align-items: end;
}
.field label {
  display: block;
  margin: 0 0 7px;
  color: #30445d;
  font-size: 12px;
  font-weight: 900;
}
.field input, .field select, .newsletter input {
  width: 100%;
  min-height: 45px;
  border: 1px solid #d9e7f4;
  border-radius: 8px;
  background: rgba(255,255,255,.92);
  color: var(--ink);
  padding: 0 12px;
  outline: none;
}
.card-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.service-card, .speciality-card, .doctor-card, .wellness-card, .medicine-card, .package-card, .blog-card, .testimonial-card, .consult-card {
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
  overflow: hidden;
}
.service-card {
  padding: 22px;
  min-height: 176px;
}
.service-icon, .round-icon {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  color: white;
  background: linear-gradient(135deg, var(--sky), var(--purple));
  box-shadow: 0 14px 24px rgba(14,165,233,.22);
  margin-bottom: 18px;
}
.service-card h3, .speciality-card h3, .wellness-card h3, .medicine-card h3, .package-card h3, .consult-card h3 { margin: 0 0 8px; font-size: 19px; }
.service-card p, .speciality-card p, .wellness-card p, .medicine-card p, .package-card p, .blog-card p, .consult-card p { margin: 0; color: var(--muted); line-height: 1.58; }
.image-card img, .blog-card img, .speciality-card img, .doctor-photo, .patient-photo, .medicine-img {
  width: 100%;
  object-fit: cover;
}
.speciality-card img { height: 150px; }
.speciality-body, .doctor-body, .medicine-body, .blog-body, .package-card, .consult-card, .wellness-card { padding: 18px; }
.text-btn {
  margin-top: 16px;
  color: var(--sky-dark);
  background: #eef8ff;
  padding: 10px 13px;
}
.doctor-layout {
  display: grid;
  grid-template-columns: 270px 1fr;
  gap: 22px;
}
.filter-panel {
  align-self: start;
  padding: 18px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
  display: grid;
  gap: 14px;
}
.doctor-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.doctor-photo { height: 210px; object-position: top center; }
.doctor-card h3 { margin: 0 0 4px; font-size: 20px; }
.doctor-card .meta { color: var(--muted); font-weight: 700; margin: 0 0 10px; }
.badge-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 5px 9px;
  border-radius: 999px;
  background: #eef8ff;
  color: var(--sky-dark);
  font-size: 12px;
  font-weight: 900;
}
.badge.purple { background: #f3edff; color: var(--purple); }
.badge.green { background: #edfdf5; color: #07804f; }
.doctor-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
.doctor-actions button { min-height: 42px; }
.wellness-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.wellness-card {
  min-height: 216px;
  background: linear-gradient(145deg, #fff, #f1fbff);
}
.wellness-card .round-icon { margin-bottom: 14px; }
.commerce-layout {
  display: grid;
  grid-template-columns: 1fr 310px;
  gap: 22px;
  align-items: start;
}
.category-pills { display: flex; flex-wrap: wrap; gap: 10px; margin: 16px 0 22px; }
.category-pills button {
  padding: 10px 13px;
  color: #2c4660;
  background: #fff;
  border: 1px solid var(--line);
}
.category-pills button.active { color: white; background: var(--sky); }
.medicine-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.medicine-img { height: 150px; background: #f4fbff; }
.price-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 12px 0; }
.price { font-size: 22px; color: var(--sky-dark); font-weight: 950; }
.discount { color: #07804f; font-weight: 900; }
.qty { display: flex; align-items: center; gap: 8px; }
.qty button { width: 32px; height: 32px; color: var(--sky-dark); background: #eef8ff; }
.medicine-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
.cart-panel, .tracking-panel {
  padding: 18px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
}
.cart-item { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--muted); }
.package-grid, .consult-grid, .blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.package-card { background: linear-gradient(145deg, #fff, #f7fbff); }
.package-card strong { display: block; margin: 14px 0; color: var(--sky-dark); font-size: 27px; }
.consult-card { background: #fff; }
.consult-card .round-icon { margin-bottom: 14px; }
.testimonial-stage { position: relative; }
.testimonial-card {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 22px;
  padding: 22px;
  align-items: center;
  min-height: 250px;
}
.patient-photo { height: 190px; border-radius: 8px; }
.stars { display: flex; gap: 4px; color: #f59e0b; margin-bottom: 12px; }
.testimonial-card blockquote { margin: 0; color: #445875; font-size: 20px; line-height: 1.55; }
.testimonial-controls { display: flex; gap: 10px; margin-top: 14px; justify-content: flex-end; }
.blog-card img { height: 180px; }
.blog-meta { display: flex; justify-content: space-between; gap: 12px; color: var(--muted); font-size: 13px; font-weight: 800; margin-bottom: 10px; }
.faq-list { display: grid; gap: 12px; }
.faq-item {
  padding: 18px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
}
.faq-item summary { cursor: pointer; font-weight: 900; }
.faq-item p { color: var(--muted); line-height: 1.65; }
.toast-stack {
  position: fixed;
  top: 92px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 60;
  display: grid;
  gap: 10px;
  width: min(440px, calc(100% - 28px));
}
.toast {
  padding: 15px 18px;
  border-radius: 8px;
  color: #063b28;
  background: rgba(236, 253, 245, .96);
  border: 1px solid #baf1d8;
  box-shadow: var(--shadow);
  font-weight: 900;
}
.footer {
  background: #071729;
  color: #dbeafe;
  padding: 58px 0 24px;
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.2fr repeat(4, 1fr);
  gap: 26px;
}
.footer h3, .footer h4 { color: white; margin: 0 0 14px; }
.footer p, .footer a { color: #b8c9dc; line-height: 1.7; font-size: 14px; }
.footer-links { display: grid; gap: 8px; }
.socials { display: flex; gap: 10px; margin-top: 14px; }
.socials a { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 8px; background: rgba(255,255,255,.1); color: white; }
.newsletter { display: grid; gap: 10px; }
.footer-bottom { border-top: 1px solid rgba(255,255,255,.1); margin-top: 34px; padding-top: 18px; display: flex; justify-content: space-between; gap: 12px; color: #95a9bf; font-size: 13px; }
@media (max-width: 1120px) {
  .nav-inner { flex-wrap: wrap; padding: 12px 0; }
  .nav-links { order: 3; width: 100%; display: flex; flex-wrap: wrap; justify-content: flex-start; }
  .hero-inner, .doctor-layout, .commerce-layout { grid-template-columns: 1fr; }
  .card-grid, .stats-ribbon { grid-template-columns: repeat(2, 1fr); }
  .doctor-grid, .medicine-grid, .package-grid, .consult-grid, .blog-grid, .wellness-grid { grid-template-columns: repeat(2, 1fr); }
  .search-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 760px) {
  .records-grid { grid-template-columns: 1fr; }
  .info-inner { grid-template-columns: 1fr; padding: 10px 0; }
  .info-list, .info-list.right { justify-content: center; }
  .nav-inner { align-items: flex-start; flex-direction: column; padding: 12px 0; }
  .nav-actions { width: 100%; flex-wrap: wrap; }
  .nav-actions .primary-btn { flex: 1; }
  .hero { min-height: auto; }
  .hero-inner { padding: 54px 0 72px; }
  .hero-media { grid-template-columns: 1fr; }
  .hero-photo, .hero-photo.small { min-height: 250px; margin: 0; }
  .stats-ribbon, .card-grid, .doctor-grid, .medicine-grid, .package-grid, .consult-grid, .blog-grid, .wellness-grid, .search-grid, .footer-grid { grid-template-columns: 1fr; }
  .section { padding: 58px 0; }
  .section-head { align-items: start; flex-direction: column; }
  .testimonial-card { grid-template-columns: 1fr; }
  .footer-bottom { flex-direction: column; }
}
`;

const services = [
  ["Book Appointment", FaCalendarCheck, "Schedule in-person and online visits with verified hospital doctors."],
  ["Find Doctor", FaUserDoctor, "Search specialists by location, rating, experience and availability."],
  ["Specialities", FaStethoscope, "Explore advanced departments with multidisciplinary clinical teams."],
  ["Order Medicines", FaCapsules, "Buy prescribed medicines with cart, stock and tracking support."],
  ["Wellness Programs", FaSpa, "Personalized mental, fitness, nutrition and preventive care programs."],
  ["Lab Tests", FaMicroscope, "Book diagnostics, home sample collection and report delivery."],
  ["Health Checkups", FaClipboardList, "Choose curated packages for every age and lifestyle."],
  ["Vaccinations", FaSyringe, "Plan adult, child, travel and seasonal vaccination schedules."],
  ["Medical Records", FaFileMedical, "Keep prescriptions, reports and discharge summaries in one place."],
  ["Emergency Care", FaTruckMedical, "24/7 emergency, trauma, ICU and ambulance coordination."],
  ["Online Consultation", FaVideo, "Connect through secure video, voice or chat consultation."],
  ["Second Opinion", FaCommentMedical, "Get expert review for diagnosis, surgery and treatment plans."],
];

const specialityImages = [
  "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=700&q=80",
];

const specialities = [
  ["Cardiology", FaHeartPulse, "Advanced heart care, cath lab support and preventive cardiology."],
  ["Neurology", FaBrain, "Stroke, epilepsy, movement disorder and neuro-rehabilitation care."],
  ["Orthopedics", FaBriefcaseMedical, "Joint replacement, sports injuries and spine care programs."],
  ["Dermatology", FaShieldHeart, "Skin, hair, cosmetic dermatology and allergy-focused care."],
  ["Pediatrics", FaUserDoctor, "Child-friendly care, immunization and pediatric emergency support."],
  ["Oncology", FaRibbonIcon, "Precision cancer diagnosis, chemotherapy and integrated oncology."],
  ["Gastroenterology", FaStethoscope, "Digestive health, endoscopy, liver and pancreatic care."],
  ["ENT", FaBookMedical, "Ear, nose, throat, sinus and voice disorder management."],
  ["Gynecology", FaUserDoctor, "Women wellness, maternity, fertility and surgical gynecology."],
  ["Pulmonology", FaLungsIcon, "Asthma, COPD, sleep medicine and respiratory intensive care."],
];

function FaRibbonIcon(props) {
  return <FaShieldHeart {...props} />;
}

function FaLungsIcon(props) {
  return <FaHeartPulse {...props} />;
}

const doctors = [
  {
    name: "Dr. Ananya Rao",
    qualification: "MBBS, MD, DM Cardiology",
    speciality: "Cardiology",
    experience: 16,
    gender: "Female",
    location: "Hyderabad",
    rating: 4.9,
    availability: "Today 5:30 PM",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Dr. Vikram Menon",
    qualification: "MBBS, MS Orthopedics",
    speciality: "Orthopedics",
    experience: 14,
    gender: "Male",
    location: "Bengaluru",
    rating: 4.8,
    availability: "Tomorrow 10:00 AM",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Dr. Meera Iyer",
    qualification: "MBBS, MD Neurology",
    speciality: "Neurology",
    experience: 18,
    gender: "Female",
    location: "Chennai",
    rating: 4.9,
    availability: "Today 7:00 PM",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Dr. Arjun Shah",
    qualification: "MBBS, MD Dermatology",
    speciality: "Dermatology",
    experience: 11,
    gender: "Male",
    location: "Mumbai",
    rating: 4.7,
    availability: "Fri 11:30 AM",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Dr. Nisha Kapoor",
    qualification: "MBBS, DCH Pediatrics",
    speciality: "Pediatrics",
    experience: 12,
    gender: "Female",
    location: "Delhi",
    rating: 4.8,
    availability: "Today 3:45 PM",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Dr. Rohan Reddy",
    qualification: "MBBS, MD Pulmonology",
    speciality: "Pulmonology",
    experience: 15,
    gender: "Male",
    location: "Hyderabad",
    rating: 4.9,
    availability: "Tomorrow 1:15 PM",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80",
  },
];

const wellness = [
  ["Mental Wellness", FaBrain, "Therapist-led plans for mood, sleep, burnout and emotional resilience."],
  ["Yoga", FaSpa, "Hospital-backed yoga routines for flexibility, breathing and recovery."],
  ["Meditation", FaShieldHeart, "Guided mindfulness programs for anxiety and stress balance."],
  ["Fitness", FaDumbbell, "Personalized movement plans with clinical monitoring."],
  ["Weight Management", FaWeightScale, "Sustainable nutrition, activity and habit coaching."],
  ["Diet Plans", FaClipboardList, "Condition-specific meal plans for diabetes, heart and gut health."],
  ["Stress Management", FaCommentMedical, "Coaching, assessments and lifestyle correction support."],
  ["Preventive Care", FaHeartPulse, "Risk screening, vaccines and periodic wellness reviews."],
  ["Health Coaching", FaUserDoctor, "Dedicated coach support for measurable health goals."],
];

const medicines = [
  ["Dolo 650", "Pain Relief", 35, "12% off", "In Stock", "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80"],
  ["GlucoCare", "Diabetes", 220, "18% off", "In Stock", "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=700&q=80"],
  ["CardioPlus", "Heart Care", 310, "10% off", "In Stock", "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=700&q=80"],
  ["Vitamin D3", "Vitamins", 180, "25% off", "In Stock", "https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=700&q=80"],
  ["Derma Shield", "Skin Care", 145, "15% off", "Limited Stock", "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=80"],
  ["Kid Immuno Syrup", "Children Care", 120, "8% off", "In Stock", "https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=700&q=80"],
];

const packages = [
  ["Basic Health Checkup", "CBC, sugar, liver, kidney and physician review", 1499],
  ["Diabetes Package", "HbA1c, fasting glucose, kidney profile and diet consult", 2199],
  ["Heart Package", "ECG, lipid profile, echo screening and cardiology consult", 3499],
  ["Women Wellness Package", "Thyroid, vitamin, gynecology and preventive screening", 2999],
  ["Senior Citizen Package", "Cardiac, bone, kidney and chronic care assessment", 4499],
  ["Executive Package", "Comprehensive corporate preventive health evaluation", 5999],
  ["Family Package", "Four-member annual wellness and doctor consultation plan", 7999],
];

const testimonials = [
  ["Priya Sharma", "Dr. Ananya Rao", "The cardiology team handled my father's emergency with extraordinary speed and compassion. Booking follow-ups and reports online made everything easier.", "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80"],
  ["Rahul Verma", "Dr. Vikram Menon", "From consultation to physiotherapy, the orthopedic care felt coordinated and premium. The appointment system is smooth and transparent.", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80"],
  ["Sara Khan", "Dr. Meera Iyer", "The online consultation was on time, detailed and reassuring. I could manage medicine orders and my records in the same place.", "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=80"],
];

const blogs = [
  ["Heart Health After 40", "Cardiology", "June 12, 2026", "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=700&q=80"],
  ["Managing Stress With Clinical Wellness", "Wellness", "June 9, 2026", "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=80"],
  ["When Should You See a Neurologist?", "Neurology", "June 5, 2026", "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80"],
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: .65, ease: "easeOut" } },
};

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [toast, setToast] = useState([]);
  const [doctorFilters, setDoctorFilters] = useState({
    location: "All",
    speciality: "All",
    experience: "All",
    gender: "All",
    availability: "All",
  });
  const [medicineCategory, setMedicineCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [testimonial, setTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTestimonial((current) => (current + 1) % testimonials.length), 4200);
    return () => clearInterval(timer);
  }, []);

  function notify(message) {
    const id = crypto.randomUUID();
    setToast((items) => [...items, { id, message }]);
    setTimeout(() => setToast((items) => items.filter((item) => item.id !== id)), 4000);
  }

  function addToCart(medicine) {
    setCart((items) => {
      const found = items.find((item) => item.name === medicine[0]);
      if (found) return items.map((item) => (item.name === medicine[0] ? { ...item, qty: item.qty + 1 } : item));
      return [...items, { name: medicine[0], price: medicine[2], qty: 1 }];
    });
  }

  const filteredDoctors = doctors.filter((doctor) => {
    const expMatch =
      doctorFilters.experience === "All" ||
      (doctorFilters.experience === "10+ Years" ? doctor.experience >= 10 : doctor.experience >= 15);
    return (
      (doctorFilters.location === "All" || doctor.location === doctorFilters.location) &&
      (doctorFilters.speciality === "All" || doctor.speciality === doctorFilters.speciality) &&
      expMatch &&
      (doctorFilters.gender === "All" || doctor.gender === doctorFilters.gender) &&
      (doctorFilters.availability === "All" || doctor.availability.includes("Today"))
    );
  });

  const filteredMedicines =
    medicineCategory === "All" ? medicines : medicines.filter((medicine) => medicine[1] === medicineCategory);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.qty, 0);

  function openPage(page) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPage() {
    if (activePage === "Doctors") {
      return <DoctorDirectory filters={doctorFilters} setFilters={setDoctorFilters} doctors={filteredDoctors} notify={notify} />;
    }
    if (activePage === "Specialities") return <Specialities />;
    if (activePage === "Wellness") return <Wellness />;
    if (activePage === "Order Medicines") {
      return (
        <OrderMedicines
          category={medicineCategory}
          setCategory={setMedicineCategory}
          medicines={filteredMedicines}
          cart={cart}
          cartTotal={cartTotal}
          addToCart={addToCart}
          notify={notify}
        />
      );
    }
    if (activePage === "Health Packages") return <HealthPackages notify={notify} />;
    if (activePage === "Medical Records") return <MedicalRecords />;
    if (activePage === "Blogs") return <Blogs />;
    if (activePage === "Contact") return <Footer notify={notify} />;
    return (
      <>
        <Hero notify={notify} setPage={openPage} />
        <StatsRibbon />
        <Services notify={notify} />
        <Testimonials active={testimonial} setActive={setTestimonial} />
        <Faq />
      </>
    );
  }

  return (
    <div className="page">
      <style>{styles}</style>
      <ToastStack items={toast} />
      <TopInfoBar />
      <Navbar notify={notify} activePage={activePage} setPage={openPage} />
      <main className="page-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: .28 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      {activePage !== "Contact" ? <Footer notify={notify} /> : null}
    </div>
  );
}

function ToastStack({ items }) {
  return (
    <div className="toast-stack">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            className="toast"
            key={item.id}
            initial={{ opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: .3 }}
          >
            {item.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function TopInfoBar() {
  return (
    <div className="info-bar">
      <div className="info-inner">
        <div className="info-list">
          <span className="info-item"><FaRegClock /> 24/7 Emergency Service</span>
          <span className="info-item"><FaTruckMedical /> Ambulance: 1088 222 999</span>
        </div>
        <div className="welcome-track"><span>Welcome to S Hospital</span></div>
        <div className="info-list right">
          <span className="info-item"><FaPhone /> Customer Support: 1800 456 789</span>
        </div>
      </div>
    </div>
  );
}

function Navbar({ notify, activePage, setPage }) {
  const links = ["Home", "Doctors", "Specialities", "Wellness", "Order Medicines", "Health Packages", "Medical Records", "Blogs", "Contact"];
  return (
    <header className="navbar">
      <div className="nav-inner">
        <button className="brand" type="button" onClick={() => setPage("Home")} aria-label="S Hospital home" style={{ background: "transparent", color: "inherit", padding: 0 }}>
          <span className="brand-mark"><FaHospital /></span>
          <span><span className="brand-s">S</span> Hospital</span>
        </button>
        <nav className="nav-links">
          {links.map((link) => (
            <button key={link} type="button" className={activePage === link ? "active" : ""} onClick={() => setPage(link)}>
              {link}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search"><FaMagnifyingGlass /></button>
          <button className="icon-btn" aria-label="Notifications" onClick={() => notify("✅ You have no new medical alerts")}><FaBell /></button>
          <button className="icon-btn" aria-label="Profile"><FaUser /></button>
          <button className="primary-btn" onClick={() => setPage("Doctors")}><FaCalendarCheck /> Book Appointment</button>
        </div>
      </div>
    </header>
  );
}

function Hero({ setPage }) {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={fadeUp}>
          <h1>Healthcare You Can Trust. Care You Deserve.</h1>
          <p>Book appointments, consult expert doctors, order medicines and manage your health from one platform.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => setPage("Doctors")}><FaCalendarCheck /> Book Appointment</button>
            <button className="ghost-btn" onClick={() => setPage("Doctors")}><FaUserDoctor /> Find Doctors</button>
            <button className="ghost-btn" onClick={() => setPage("Order Medicines")}><FaCapsules /> Order Medicines</button>
            <button className="purple-btn" onClick={() => setPage("Wellness")}><FaSpa /> Wellness Programs</button>
          </div>
        </motion.div>
        <motion.div className="hero-media" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .18 }}>
          <div className="hero-photo" style={{ backgroundImage: `linear-gradient(0deg, rgba(4,16,31,.32), rgba(4,16,31,.05)), url(${doctorsImage})` }} />
          <div className="hero-photo small" style={{ backgroundImage: `linear-gradient(0deg, rgba(4,16,31,.28), rgba(4,16,31,.03)), url(${medicalImage})` }} />
        </motion.div>
      </div>
    </section>
  );
}

function StatsRibbon() {
  return (
    <div className="stats-ribbon">
      {[
        ["30+", "Centres of Excellence"],
        ["650+", "Specialist Doctors"],
        ["24/7", "Emergency and ICU Care"],
        ["1M+", "Patients Served"],
      ].map(([value, label]) => (
        <div className="stat-box" key={label}><strong>{value}</strong><span>{label}</span></div>
      ))}
    </div>
  );
}

function Services({ notify }) {
  return (
    <section className="section soft" id="services">
      <div className="wrap">
        <SectionHead eyebrow="Smart healthcare access" title="Everything your family needs, in one premium hospital platform." text="Search care by doctor, speciality, hospital, medicines, symptoms and location with a modern Fortis-style discovery experience." />
        <div className="search-panel">
          <div className="search-grid">
            <Field label="Doctor" placeholder="Search doctor" />
            <SelectField label="Speciality" options={["Any", "Cardiology", "Neurology", "Orthopedics", "Pediatrics"]} />
            <SelectField label="Hospital" options={["S Hospital Main", "S Hospital North", "S Hospital West"]} />
            <Field label="Medicine" placeholder="Search medicines" />
            <Field label="Symptoms" placeholder="Fever, cough..." />
            <SelectField label="Location" options={["Hyderabad", "Bengaluru", "Chennai", "Mumbai"]} />
            <button className="primary-btn"><FaMagnifyingGlass /> Search</button>
          </div>
        </div>
        <div className="card-grid">
          {services.map(([title, Icon, text], index) => (
            <MotionCard className="service-card" key={title} delay={index * .025}>
              <div className="service-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              {["Book Appointment", "Order Medicines", "Online Consultation"].includes(title) ? (
                <button className="text-btn" onClick={() => notify(title === "Order Medicines" ? "✅ Order Placed Successfully" : title === "Online Consultation" ? "✅ Consultation Confirmed" : "✅ Appointment Booked Successfully")}>
                  Start Now
                </button>
              ) : null}
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Specialities() {
  return (
    <section className="section" id="specialities">
      <div className="wrap">
        <SectionHead eyebrow="Centres of excellence" title="Advanced specialities with expert-led care pathways." text="Choose from focused clinical departments designed around fast diagnosis, coordinated treatment and long-term recovery." />
        <div className="card-grid">
          {specialities.map(([title, Icon, text], index) => (
            <MotionCard className="speciality-card image-card" key={title} delay={index * .025}>
              <img src={specialityImages[index % specialityImages.length]} alt={`${title} department`} />
              <div className="speciality-body">
                <div className="service-icon"><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <button className="text-btn">Explore</button>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function DoctorDirectory({ filters, setFilters, doctors, notify }) {
  return (
    <section className="section soft" id="doctors">
      <div className="wrap">
        <SectionHead eyebrow="Doctor directory" title="Find the right specialist by location, experience and availability." text="Professional doctor cards with quick booking, profile previews and clear availability details." />
        <div className="doctor-layout">
          <aside className="filter-panel">
            <h3>Filter Doctors</h3>
            <SelectField label="Location" value={filters.location} onChange={(v) => setFilters({ ...filters, location: v })} options={["All", "Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Delhi"]} />
            <SelectField label="Speciality" value={filters.speciality} onChange={(v) => setFilters({ ...filters, speciality: v })} options={["All", "Cardiology", "Neurology", "Orthopedics", "Dermatology", "Pediatrics", "Pulmonology"]} />
            <SelectField label="Experience" value={filters.experience} onChange={(v) => setFilters({ ...filters, experience: v })} options={["All", "10+ Years", "15+ Years"]} />
            <SelectField label="Gender" value={filters.gender} onChange={(v) => setFilters({ ...filters, gender: v })} options={["All", "Female", "Male"]} />
            <SelectField label="Availability" value={filters.availability} onChange={(v) => setFilters({ ...filters, availability: v })} options={["All", "Today"]} />
          </aside>
          <div className="doctor-grid">
            {doctors.map((doctor, index) => (
              <MotionCard className="doctor-card" key={doctor.name} delay={index * .04}>
                <img className="doctor-photo" src={doctor.image} alt={doctor.name} />
                <div className="doctor-body">
                  <h3>{doctor.name}</h3>
                  <p className="meta">{doctor.qualification}</p>
                  <div className="badge-row">
                    <span className="badge">{doctor.speciality}</span>
                    <span className="badge purple">{doctor.experience} Years</span>
                <span className="badge green"><FaStar /> {doctor.rating}</span>
                  </div>
                  <p><FaLocationDot /> {doctor.location}</p>
                  <p><FaRegClock /> {doctor.availability}</p>
                  <div className="doctor-actions">
                    <button className="primary-btn" onClick={() => notify("✅ Appointment Booked Successfully")}>Book</button>
                    <button className="text-btn">View Profile</button>
                  </div>
                </div>
              </MotionCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Wellness() {
  return (
    <section className="section" id="wellness">
      <div className="wrap">
        <SectionHead eyebrow="Wellness programs" title="Beautiful, preventive and deeply personal healthcare." text="Blend clinical oversight with lifestyle design through mental wellness, fitness, yoga, diet planning and health coaching." />
        <div className="wellness-grid">
          {wellness.map(([title, Icon, text], index) => (
            <MotionCard className="wellness-card" key={title} delay={index * .03}>
              <div className="round-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function OrderMedicines({ category, setCategory, medicines, cart, cartTotal, addToCart, notify }) {
  const categories = ["All", "Pain Relief", "Diabetes", "Heart Care", "Vitamins", "Skin Care", "Children Care", "Personal Care", "Medical Devices"];
  return (
    <section className="section soft" id="medicines">
      <div className="wrap">
        <SectionHead eyebrow="Pharmacy" title="Order medicines with discounts, cart and tracking." text="A professional medicine store experience for common categories, repeat orders and essential healthcare products." />
        <div className="commerce-layout">
          <div>
            <div className="search-panel">
              <div className="search-grid" style={{ gridTemplateColumns: "1fr auto" }}>
                <Field label="Search Medicines" placeholder="Search tablets, devices, vitamins..." />
                <button className="primary-btn"><FaMagnifyingGlass /> Search</button>
              </div>
              <div className="category-pills">
                {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
              </div>
            </div>
            <div className="medicine-grid">
              {medicines.map((medicine, index) => (
                <MotionCard className="medicine-card" key={medicine[0]} delay={index * .04}>
                  <img className="medicine-img" src={medicine[5]} alt={medicine[0]} />
                  <div className="medicine-body">
                    <h3>{medicine[0]}</h3>
                    <p>{medicine[1]} · {medicine[4]}</p>
                    <div className="price-row"><span className="price">Rs {medicine[2]}</span><span className="discount">{medicine[3]}</span></div>
                    <div className="qty"><button>-</button><strong>1</strong><button>+</button></div>
                    <div className="medicine-actions">
                      <button className="text-btn" onClick={() => addToCart(medicine)}>Add To Cart</button>
                      <button className="primary-btn" onClick={() => notify("✅ Order Placed Successfully")}>Buy Now</button>
                    </div>
                  </div>
                </MotionCard>
              ))}
            </div>
          </div>
          <aside className="cart-panel">
            <h3>Cart System</h3>
            {cart.length ? cart.map((item) => <div className="cart-item" key={item.name}><span>{item.name} x {item.qty}</span><strong>Rs {item.price * item.qty}</strong></div>) : <p>No medicines added yet.</p>}
            <h3>Total: Rs {cartTotal}</h3>
            <button className="primary-btn" onClick={() => notify("✅ Order Placed Successfully")}>Place Order</button>
            <div className="tracking-panel" style={{ marginTop: 16 }}>
              <h3>Order Tracking</h3>
              <p><FaCircleCheck /> Prescription verified</p>
              <p><FaCapsules /> Packed by S Pharmacy</p>
              <p><FaTruckMedical /> Out for delivery in 45 min</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function MedicalRecords() {
  const records = [
    ["Prescriptions", FaFileMedical, "Store prescriptions from online and in-person consultations in one secure place."],
    ["Lab Reports", FaMicroscope, "View diagnostic reports, upload previous test files and track report history."],
    ["Visit History", FaClipboardList, "Keep appointment notes, invoices, doctor advice and follow-up dates together."],
    ["Vaccination Records", FaSyringe, "Maintain child, adult, seasonal and travel immunization timelines."],
    ["Emergency Profile", FaShieldHeart, "Save blood group, allergies, chronic conditions and emergency contacts."],
    ["Health Timeline", FaHeartPulse, "Track important health events across consultations, medicines and checkups."],
  ];

  return (
    <section className="section soft" id="records">
      <div className="wrap">
        <SectionHead
          eyebrow="Medical records"
          title="Your health documents, organized and always available."
          text="A dedicated page for prescriptions, lab reports, vaccination records, visit history and emergency profile data."
        />
        <div className="records-grid">
          {records.map(([title, Icon, text], index) => (
            <MotionCard className="record-card" key={title} delay={index * .04}>
              <div className="round-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <button className="text-btn">Open</button>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function HealthPackages({ notify }) {
  return (
    <section className="section" id="packages">
      <div className="wrap">
        <SectionHead eyebrow="Health packages" title="Preventive packages for every stage of life." text="Book curated checkups with diagnostics, doctor consultations and digital reports." />
        <div className="package-grid">
          {packages.map(([title, text, price], index) => (
            <MotionCard className="package-card" key={title} delay={index * .03}>
              <h3>{title}</h3>
              <p>{text}</p>
              <strong>Rs {price}</strong>
              <button className="primary-btn" onClick={() => notify("✅ Appointment Booked Successfully")}>Book Package</button>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function OnlineConsultation({ notify }) {
  const options = [
    ["Video Consultation", FaVideo, "Face-to-face virtual consultation with specialist doctors."],
    ["Voice Consultation", FaPhone, "Fast doctor calls for follow-ups and minor concerns."],
    ["Chat Consultation", FaCommentMedical, "Secure medical chat with prescription support."],
  ];
  return (
    <section className="section soft" id="records">
      <div className="wrap">
        <SectionHead eyebrow="Virtual care" title="Consult specialists from wherever you are." text="Choose video, voice or chat consultation and keep prescriptions linked to your medical records." />
        <div className="consult-grid">
          {options.map(([title, Icon, text], index) => (
            <MotionCard className="consult-card" key={title} delay={index * .04}>
              <div className="round-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <button className="primary-btn" onClick={() => notify("✅ Consultation Confirmed")}>Book Consultation</button>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ active, setActive }) {
  const item = testimonials[active];
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Patient testimonials" title="Stories from patients who trusted S Hospital." text="Auto-sliding reviews with real care moments, specialist attribution and five-star experiences." />
        <div className="testimonial-stage">
          <AnimatePresence mode="wait">
            <motion.article className="testimonial-card" key={item[0]} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: .38 }}>
              <img className="patient-photo" src={item[3]} alt={item[0]} />
              <div>
                <div className="stars">{Array.from({ length: 5 }).map((_, index) => <FaStar key={index} />)}</div>
                <blockquote>{item[2]}</blockquote>
                <h3>{item[0]}</h3>
                <p>Consulted with {item[1]}</p>
              </div>
            </motion.article>
          </AnimatePresence>
          <div className="testimonial-controls">
            <button className="icon-btn" onClick={() => setActive((active + testimonials.length - 1) % testimonials.length)}><FaChevronLeft /></button>
            <button className="icon-btn" onClick={() => setActive((active + 1) % testimonials.length)}><FaChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Blogs() {
  return (
    <section className="section soft" id="blogs">
      <div className="wrap">
        <SectionHead eyebrow="Health blog" title="Expert articles for everyday healthcare decisions." text="Fortis-inspired blog cards with practical, specialist-reviewed healthcare updates." />
        <div className="blog-grid">
          {blogs.map(([title, category, date, image], index) => (
            <MotionCard className="blog-card" key={title} delay={index * .04}>
              <img src={image} alt={title} />
              <div className="blog-body">
                <div className="blog-meta"><span>{category}</span><span>{date}</span></div>
                <h3>{title}</h3>
                <p>Learn the signs, risks and simple steps that help you make better health choices.</p>
                <button className="text-btn">Read More</button>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="FAQ" title="Answers before your visit." text="Quick information about appointments, online consultation, pharmacy orders and emergency support." />
        <div className="faq-list">
          {[
            ["Can I book emergency care online?", "Emergency care is available 24/7. For critical symptoms, call the ambulance number immediately and the hospital team will coordinate arrival."],
            ["Do I need a prescription for medicines?", "Prescription medicines require a valid prescription. General wellness and OTC products can be ordered directly."],
            ["Are online consultations available every day?", "Yes, video, voice and chat consultations are available with doctors based on their slots."],
            ["Can I store medical records?", "The Medical Records area is designed for prescriptions, reports, invoices and appointment history."],
          ].map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ notify }) {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h3><span className="brand-s">S</span> Hospital</h3>
            <p>Premium multispeciality healthcare for appointments, consultations, pharmacy, wellness, health packages and digital medical records.</p>
            <div className="socials">
              <a href="#contact"><FaFacebookF /></a>
              <a href="#contact"><FaInstagram /></a>
              <a href="#contact"><FaTwitter /></a>
              <a href="#contact"><FaLinkedinIn /></a>
            </div>
          </div>
          <FooterLinks title="Hospital" items={["About Us", "Doctors", "Specialities", "Health Packages", "Blogs"]} />
          <FooterLinks title="Services" items={["Wellness", "Order Medicines", "Medical Records", "Online Consultation", "Lab Tests"]} />
          <FooterLinks title="Emergency" items={["Ambulance: 1088 222 999", "ER Desk: 040 4567 9000", "Support: 1800 456 789", "Email: care@shospital.com"]} />
          <div>
            <h4>Newsletter Subscription</h4>
            <div className="newsletter">
              <input placeholder="Email address" />
              <button className="primary-btn" onClick={() => notify("✅ Newsletter subscription confirmed")}>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 S Hospital. All rights reserved.</span>
          <span>Privacy Policy · Terms · Patient Rights</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, items }) {
  return (
    <div>
      <h4>{title}</h4>
      <div className="footer-links">
        {items.map((item) => <a key={item} href="#home">{item}</a>)}
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </div>
  );
}

function MotionCard({ children, className, delay = 0 }) {
  return (
    <motion.article
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: .18 }}
      transition={{ delay }}
      whileHover={{ y: -8, boxShadow: "0 24px 52px rgba(17, 39, 73, .16)" }}
    >
      {children}
    </motion.article>
  );
}

function Field({ label, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input placeholder={placeholder} />
    </label>
  );
}

function SelectField({ label, options, value, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange?.(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <>
          <style>{styles}</style>
          <main className="wrap" style={{ padding: 32 }}>
            <section className="faq-item">
              <h2>Something stopped the page from loading</h2>
              <p>{this.state.error.message}</p>
              <button className="primary-btn" onClick={() => window.location.reload()}>Reload</button>
            </section>
          </main>
        </>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
