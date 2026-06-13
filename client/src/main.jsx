import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  FaCalendarCheck,
  FaFacebookF,
  FaFlask,
  FaInstagram,
  FaLinkedinIn,
  FaNotesMedical,
  FaPills,
  FaRobot,
  FaShieldHalved,
  FaStar,
  FaStethoscope,
  FaTruckMedical,
  FaUserDoctor,
  FaVideo,
  FaWeightScale,
} from "react-icons/fa6";
import { AnimatePresence, motion } from "framer-motion";

const API_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

function loadSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return null;
  }
}

const styles = `
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background:
    linear-gradient(180deg, rgba(239, 249, 255, .94), rgba(248, 252, 255, .9) 42%, rgba(242, 247, 251, .96)),
    url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2200&q=85") center top / cover fixed;
  color: #172033;
}
button, input, select, textarea { font: inherit; }
button {
  border: 0;
  cursor: pointer;
  border-radius: 12px;
  padding: 11px 16px;
  background: linear-gradient(135deg, #1688d8, #08b8d8);
  color: white;
  font-weight: 700;
  box-shadow: 0 10px 22px rgba(20, 136, 216, .18);
  transition: transform .18s ease, box-shadow .18s ease, background .18s ease, border-color .18s ease, color .18s ease;
}
button:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 16px 30px rgba(20, 136, 216, .22); }
button.secondary { background: #eef7fb; color: #172033; }
button.danger { background: #c72828; }
button.success { background: #157347; }
button:disabled { opacity: .55; cursor: not-allowed; }
input, select, textarea {
  width: 100%;
  border: 1px solid #d7e8f2;
  border-radius: 12px;
  padding: 11px 13px;
  background: white;
  color: #172033;
}
textarea { min-height: 96px; resize: vertical; }
.app-shell {
  min-height: 100vh;
  background:
    linear-gradient(180deg, rgba(238, 249, 255, .9) 0%, rgba(255,255,255,.78) 38%, rgba(244,247,251,.92) 100%),
    radial-gradient(circle at 12% 18%, rgba(14, 165, 233, .16), transparent 26%),
    radial-gradient(circle at 86% 24%, rgba(124, 107, 234, .12), transparent 26%);
  position: relative;
}
.app-shell::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(255,255,255,.76), rgba(235,247,253,.82)),
    url("https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=2200&q=85") center / cover;
  opacity: .42;
}
.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(250, 253, 255, .92);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(198, 225, 238, .74);
  box-shadow: 0 12px 34px rgba(32, 92, 130, .07);
}
.topbar-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.brand { display: flex; align-items: center; gap: 12px; font-weight: 900; color: #102a43; }
.mark {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(145deg, #ffffff, #e8f8ff);
  color: #06aee8;
  font-size: 27px;
  font-weight: 950;
  border: 1px solid rgba(89, 197, 239, .42);
  box-shadow: 0 14px 30px rgba(6, 174, 232, .17), inset 0 -8px 18px rgba(6, 174, 232, .08);
  line-height: 1;
}
.brand-name { font-size: 17px; letter-spacing: 0; }
.nav { display: flex; flex-wrap: wrap; gap: 8px; }
.nav button {
  background: transparent;
  color: #4d5a70;
  border: 1px solid transparent;
  padding: 9px 12px;
  border-radius: 999px;
  box-shadow: none;
}
.nav button:hover:not(:disabled) { background: #eef9ff; color: #087eb8; transform: translateY(-1px); box-shadow: none; }
.nav button.active { color: #087eb8; border-color: #aee5f7; background: #eaf9ff; box-shadow: inset 0 0 0 1px rgba(6, 174, 232, .05); }
.nav select {
  width: auto;
  min-width: 128px;
  padding: 9px 12px;
  border-radius: 999px;
  background: #ffffff;
}
.welcome-strip {
  overflow: hidden;
  border-top: 1px solid rgba(226, 242, 249, .82);
  background: linear-gradient(90deg, rgba(236, 249, 255, .96), rgba(255,255,255,.92), rgba(231, 247, 255, .96));
}
.welcome-track {
  display: flex;
  width: max-content;
  gap: 56px;
  padding: 8px 0;
  color: #086d9f;
  font-weight: 800;
  letter-spacing: 0;
  animation: welcomeMarquee 24s linear infinite;
}
.welcome-track span {
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.welcome-track span::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #55c7ec;
  box-shadow: 0 0 0 5px rgba(85, 199, 236, .16);
}
@keyframes welcomeMarquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.top-toast {
  position: fixed;
  top: 14px;
  left: 50%;
  z-index: 50;
  transform: translateX(-50%);
  min-width: min(440px, calc(100vw - 32px));
  padding: 14px 18px;
  border-radius: 16px;
  background: rgba(255, 255, 255, .96);
  color: #087044;
  border: 1px solid rgba(98, 217, 170, .45);
  box-shadow: 0 22px 60px rgba(15, 80, 90, .18);
  font-weight: 900;
  text-align: center;
  animation: toastSlide 3.4s ease both;
}
@keyframes toastSlide {
  0% { opacity: 0; transform: translate(-50%, -28px); }
  12%, 78% { opacity: 1; transform: translate(-50%, 0); }
  100% { opacity: 0; transform: translate(-50%, -16px); }
}
.container { max-width: 1180px; margin: 0 auto; padding: 24px 18px 44px; }
.visual-band {
  min-height: 170px;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 18px;
  color: white;
  background:
    linear-gradient(90deg, rgba(8,31,57,.84), rgba(8,31,57,.24)),
    url("https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=80") center/cover;
  display: flex;
  align-items: flex-end;
}
.visual-band h2 { font-size: 34px; max-width: 640px; margin: 0; }
.hero {
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  gap: 20px;
  align-items: stretch;
  margin-bottom: 18px;
}
.hero-panel {
  min-height: 520px;
  border-radius: 8px;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(8,31,57,.22), rgba(8,31,57,.92)),
    url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80") center/cover;
  color: white;
  padding: 34px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.hero-panel h1 { margin: 0 0 10px; font-size: 42px; line-height: 1.04; letter-spacing: 0; }
.hero-panel p { margin: 0; max-width: 640px; color: #e8eef8; font-size: 17px; }
.hero-badges { display: flex; gap: 10px; flex-wrap: wrap; }
.hero-badges span { background: rgba(255,255,255,.18); border: 1px solid rgba(255,255,255,.26); border-radius: 999px; padding: 8px 11px; font-weight: 800; font-size: 13px; }
.feature-tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 18px;
}
.feature-tile {
  background: rgba(255,255,255,.14);
  border: 1px solid rgba(255,255,255,.22);
  border-radius: 8px;
  padding: 12px;
  backdrop-filter: blur(10px);
}
.feature-tile img { width: 100%; height: 82px; object-fit: cover; border-radius: 8px; margin-bottom: 8px; }
.feature-tile strong { display: block; color: white; }
.card .feature-tile {
  background: #F8FAFC;
  border-color: #E2E8F0;
}
.card .feature-tile strong { color: #1E293B; }
.card .feature-tile span { color: #64748B; }
.auth-panel { background: white; border: 1px solid #e3e8f1; border-radius: 8px; padding: 22px; }
.auth-image {
  height: 130px;
  border-radius: 8px;
  background:
    linear-gradient(90deg, rgba(23,105,224,.18), rgba(21,115,71,.14)),
    url("https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80") center/cover;
  margin-bottom: 16px;
}
.grid { display: grid; gap: 16px; }
.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.four { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.five { grid-template-columns: repeat(5, minmax(0, 1fr)); }
.card {
  background: rgba(255, 255, 255, .92);
  border: 1px solid rgba(212, 232, 242, .92);
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 18px 44px rgba(31, 78, 103, .07);
}
.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 12px;
}
h2, h3 { margin: 0 0 10px; letter-spacing: 0; }
p { color: #657187; line-height: 1.55; }
.muted { color: #657187; font-size: 14px; }
.field { display: grid; gap: 6px; }
.field label { font-weight: 700; font-size: 13px; color: #334158; }
.row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 999px;
  padding: 5px 9px;
  background: #eef5ff;
  color: #1769e0;
  font-weight: 800;
  font-size: 12px;
}
.badge.warn { background: #fff1e5; color: #a44b00; }
.badge.good { background: #eaf7ef; color: #157347; }
.badge.danger { background: #ffe9e9; color: #c72828; }
.tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
.tabs button { background: #e8edf5; color: #172033; }
.tabs button.active { background: #1769e0; color: white; }
.doctor-card { display: grid; gap: 12px; }
.doctor-card header { display: flex; justify-content: space-between; gap: 10px; }
.doctor-photo {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 8px;
  background: #e8edf5;
}
.stat { background: #f4f7fb; padding: 14px; border-radius: 8px; }
.stat strong { display: block; font-size: 24px; color: #172033; }
.chat-box { display: grid; gap: 12px; }
.chat-result { border-left: 4px solid #1769e0; background: #f4f8ff; padding: 14px; border-radius: 8px; }
.emergency { border-left-color: #c72828; background: #fff0f0; }
.care-panel { border-left: 4px solid #157347; background: #eefaf3; padding: 14px; border-radius: 8px; }
.quick-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.quick-grid button { background: #f1f5fb; color: #172033; text-align: left; font-weight: 700; }
.specialty-strip { display: flex; gap: 8px; flex-wrap: wrap; }
.specialty-strip button { background: #eef5ff; color: #1769e0; padding: 7px 10px; font-size: 13px; }
.empty-state {
  border: 1px dashed #b8c6da;
  border-radius: 8px;
  padding: 16px;
  background: #fbfcff;
}
.doctor-meta { display: grid; gap: 6px; }
.quick-order {
  background:
    linear-gradient(90deg, rgba(255,255,255,.96), rgba(255,255,255,.8)),
    url("https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1400&q=80") center/cover;
  border: 1px solid #e3e8f1;
  border-radius: 8px;
  padding: 18px;
}
.medicine-chip {
  display: grid;
  grid-template-columns: 54px 1fr auto;
  gap: 10px;
  align-items: center;
  background: white;
  border: 1px solid #e3e8f1;
  border-radius: 8px;
  padding: 10px;
}
.medicine-chip img { width: 54px; height: 54px; object-fit: cover; border-radius: 8px; }
.consult-panel { border: 1px solid #d7e4f6; background: #f8fbff; border-radius: 8px; padding: 14px; }
.chat-log { max-height: 180px; overflow: auto; display: grid; gap: 8px; padding: 8px; background: white; border-radius: 8px; }
.chat-msg { padding: 8px 10px; border-radius: 8px; background: #eef5ff; }
.chat-msg.doctor { background: #eaf7ef; }
.prescription {
  background: #fffdf7;
  border: 1px solid #f0dfaa;
  border-radius: 8px;
  padding: 12px;
}
.list { display: grid; gap: 10px; }
.list-item { border: 1px solid rgba(212, 232, 242, .9); border-radius: 14px; padding: 12px; background: rgba(255,255,255,.96); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
.list-item:hover { transform: translateY(-2px); border-color: rgba(85, 199, 236, .55); box-shadow: 0 12px 28px rgba(31, 78, 103, .08); }
.status { min-height: 24px; color: #c72828; font-weight: 700; }
.footer-note { margin-top: 18px; color: #657187; font-size: 13px; }
.premium-home {
  display: grid;
  gap: 42px;
  color: #1E293B;
}
.premium-hero {
  position: relative;
  overflow: hidden;
  min-height: 620px;
  border-radius: 24px;
  padding: 46px;
  display: grid;
  grid-template-columns: 1.08fr .92fr;
  align-items: center;
  gap: 28px;
  background:
    radial-gradient(circle at 12% 18%, rgba(6,182,212,.24), transparent 28%),
    radial-gradient(circle at 86% 20%, rgba(16,185,129,.20), transparent 26%),
    linear-gradient(135deg, rgba(37,99,235,.96), rgba(6,182,212,.82));
  box-shadow: 0 28px 80px rgba(37,99,235,.22);
}
.premium-hero::before,
.premium-hero::after {
  content: "";
  position: absolute;
  border-radius: 999px;
  background: rgba(255,255,255,.18);
  animation: floatShape 8s ease-in-out infinite;
}
.premium-hero::before { width: 180px; height: 180px; right: 8%; top: 8%; }
.premium-hero::after { width: 110px; height: 110px; left: 44%; bottom: 10%; animation-delay: -3s; }
@keyframes floatShape {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-18px) scale(1.04); }
}
.hero-copy { position: relative; z-index: 1; color: white; }
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 13px;
  border-radius: 999px;
  background: rgba(255,255,255,.16);
  border: 1px solid rgba(255,255,255,.28);
  color: white;
  font-weight: 900;
  margin-bottom: 18px;
}
.premium-hero h1 {
  margin: 0 0 16px;
  font-size: clamp(42px, 6vw, 78px);
  line-height: .96;
  letter-spacing: 0;
}
.premium-hero p { color: rgba(255,255,255,.88); max-width: 650px; font-size: 18px; }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin: 26px 0; }
.gradient-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 48px;
  border-radius: 14px;
  padding: 13px 18px;
  background: linear-gradient(135deg, #10B981, #06B6D4);
  color: white;
  box-shadow: 0 16px 34px rgba(16,185,129,.28);
  transition: transform .22s ease, box-shadow .22s ease;
}
.gradient-btn:hover { transform: translateY(-3px); box-shadow: 0 20px 44px rgba(16,185,129,.34); }
.glass-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 48px;
  border-radius: 14px;
  padding: 13px 18px;
  background: rgba(255,255,255,.18);
  border: 1px solid rgba(255,255,255,.32);
  color: white;
  backdrop-filter: blur(14px);
}
.hero-proof { display: flex; gap: 10px; flex-wrap: wrap; }
.hero-proof span {
  padding: 8px 11px;
  border-radius: 999px;
  background: rgba(255,255,255,.14);
  border: 1px solid rgba(255,255,255,.22);
  font-weight: 800;
  color: white;
}
.hero-visual { position: relative; z-index: 1; }
.hero-visual img {
  width: 100%;
  min-height: 420px;
  object-fit: cover;
  border-radius: 24px;
  box-shadow: 0 24px 70px rgba(15,23,42,.28);
  border: 1px solid rgba(255,255,255,.42);
}
.floating-card {
  position: absolute;
  left: -18px;
  bottom: 24px;
  width: min(280px, 82%);
  padding: 16px;
  border-radius: 18px;
  background: rgba(255,255,255,.82);
  backdrop-filter: blur(18px);
  box-shadow: 0 18px 50px rgba(15,23,42,.18);
}
.floating-card strong { color: #1E293B; }
.home-section { display: grid; gap: 18px; }
.section-heading { display: flex; justify-content: space-between; gap: 18px; align-items: end; }
.section-heading h2 { font-size: clamp(28px, 4vw, 42px); color: #1E293B; margin: 0; }
.section-heading p { max-width: 560px; margin: 0; }
.premium-card {
  background: rgba(255,255,255,.86);
  border: 1px solid rgba(226,232,240,.88);
  border-radius: 20px;
  padding: 22px;
  box-shadow: 0 18px 48px rgba(15,23,42,.08);
  transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
}
.premium-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 64px rgba(37,99,235,.14);
  border-color: rgba(6,182,212,.42);
}
.icon-bubble {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  color: white;
  background: linear-gradient(135deg, #2563EB, #06B6D4);
  box-shadow: 0 12px 26px rgba(37,99,235,.22);
  margin-bottom: 14px;
}
.stats-grid, .services-grid, .benefit-grid, .doctor-grid, .testimonial-grid, .footer-grid {
  display: grid;
  gap: 18px;
}
.stats-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.services-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.benefit-grid, .doctor-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.testimonial-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.stat-card strong { display: block; font-size: 34px; color: #2563EB; }
.featured-doctor img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 18px;
  margin-bottom: 14px;
}
.stars { color: #F59E0B; display: flex; gap: 2px; margin: 8px 0; }
.home-footer {
  border-radius: 24px 24px 0 0;
  padding: 34px;
  background: #0F172A;
  color: white;
}
.home-footer p, .home-footer .muted { color: #CBD5E1; }
.footer-grid { grid-template-columns: 1.4fr 1fr 1fr 1fr; }
.socials { display: flex; gap: 10px; }
.socials span {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: rgba(255,255,255,.10);
}
.quick-service-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 14px;
}
.quick-service-card {
  min-height: 178px;
  display: grid;
  align-content: start;
  gap: 10px;
  text-align: left;
  padding: 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, .76);
  color: #1E293B;
  border: 1px solid rgba(210, 232, 245, .85);
  box-shadow: 0 18px 46px rgba(15, 80, 110, .08);
  backdrop-filter: blur(16px);
}
.quick-service-card:hover {
  background: #ffffff;
  border-color: rgba(132, 209, 238, .78);
}
.quick-service-card .icon-bubble { margin-bottom: 2px; }
.quick-service-card small { color: #64748B; line-height: 1.45; }
.hospital-search {
  display: grid;
  gap: 18px;
  padding: 24px;
  margin-top: -70px;
  position: relative;
  z-index: 3;
  border-radius: 24px;
  background: rgba(255,255,255,.92);
  border: 1px solid rgba(205, 229, 242, .92);
  box-shadow: 0 24px 60px rgba(15, 80, 110, .14);
  backdrop-filter: blur(18px);
}
.hospital-search h2 { margin: 0 0 4px; }
.search-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;
  gap: 12px;
}
.speciality-card-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.speciality-card {
  min-height: 210px;
  padding: 22px;
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(255,255,255,.94), rgba(244, 250, 255, .9));
  border: 1px solid rgba(210, 232, 245, .95);
  box-shadow: 0 18px 46px rgba(15, 80, 110, .08);
  transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
}
.speciality-card:hover {
  transform: translateY(-5px);
  border-color: rgba(155, 140, 235, .5);
  box-shadow: 0 24px 62px rgba(90, 80, 170, .12);
}
.speciality-showcase {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.speciality-showcase span {
  padding: 12px 16px;
  border-radius: 999px;
  background: rgba(255,255,255,.82);
  border: 1px solid rgba(190, 222, 240, .92);
  color: #086d9f;
  font-weight: 900;
  box-shadow: 0 12px 28px rgba(15, 80, 110, .06);
}
.article-card { min-height: 190px; }
.faq-list { display: grid; gap: 12px; }
.faq-item { display: grid; gap: 4px; }
.wellness-hero {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: center;
  overflow: hidden;
  min-height: 300px;
  padding: 34px;
  border-radius: 26px;
  color: white;
  background:
    linear-gradient(120deg, rgba(14, 116, 144, .94), rgba(125, 92, 222, .72)),
    url("https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1400&q=85") center/cover;
  box-shadow: 0 28px 70px rgba(14, 116, 144, .2);
}
.wellness-hero h1 { margin: 12px 0; font-size: clamp(34px, 5vw, 58px); line-height: 1; }
.wellness-hero p { color: rgba(255,255,255,.9); max-width: 680px; font-size: 17px; }
.wellness-metric {
  min-width: 190px;
  padding: 22px;
  border-radius: 22px;
  background: rgba(255,255,255,.18);
  border: 1px solid rgba(255,255,255,.3);
  backdrop-filter: blur(16px);
}
.wellness-metric strong { display: block; font-size: 44px; color: white; }
.wellness-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.wellness-card {
  padding: 22px;
  border-radius: 22px;
  background: rgba(255,255,255,.86);
  border: 1px solid rgba(210, 232, 245, .9);
  box-shadow: 0 18px 46px rgba(15, 80, 110, .08);
  transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
}
.wellness-card:hover { transform: translateY(-5px); border-color: rgba(132, 209, 238, .78); box-shadow: 0 24px 62px rgba(15, 80, 110, .12); }
.pharmacy-shell {
  padding: 24px;
  border-radius: 24px;
  background: rgba(255,255,255,.78);
  border: 1px solid rgba(210, 232, 245, .9);
  box-shadow: 0 20px 54px rgba(15, 80, 110, .08);
  backdrop-filter: blur(18px);
}
.pharmacy-toolbar {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) 180px auto;
  gap: 12px;
  margin-bottom: 16px;
}
.medicine-card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.medicine-card {
  display: grid;
  gap: 12px;
  padding: 16px;
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid rgba(210, 232, 245, .95);
  box-shadow: 0 16px 38px rgba(15, 80, 110, .07);
  transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
}
.medicine-card:hover { transform: translateY(-5px); border-color: rgba(132, 209, 238, .78); box-shadow: 0 22px 58px rgba(15, 80, 110, .12); }
.medicine-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 18px;
  background: #EEF8FC;
}
.cart-row {
  display: grid;
  grid-template-columns: 1fr auto 100px;
  align-items: center;
  gap: 12px;
}
.app-shell {
  background:
    linear-gradient(180deg, rgba(238,249,255,.9) 0%, rgba(255,255,255,.78) 44%, rgba(244,247,251,.92) 100%),
    radial-gradient(circle at 10% 14%, rgba(14,165,233,.16), transparent 28%),
    radial-gradient(circle at 88% 22%, rgba(124,107,234,.12), transparent 28%);
}
.topbar {
  background: rgba(250,253,255,.92);
  border-bottom: 1px solid rgba(198,225,238,.74);
  box-shadow: 0 12px 34px rgba(32,92,130,.07);
}
.topbar-inner {
  max-width: none;
  width: 100%;
  padding-left: clamp(18px, 3vw, 42px);
  padding-right: clamp(18px, 3vw, 42px);
}
.container {
  max-width: none;
  width: 100%;
  padding-left: clamp(18px, 3vw, 42px);
  padding-right: clamp(18px, 3vw, 42px);
}
.brand {
  min-width: 230px;
  flex: 0 0 auto;
  white-space: nowrap;
}
.brand-name {
  font-size: 24px;
  font-weight: 950;
  color: #0F2F4A;
}
.brand .muted { white-space: nowrap; }
button {
  background: linear-gradient(135deg, #2563EB, #06B6D4);
}
.mark {
  background: linear-gradient(145deg, #ffffff, #e8f8ff);
  color: #06aee8;
}
button.secondary {
  background: #FFFFFF;
  color: #1E293B;
  border: 1px solid #E2E8F0;
}
.card, .auth-panel, .quick-order, .list-item, .stat {
  border-radius: 18px;
  border-color: rgba(226,232,240,.88);
  box-shadow: 0 18px 48px rgba(15,23,42,.07);
}
input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: #06B6D4;
  box-shadow: 0 0 0 4px rgba(6,182,212,.14);
}
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
}
.nav-cta {
  color: white !important;
  border: 0 !important;
  background: linear-gradient(135deg, #7C6BEA, #06B6D4) !important;
  box-shadow: 0 12px 26px rgba(124, 107, 234, .22) !important;
}
.info-bar {
  display: grid;
  grid-template-columns: 1fr minmax(220px, 420px) 1fr;
  align-items: center;
  gap: 18px;
  min-height: 38px;
  padding: 7px 18px;
  color: #EAFBFF;
  background: linear-gradient(90deg, #075985, #0EA5E9, #7C6BEA);
  font-size: 13px;
  font-weight: 800;
}
.info-group { display: flex; gap: 18px; flex-wrap: wrap; }
.info-group.right { justify-content: flex-end; }
.info-marquee { overflow: hidden; white-space: nowrap; text-align: center; }
.info-marquee span { display: inline-block; min-width: 100%; animation: centerMarquee 12s linear infinite; }
@keyframes centerMarquee {
  from { transform: translateX(100%); }
  to { transform: translateX(-100%); }
}
.icon-action {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  padding: 0;
  border-radius: 999px;
  background: #F0F9FF !important;
  color: #087eb8 !important;
  border: 1px solid #D7EEF8 !important;
  box-shadow: none !important;
}
.quick-service-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.search-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) auto; }
.search-results {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
.search-result {
  display: grid;
  gap: 8px;
  text-align: left;
  color: #172033;
  background: rgba(255,255,255,.92) !important;
  border: 1px solid rgba(198,225,238,.9) !important;
  box-shadow: 0 14px 34px rgba(15,80,110,.08) !important;
}
.search-result small {
  color: #657187;
  line-height: 1.45;
}
.urgent-section {
  display: grid;
  gap: 16px;
  padding: 24px;
  border-radius: 28px;
  background:
    linear-gradient(135deg, rgba(255,255,255,.94), rgba(239, 249, 255, .9)),
    url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=80") center/cover;
  border: 1px solid rgba(210, 232, 245, .95);
  box-shadow: 0 24px 70px rgba(15, 80, 110, .12);
}
.urgent-hero {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: center;
}
.urgent-hero h2 {
  margin: 8px 0;
  font-size: clamp(30px, 4vw, 50px);
  color: #102A43;
}
.urgent-hero p { max-width: 780px; margin: 0; }
.urgent-call {
  min-width: 180px;
  background: linear-gradient(135deg, #DC2626, #F97316) !important;
  box-shadow: 0 18px 42px rgba(220, 38, 38, .2) !important;
}
.urgent-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.urgent-card {
  min-height: 190px;
  display: grid;
  align-content: start;
  gap: 10px;
  text-align: left;
  color: #172033;
  background: rgba(255,255,255,.9) !important;
  border: 1px solid rgba(210, 232, 245, .96) !important;
  box-shadow: 0 16px 42px rgba(15,80,110,.09) !important;
}
.urgent-card small { color: #657187; line-height: 1.45; }
.urgent-card em {
  align-self: end;
  color: #C2410C;
  font-style: normal;
  font-weight: 900;
}
.warning-strip {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
  padding: 14px;
  border-radius: 18px;
  background: #FFF7ED;
  border: 1px solid #FED7AA;
  color: #9A3412;
}
.warning-strip span {
  padding: 6px 10px;
  border-radius: 999px;
  background: white;
  border: 1px solid #FED7AA;
  font-weight: 800;
}
.speciality-card img {
  width: 100%;
  height: 124px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 14px;
}
.doctor-filter-bar {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}
.package-grid, .blog-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.package-card { min-height: 210px; }
.blog-card img {
  width: 100%;
  height: 170px;
  object-fit: cover;
  border-radius: 18px;
  margin-bottom: 14px;
}
.testimonial-carousel {
  display: flex;
  gap: 18px;
  overflow: hidden;
}
.testimonial-card {
  min-width: 340px;
  animation: testimonialSlide 24s linear infinite;
}
.testimonial-card img {
  width: 58px;
  height: 58px;
  border-radius: 999px;
  object-fit: cover;
}
@keyframes testimonialSlide {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% - 18px)); }
}
.premium-hero {
  min-height: 660px;
  grid-template-columns: minmax(0, 760px) minmax(240px, 360px);
  align-items: end;
  padding: 58px;
  background:
    linear-gradient(90deg, rgba(4, 19, 35, .86), rgba(4, 19, 35, .54), rgba(4, 19, 35, .18)),
    url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85") center/cover;
  box-shadow: 0 30px 80px rgba(12, 45, 72, .18);
}
.premium-hero::before,
.premium-hero::after { display: none; }
.premium-hero h1 {
  font-size: clamp(42px, 6vw, 76px);
  line-height: 1.02;
  max-width: 820px;
}
.premium-hero p { max-width: 720px; font-size: 19px; }
.hero-care-card {
  position: relative;
  z-index: 1;
  align-self: end;
  padding: 22px;
  border-radius: 24px;
  background: rgba(255,255,255,.16);
  border: 1px solid rgba(255,255,255,.3);
  color: white;
  backdrop-filter: blur(18px);
  box-shadow: 0 20px 60px rgba(0,0,0,.18);
}
.hero-care-card strong { display: block; font-size: 24px; margin-bottom: 8px; }
.hero-care-card p { color: rgba(255,255,255,.88); margin: 0 0 14px; }
.hero-media-stack {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 16px;
}
.hero-media-stack img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,.32);
}
.wellness-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 18px;
  margin-bottom: 14px;
}
.pharmacy-hero {
  min-height: 340px;
  display: grid;
  align-items: end;
  padding: 34px;
  border-radius: 28px;
  color: white;
  background:
    linear-gradient(90deg, rgba(5, 35, 56, .88), rgba(5, 35, 56, .45)),
    url("https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1600&q=85") center/cover;
  box-shadow: 0 28px 70px rgba(14, 116, 144, .18);
}
.pharmacy-hero h1 {
  margin: 12px 0;
  font-size: clamp(36px, 5vw, 62px);
  line-height: 1;
}
.pharmacy-hero p {
  max-width: 760px;
  color: rgba(255,255,255,.9);
  font-size: 18px;
}
.featured-doctor .gradient-btn,
.medicine-card button:last-child {
  width: 100%;
}
.newsletter { display: grid; grid-template-columns: 1fr auto; gap: 8px; margin: 12px 0; }
.footer-grid { grid-template-columns: 1.3fr 1fr 1fr 1fr 1.25fr; }
@media (max-width: 860px) {
  .hero, .premium-hero, .two, .three, .four, .five, .quick-grid, .feature-tiles, .stats-grid, .services-grid, .benefit-grid, .doctor-grid, .testimonial-grid, .footer-grid, .quick-service-grid, .wellness-grid, .medicine-card-grid, .pharmacy-toolbar, .wellness-hero, .cart-row, .search-grid, .search-results, .speciality-card-grid, .doctor-filter-bar, .package-grid, .blog-grid, .info-bar, .newsletter, .urgent-grid { grid-template-columns: 1fr; }
  .hero-panel { min-height: 260px; padding: 24px; }
  .hero-panel h1 { font-size: 34px; }
  .topbar-inner { align-items: flex-start; flex-direction: column; }
  .brand { width: 100%; }
  .nav { width: 100%; }
  .nav select { min-width: 150px; }
  .info-group, .info-group.right { justify-content: center; text-align: center; }
  .urgent-hero { align-items: flex-start; flex-direction: column; }
  .welcome-track { gap: 34px; animation-duration: 18s; font-size: 14px; }
  .premium-hero { padding: 28px; min-height: 560px; align-items: end; }
  .hospital-search { margin-top: -34px; }
  .hero-visual img { min-height: 280px; }
  .section-heading { align-items: start; flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
}
`;

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(loadSavedUser());
  const [view, setView] = useState("assistant");
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const [status, setStatus] = useState("");
  const [toast, setToast] = useState("");
  const auth = useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);
  const copy = COPY[language] || COPY.en;
  const navItems = [
    ["Home", "assistant"],
    ["Doctors", "doctors"],
    ["Specialities", "doctors"],
    ["Wellness", "wellness"],
    ["Order Medicines", "medicines"],
    ["Health Packages", "health"],
    ["Medical Records", "health"],
    ["Blogs", "health"],
    ["Contact", "dashboard"],
  ];

  function saveSession(data) {
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
  }

  function logout() {
    setToken("");
    setUser(null);
    localStorage.clear();
    setView("assistant");
  }

  function changeLanguage(value) {
    setLanguage(value);
    localStorage.setItem("language", value);
  }

  function notify(message) {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 4000);
  }

  async function api(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? auth : {}),
        ...(options.headers || {}),
      },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "Request failed");
    return data;
  }

  return (
    <div className="app-shell">
      <style>{styles}</style>
      <AnimatePresence>
        {toast ? (
          <motion.div className="top-toast" initial={{ opacity: 0, y: -34, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: -24, x: "-50%" }} transition={{ duration: .35 }}>
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
      <header className="topbar">
        <div className="info-bar">
          <div className="info-group"><span>24/7 Emergency Service</span><span>Ambulance: 102</span></div>
          <div className="info-marquee"><span>Compassionate care, advanced healing, always close to you.</span></div>
          <div className="info-group right"><span>Customer Support: 1800-100-CARE</span></div>
        </div>
        <div className="topbar-inner">
          <div className="brand">
            <div className="mark" aria-label="S Hospital logo">S</div>
            <div>
              <div className="brand-name">S Hospital</div>
              <div className="muted">{user ? `${user.name} - ${user.role}` : "MERN healthcare appointments"}</div>
            </div>
          </div>
          <nav className="nav">
            {navItems.map(([label, item]) => (
              <button key={label} className={view === item ? "active" : ""} onClick={() => setView(item)}>
                {label}
              </button>
            ))}
            <button className="nav-cta" onClick={() => setView(user ? "doctors" : "assistant")}>Book Appointment</button>
            <select value={language} onChange={(event) => changeLanguage(event.target.value)} aria-label="Language">
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="te">Telugu</option>
            </select>
            {user ? <button className="secondary" onClick={logout}>Log out</button> : null}
          </nav>
        </div>
        <div className="welcome-strip" aria-label="Welcome message">
          <div className="welcome-track">
            <span>Compassionate care, advanced healing, always close to you.</span>
            <span>Compassionate care, advanced healing, always close to you.</span>
            <span>Compassionate care, advanced healing, always close to you.</span>
            <span>Compassionate care, advanced healing, always close to you.</span>
          </div>
        </div>
      </header>

      <main className="container">
        {!user ? <Homepage saveSession={saveSession} setStatus={setStatus} notify={notify} /> : null}

        <div className="status">{status}</div>

        {user && view === "assistant" ? <Assistant api={api} /> : null}
        {user && view !== "assistant" ? (
          <section className="visual-band">
            <h2>{view === "doctors" ? "Choose a specialist and book a slot." : view === "appointments" ? "Manage appointments, consultations, and prescriptions." : view === "health" ? "Track records, reminders, metrics, and preventive care." : view === "wellness" ? "Build healthier routines with wellness, lab tests, and preventive care." : view === "medicines" ? "Order medicines with pharmacy-grade search, stock checks, and cart controls." : "Your healthcare workspace."}</h2>
          </section>
        ) : null}
        {user && view === "doctors" ? <Doctors api={api} user={user} notify={notify} /> : null}
        {user && view === "appointments" ? <Appointments api={api} user={user} /> : null}
        {user && view === "dashboard" ? <Dashboard api={api} user={user} /> : null}
        {user && view === "health" ? <HealthCenter api={api} user={user} copy={copy} /> : null}
        {user && view === "wellness" ? <WellnessCenter api={api} user={user} notify={notify} mode="wellness" /> : null}
        {user && view === "medicines" ? <WellnessCenter api={api} user={user} notify={notify} mode="medicines" /> : null}
      </main>
    </div>
  );
}

function Homepage({ saveSession, setStatus, notify }) {
  const [homeSearch, setHomeSearch] = useState({ doctor: "", speciality: "", hospital: "", medicine: "", symptoms: "", location: "" });
  const [homeResults, setHomeResults] = useState([]);
  const stats = [
    ["120+", "Total Doctors"],
    ["25K+", "Happy Patients"],
    ["42K+", "Appointments Completed"],
    ["18+", "Available Hospitals"],
  ];
  const services = [
    [FaCalendarCheck, "Book Appointment", "Reserve online and in-person consultations with verified doctors."],
    [FaUserDoctor, "Find Doctor", "Explore trusted specialists with experience, ratings, and availability."],
    [FaStethoscope, "Specialities", "Find care across cardiology, pediatrics, dermatology, orthopedics, and more."],
    [FaPills, "Order Medicines", "Shop essential medicines with stock checks and order history."],
    [FaWeightScale, "Wellness Programs", "Track fitness, nutrition, reminders, and preventive health routines."],
    [FaFlask, "Lab Tests", "Book diagnostics and keep reports in one place."],
    [FaShieldHalved, "Health Checkups", "Choose preventive screening packages for every age group."],
    [FaTruckMedical, "Vaccinations", "Plan child, adult, travel, and seasonal vaccine visits."],
    [FaNotesMedical, "Medical Records", "Keep prescriptions, reports, and health profiles organized."],
    [FaTruckMedical, "Emergency Care", "Access emergency numbers and nearest hospital guidance quickly."],
    [FaVideo, "Online Consultation", "Talk to doctors through video, voice, and chat visits."],
    [FaRobot, "Second Opinion", "Get guided support for the right specialist and next step."],
  ];
  const specialities = [
    ["Cardiology", "Heart care and preventive cardiac consultations."],
    ["Neurology", "Brain, nerve, and spine specialist support."],
    ["Orthopedics", "Bone, joint, and mobility care."],
    ["Dermatology", "Skin, hair, and allergy consultations."],
    ["Pediatrics", "Child and newborn healthcare."],
    ["Oncology", "Cancer screening and specialist guidance."],
    ["Gastroenterology", "Digestive and liver care with specialist review."],
    ["ENT", "Ear, nose, throat, and sinus care."],
    ["Pulmonology", "Lung, asthma, and respiratory health care."],
    ["Gynecology", "Women’s health and maternity support."],
  ];
  const specialityPhotos = [
    "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1579154341098-e4e158cc7f55?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=600&q=80",
  ];
  const whyChoose = [
    [FaShieldHalved, "Trusted care network", "Verified doctors, secure records, and clear appointment status."],
    [FaVideo, "Care from anywhere", "Online consultation tools and pharmacy support in one patient workspace."],
    [FaTruckMedical, "Fast support", "Emergency guidance, lab bookings, reminders, and quick medicine ordering."],
  ];
  const articles = [
    ["Preventive Checkups", "How regular screenings help identify risks early.", "Preventive Care", "13 Jun 2026", "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80"],
    ["Heart Health", "Small daily habits that support better cardiovascular care.", "Cardiology", "10 Jun 2026", "https://images.unsplash.com/photo-1628348070889-cb656235b4eb?auto=format&fit=crop&w=700&q=80"],
    ["Better Sleep", "Simple routines for rest, stress control, and recovery.", "Wellness", "08 Jun 2026", "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=80"],
  ];
  const faqs = [
    ["Can I book online appointments?", "Yes. Patients can search doctors, select available slots, and request appointments."],
    ["Can I order medicines?", "Yes. The wellness area includes medicine search, cart, stock checks, and order history."],
    ["Are medical records available?", "Yes. Patients can manage health profiles, lab reports, prescriptions, and reminders."],
  ];
  const doctors = [
    ["Dr. Asha Mehta", "MBBS, MD", "General Physician", "10 years", "Available today", DOCTOR_PHOTOS[0]],
    ["Dr. Rohan Shah", "DM Cardiology", "Cardiologist", "12 years", "Next slot 4:30 PM", DOCTOR_PHOTOS[1]],
    ["Dr. Neha Kapoor", "MD Dermatology", "Dermatologist", "8 years", "Available tomorrow", DOCTOR_PHOTOS[2]],
    ["Dr. Priya Nair", "DCH, MD", "Pediatrician", "9 years", "Online now", DOCTOR_PHOTOS[3]],
  ];
  const wellnessPrograms = [
    [FaRobot, "Mental Wellness", "Counselling support and mood-focused care routines."],
    [FaShieldHalved, "Yoga", "Guided routines for flexibility, breath, and recovery."],
    [FaCalendarCheck, "Meditation", "Mindfulness sessions for stress and better sleep."],
    [FaWeightScale, "Fitness", "Goal-based fitness tracking and coaching."],
    [FaWeightScale, "Weight Management", "Healthy weight plans with measurable progress."],
    [FaPills, "Diet Plans", "Nutrition guidance for lifestyle and medical needs."],
    [FaTruckMedical, "Stress Management", "Practical stress control and sleep support."],
    [FaFlask, "Preventive Care", "Screenings, health checks, and risk assessment."],
    [FaNotesMedical, "Health Coaching", "One-on-one guidance for daily habit changes."],
  ];
  const testimonials = [
    ["Ananya R.", "The assistant helped me find the right dermatologist in seconds.", "Dr. Neha Kapoor", DOCTOR_PHOTOS[2]],
    ["Mahesh K.", "Booking, medicines, and reports are finally in one clean place.", "Dr. Rohan Shah", DOCTOR_PHOTOS[1]],
    ["Suhasini P.", "The emergency and reminder features make the platform feel dependable.", "Dr. Asha Mehta", DOCTOR_PHOTOS[0]],
  ];
  const packages = ["Basic Health Checkup", "Diabetes Package", "Heart Package", "Women Wellness Package", "Senior Citizen Package", "Executive Package", "Family Package"];
  const consultationModes = [[FaVideo, "Video Consultation"], [FaCalendarCheck, "Voice Consultation"], [FaRobot, "Chat Consultation"]];
  const medicineCategories = ["Pain Relief", "Diabetes", "Heart Care", "Vitamins", "Skin Care", "Children Care", "Personal Care", "Medical Devices"];
  const urgentActions = [
    [FaTruckMedical, "SOS Emergency", "Call emergency help and show nearest hospital details.", "Call 108 now"],
    [FaTruckMedical, "Ambulance Request", "Quick ambulance support number for urgent transport.", "Call 102"],
    [FaStethoscope, "Urgent Doctor", "Find available emergency physicians and general doctors.", "Find urgent doctor"],
    [FaVideo, "Instant Video Consult", "Start a fast online consultation for urgent advice.", "Start consult"],
    [FaRobot, "Symptom Triage", "Check warning symptoms and recommended next steps.", "Check symptoms"],
    [FaNotesMedical, "Emergency Checklist", "Keep blood group, allergies, contacts, and medicines ready.", "View checklist"],
  ];

  function nudgeAuth(message) {
    setStatus(message);
    document.querySelector(".auth-panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function runHomeSearch(event) {
    event.preventDefault();
    const terms = Object.values(homeSearch).join(" ").toLowerCase().trim();
    const source = [
      ...doctors.map(([name, qualification, speciality, experience]) => ({ type: "Doctor", title: name, text: `${qualification} ${speciality} ${experience}` })),
      ...specialities.map(([title, text]) => ({ type: "Speciality", title, text })),
      ...services.map(([, title, text]) => ({ type: "Service", title, text })),
      ...medicineCategories.map((title) => ({ type: "Medicine Category", title, text: "Order medicines from S Hospital pharmacy" })),
      ...articles.map(([title, text, category]) => ({ type: "Blog", title, text: `${category} ${text}` })),
      { type: "Hospital", title: "S Hospital Main Campus", text: "Care City emergency appointments diagnostics wellness pharmacy" },
      { type: "Location", title: "Care City", text: "Doctors pharmacy lab tests hospital appointments" },
    ];
    const results = terms
      ? source.filter((item) => `${item.type} ${item.title} ${item.text}`.toLowerCase().includes(terms))
      : source.slice(0, 6);
    setHomeResults(results.slice(0, 8));
    setStatus(results.length ? `${results.length} result${results.length === 1 ? "" : "s"} found. Login to continue booking.` : "No matching result found. Try doctor, medicine, symptom, or location.");
  }

  return (
    <motion.section className="premium-home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .45 }}>
      <motion.div className="premium-hero" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
        <motion.div className="hero-copy" initial={{ opacity: 0, x: -26 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .12, duration: .6 }}>
          <div className="eyebrow"><FaShieldHalved /> Premium hospital care</div>
          <h1>Healthcare You Can Trust. Care You Deserve.</h1>
          <p>Book appointments, consult expert doctors, order medicines and manage your health from one platform.</p>
          <div className="hero-actions">
            <button className="glass-btn" onClick={() => nudgeAuth("Create a patient account to book appointments.")}><FaCalendarCheck /> Book Appointment</button>
            <button className="gradient-btn" onClick={() => nudgeAuth("Login or register to search doctors.")}><FaStethoscope /> Find Doctors</button>
            <button className="glass-btn" onClick={() => nudgeAuth("Login to order medicines.")}><FaPills /> Order Medicines</button>
            <button className="glass-btn" onClick={() => nudgeAuth("Login to explore wellness programs.")}><FaWeightScale /> Wellness Programs</button>
          </div>
          <div className="hero-proof">
            <span>24/7 support</span>
            <span>Verified doctors</span>
            <span>Secure records</span>
          </div>
        </motion.div>
        <motion.div className="hero-care-card" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24, duration: .6 }}>
          <div className="hero-media-stack">
            <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=85" alt="Hospital doctor team" />
            <img src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=700&q=85" alt="Modern medical environment" />
          </div>
          <strong>24/7 Care Desk</strong>
          <p>Appointments, pharmacy, lab tests, and records in one secure platform.</p>
          <span className="badge good">NABH-style digital experience</span>
        </motion.div>
      </motion.div>

      <motion.section className="hospital-search" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
        <div>
          <h2>Smart Healthcare Search</h2>
          <p className="muted">Search doctors, specialities, hospitals, medicines, symptoms, and locations from one place.</p>
        </div>
        <form className="search-grid" onSubmit={runHomeSearch}>
          <input placeholder="Doctor" value={homeSearch.doctor} onChange={(event) => setHomeSearch({ ...homeSearch, doctor: event.target.value })} />
          <select value={homeSearch.speciality} onChange={(event) => setHomeSearch({ ...homeSearch, speciality: event.target.value })}>
            <option value="">Speciality</option>
            <option>Cardiology</option><option>Neurology</option><option>Pediatrics</option><option>Dermatology</option><option>Orthopedics</option>
          </select>
          <select value={homeSearch.hospital} onChange={(event) => setHomeSearch({ ...homeSearch, hospital: event.target.value })}>
            <option value="">Hospital</option>
            <option>S Hospital Main Campus</option><option>S Hospital City Clinic</option>
          </select>
          <input placeholder="Medicine" value={homeSearch.medicine} onChange={(event) => setHomeSearch({ ...homeSearch, medicine: event.target.value })} />
          <input placeholder="Symptoms" value={homeSearch.symptoms} onChange={(event) => setHomeSearch({ ...homeSearch, symptoms: event.target.value })} />
          <input placeholder="Location" value={homeSearch.location} onChange={(event) => setHomeSearch({ ...homeSearch, location: event.target.value })} />
          <button type="submit">Search</button>
        </form>
        {homeResults.length ? (
          <div className="search-results">
            {homeResults.map((item) => (
              <button className="search-result" type="button" key={`${item.type}-${item.title}`} onClick={() => nudgeAuth(`Login to continue with ${item.title}.`)}>
                <span className="badge">{item.type}</span>
                <strong>{item.title}</strong>
                <small>{item.text}</small>
              </button>
            ))}
          </div>
        ) : null}
      </motion.section>

      <section className="urgent-section">
        <div className="urgent-hero">
          <div>
            <span className="eyebrow"><FaTruckMedical /> Urgent Care</span>
            <h2>Need Help Right Now?</h2>
            <p>Use these quick actions for emergency support, ambulance contact, urgent doctors, and symptom triage. For life-threatening symptoms, call emergency services immediately.</p>
          </div>
          <button className="danger urgent-call" onClick={() => alert("Emergency: Call 108 now. Ambulance: 102. Nearest hospital: S Hospital Emergency Wing, Care City.")}>Emergency Help</button>
        </div>
        <div className="urgent-grid">
          {urgentActions.map(([Icon, title, text, action]) => (
            <motion.button className="urgent-card" type="button" key={title} whileHover={{ y: -7 }} onClick={() => {
              if (title.includes("SOS") || title.includes("Ambulance")) alert(`${action}. S Hospital Emergency Desk: 1800-100-CARE.`);
              else nudgeAuth(`Login to continue: ${title}.`);
            }}>
              <span className="icon-bubble"><Icon /></span>
              <strong>{title}</strong>
              <small>{text}</small>
              <em>{action}</em>
            </motion.button>
          ))}
        </div>
        <div className="warning-strip">
          <strong>Emergency warning signs:</strong>
          <span>Chest pain</span>
          <span>Severe breathing trouble</span>
          <span>Stroke symptoms</span>
          <span>Heavy bleeding</span>
          <span>Loss of consciousness</span>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Quick Services</h2><p>Fast entry points for the healthcare tasks patients use most.</p></div>
        <div className="quick-service-grid">
          {services.map(([Icon, title, text]) => (
            <button className="quick-service-card" type="button" key={title} onClick={() => nudgeAuth(`Login to open ${title}.`)}>
              <span className="icon-bubble"><Icon /></span>
              <strong>{title}</strong>
              <small>{text}</small>
            </button>
          ))}
        </div>
      </section>

      <div className="hero">
        <AuthPanel saveSession={saveSession} setStatus={setStatus} />
        <div className="card">
          <h2>Start in under a minute</h2>
          <p>Login as patient, doctor, or admin. New data is saved to MongoDB and demo doctors are available automatically.</p>
          <div className="feature-tiles">
            <div className="feature-tile"><img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=500&q=80" alt="Doctor" /><strong>Doctors</strong><span>Live availability</span></div>
            <div className="feature-tile"><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=500&q=80" alt="Medicines" /><strong>Medicines</strong><span>Quick order</span></div>
            <div className="feature-tile"><img src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=500&q=80" alt="Lab" /><strong>Lab Tests</strong><span>Reports viewer</span></div>
          </div>
        </div>
      </div>

      <section className="home-section">
        <div className="stats-grid">
          {stats.map(([value, label]) => <div className="premium-card stat-card" key={label}><strong>{value}</strong><span className="muted">{label}</span></div>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Why Choose Us</h2><p>Hospital-grade workflows, calm design, and patient-first digital tools.</p></div>
        <div className="services-grid">
          {whyChoose.map(([Icon, title, text]) => <div className="premium-card" key={title}><div className="icon-bubble"><Icon /></div><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Top Specialities</h2><p>Choose from frequently requested departments with guided discovery.</p></div>
        <div className="speciality-card-grid">
          {specialities.map(([title, text], index) => (
            <motion.div className="speciality-card" key={title} whileHover={{ y: -8 }}>
              <img src={specialityPhotos[index % specialityPhotos.length]} alt={title} />
              <div className="icon-bubble"><FaStethoscope /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <button className="secondary" onClick={() => nudgeAuth(`Login to explore ${title}.`)}>Explore</button>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Doctor Directory</h2><p>Professional doctor cards with qualification, availability, ratings, and appointment actions.</p></div>
        <div className="doctor-filter-bar">
          <select><option>Location</option><option>Hyderabad</option><option>Secunderabad</option></select>
          <select><option>Speciality</option><option>Cardiology</option><option>Dermatology</option></select>
          <select><option>Experience</option><option>5+ Years</option><option>10+ Years</option></select>
          <select><option>Gender</option><option>Female</option><option>Male</option></select>
          <select><option>Availability</option><option>Today</option><option>Online</option></select>
        </div>
        <div className="doctor-grid">
          {doctors.map(([name, qualification, specialty, exp, availability, img]) => (
            <motion.div className="premium-card featured-doctor" key={name} whileHover={{ y: -8 }}>
              <img src={img} alt={name} />
              <h3>{name}</h3>
              <p className="muted">{qualification}</p>
              <div className="stars">{[1,2,3,4,5].map((n) => <FaStar key={n} />)}</div>
              <p className="muted">{specialty} - {exp}</p>
              <span className="badge good">{availability}</span>
              <div className="row">
                <button className="gradient-btn" onClick={() => nudgeAuth("Login to book this doctor.")}>Book Appointment</button>
                <button className="secondary" onClick={() => nudgeAuth("Login to view doctor profile.")}>View Profile</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Wellness Programs</h2><p>Dedicated wellness support with calm cards and healthcare-focused guidance.</p></div>
        <div className="wellness-grid">
          {wellnessPrograms.map(([Icon, title, text]) => <motion.div className="wellness-card" key={title} whileHover={{ y: -7 }}><div className="icon-bubble"><Icon /></div><h3>{title}</h3><p>{text}</p></motion.div>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Health Packages</h2><p>Preventive packages designed for individuals, families, and executive health needs.</p></div>
        <div className="package-grid">
          {packages.map((item, index) => <motion.div className="premium-card package-card" key={item} whileHover={{ y: -7 }}><span className="badge">{index + 5} tests</span><h3>{item}</h3><p>Includes doctor review, digital report access, and priority scheduling.</p><button onClick={() => nudgeAuth(`Login to book ${item}.`)}>Book Package</button></motion.div>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Online Consultation</h2><p>Choose a secure consultation mode and connect with hospital doctors from anywhere.</p></div>
        <div className="services-grid">
          {consultationModes.map(([Icon, title]) => <motion.div className="premium-card" key={title} whileHover={{ y: -7 }}><div className="icon-bubble"><Icon /></div><h3>{title}</h3><p>Book a convenient consultation with a verified S Hospital doctor.</p><button onClick={() => notify("✅ Consultation Confirmed")}>Book Consultation</button></motion.div>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Medicine Categories</h2><p>Shop by common pharmacy categories with a simple cart and order tracking experience.</p></div>
        <div className="speciality-showcase">
          {medicineCategories.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Patient Testimonials</h2><p>Auto-sliding patient stories with ratings and doctor references.</p></div>
        <div className="testimonial-carousel">
          {testimonials.concat(testimonials).map(([name, text, doctor, img], index) => <div className="premium-card testimonial-card" key={`${name}-${index}`}><img src={img} alt={name} /><div className="stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div><p>{text}</p><strong>{name}</strong><span className="muted">{doctor}</span></div>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Health Blogs</h2><p>Hospital-style articles for preventive care and healthier daily routines.</p></div>
        <div className="blog-grid">
          {articles.map(([title, text, category, date, img]) => <motion.div className="premium-card blog-card" key={title} whileHover={{ y: -7 }}><img src={img} alt={title} /><span className="badge">{category}</span><h3>{title}</h3><p>{text}</p><div className="section-title"><span className="muted">{date}</span><button className="secondary">Read More</button></div></motion.div>)}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading"><h2>Frequently Asked Questions</h2><p>Simple answers for patients getting started with S Hospital online services.</p></div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => <div className="premium-card faq-item" key={question}><h3>{question}</h3><p>{answer}</p></div>)}
        </div>
      </section>

      <footer className="home-footer">
        <div className="footer-grid">
          <div><h2>S Hospital</h2><p>Premium digital hospital platform for appointments, expert doctors, medicines, wellness, packages, records, and emergency care.</p></div>
          <div><h3>Quick Links</h3><p>About Us</p><p>Doctors</p><p>Specialities</p><p>Wellness</p><p>Order Medicines</p></div>
          <div><h3>Care Services</h3><p>Health Packages</p><p>Medical Records</p><p>Blogs</p><p>Contact</p><p>Second Opinion</p></div>
          <div><h3>Emergency Numbers</h3><p>Emergency: 108</p><p>Ambulance: 102</p><p>Support: 1800-100-CARE</p><p>Care City, India</p></div>
          <div><h3>Newsletter</h3><p>Get hospital updates and wellness tips.</p><div className="newsletter"><input placeholder="Email address" /><button>Subscribe</button></div><div className="socials"><span><FaFacebookF /></span><span><FaInstagram /></span><span><FaLinkedinIn /></span></div></div>
        </div>
      </footer>
    </motion.section>
  );
}

function AuthPanel({ saveSession, setStatus }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    age: "",
    contactNumber: "",
    address: "",
    medicalHistory: "",
    specialization: "General Physician",
    qualifications: "",
    experience: "",
    fee: 500,
    location: "",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus("");
    try {
      const payload =
        mode === "login"
          ? { email: form.email, password: form.password }
          : {
              name: form.name,
              email: form.email,
              password: form.password,
              role: form.role,
              age: form.age,
              contactNumber: form.contactNumber,
              address: form.address,
              medicalHistory: form.medicalHistory,
              doctorProfile: {
                specialization: form.specialization,
                qualifications: form.qualifications,
                experience: Number(form.experience || 0),
                fee: Number(form.fee || 0),
                location: form.location,
                consultationModes: ["online", "in-person"],
              },
            };
      const response = await fetch(`${API_URL}/auth/${mode === "login" ? "login" : "register"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      saveSession(data);
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <section className="auth-panel">
      <div className="auth-image" aria-hidden="true"></div>
      <div className="tabs">
        <button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Login</button>
        <button className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Register</button>
      </div>
      <form className="grid" onSubmit={submit}>
        {mode === "register" ? (
          <>
            <Input label="Full name" value={form.name} onChange={(v) => update("name", v)} />
            <div className="grid two">
              <Select label="Role" value={form.role} onChange={(v) => update("role", v)} options={["patient", "doctor", "admin"]} />
              <Input label="Age" type="number" value={form.age} onChange={(v) => update("age", v)} />
            </div>
          </>
        ) : null}
        <Input label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} />
        <Input label="Password" type="password" value={form.password} onChange={(v) => update("password", v)} />
        {mode === "register" ? (
          <>
            <div className="grid two">
              <Input label="Contact number" value={form.contactNumber} onChange={(v) => update("contactNumber", v)} />
              <Input label="Address / location" value={form.address} onChange={(v) => update("address", v)} />
            </div>
            <Textarea label="Medical history" value={form.medicalHistory} onChange={(v) => update("medicalHistory", v)} />
            {form.role === "doctor" ? (
              <div className="grid">
                <Select label="Specialization" value={form.specialization} onChange={(v) => update("specialization", v)} options={SPECIALIZATIONS} />
                <div className="grid two">
                  <Input label="Qualifications" value={form.qualifications} onChange={(v) => update("qualifications", v)} />
                  <Input label="Experience years" type="number" value={form.experience} onChange={(v) => update("experience", v)} />
                </div>
                <div className="grid two">
                  <Input label="Consultation fee" type="number" value={form.fee} onChange={(v) => update("fee", v)} />
                  <Input label="Clinic city" value={form.location} onChange={(v) => update("location", v)} />
                </div>
              </div>
            ) : null}
          </>
        ) : null}
        <button>{mode === "login" ? "Login" : "Create account"}</button>
      </form>
    </section>
  );
}

const SPECIALIZATIONS = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Orthopedic Doctor",
  "Pediatrician",
  "Gynecologist",
  "ENT Specialist",
  "Ophthalmologist",
  "Dentist",
  "Psychiatrist",
  "Psychologist",
  "Pulmonologist",
  "Gastroenterologist",
  "Urologist",
  "Nephrologist",
  "Oncologist",
  "Endocrinologist",
  "Rheumatologist",
  "Allergist",
  "Physiotherapist",
  "Surgeon",
];

const QUICK_SYMPTOMS = [
  "Emergency: chest pain and sweating",
  "Emergency: severe breathing difficulty",
  "Emergency: face drooping or arm weakness",
  "Emergency: heavy bleeding after injury",
  "I have fever, body pain, and weakness",
  "I have skin rashes and itching",
  "I have cough and wheezing",
  "I have tooth pain and swollen gums",
];

const DOCTOR_PHOTOS = [
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=800&q=80",
];

const MEDICINE_PHOTOS = [
  "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=400&q=80",
];

function statusLabel(status) {
  if (status === "requested") return "Pending";
  if (status === "accepted") return "Confirmed";
  return `${status || "pending"}`.replace(/^\w/, (letter) => letter.toUpperCase());
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

const COPY = {
  en: { assistant: "Assistant", doctors: "Doctors", appointments: "Appointments", dashboard: "Dashboard", health: "Health", wellness: "Wellness", medicines: "Order Medicines", emergency: "Emergency Help" },
  hi: { assistant: "Sahayak", doctors: "Doctors", appointments: "Appointments", dashboard: "Dashboard", health: "Health", wellness: "Wellness", medicines: "Order Medicines", emergency: "Emergency Help" },
  te: { assistant: "Assistant", doctors: "Doctors", appointments: "Appointments", dashboard: "Dashboard", health: "Health", wellness: "Wellness", medicines: "Order Medicines", emergency: "Emergency Help" },
};

function getProblemSolution(problemText = "", isEmergency = false) {
  const text = problemText.toLowerCase();
  if (isEmergency || /chest pain|breathing difficulty|heavy bleeding|face drooping|arm weakness|stroke|unconscious|severe/i.test(text)) {
    return "Call emergency services immediately at 108 or ambulance 102. Keep the patient seated or lying safely and do not delay for online booking.";
  }
  if (/fever|body pain|weakness|cold|flu/i.test(text)) return "Drink fluids, rest, and monitor temperature. Book a General Physician if fever is high, lasts more than 24-48 hours, or symptoms worsen.";
  if (/cough|wheezing|breath|asthma/i.test(text)) return "Avoid dust/smoke and sit upright while breathing feels difficult. Consult a Pulmonologist or General Physician, especially if wheezing or breathlessness continues.";
  if (/skin|rash|itch|allergy/i.test(text)) return "Do not scratch or apply strong creams without advice; keep the area clean and dry. Consult a Dermatologist if rash spreads, burns, or swelling appears.";
  if (/tooth|gum|dental|swollen gums/i.test(text)) return "Rinse with warm salt water and avoid very hot, cold, or hard foods. Book a Dentist soon if pain, swelling, or bleeding continues.";
  if (/stomach|vomit|diarrhea|loose motion|gastric|abdomen/i.test(text)) return "Sip ORS or fluids and eat light food. Consult a Gastroenterologist or physician if pain is severe, dehydration appears, or vomiting continues.";
  if (/headache|migraine|dizzy|dizziness/i.test(text)) return "Rest in a quiet place and drink water. Seek medical help quickly if headache is sudden, severe, follows injury, or comes with weakness or vision trouble.";
  return "Rest, stay hydrated, and avoid self-medication. Book the recommended doctor if symptoms persist, worsen, or you feel unsafe.";
}

function Assistant({ api }) {
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api("/ai/history").then(setHistory).catch(() => {});
  }, []);

  async function recommend(event) {
    event.preventDefault();
    setLoading(true);
    try {
      const data = await api("/ai/recommend", {
        method: "POST",
        body: JSON.stringify({ problem }),
      });
      setResult(data);
      setHistory((prev) => [data, ...prev]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="grid two">
      <div className="card chat-box">
        <h2>AI Medical Assistant</h2>
        <p className="muted">Share symptoms in simple words. The assistant recommends a doctor type only, never a diagnosis.</p>
        <div className="quick-grid">
          {QUICK_SYMPTOMS.map((text) => (
            <button type="button" key={text} onClick={() => setProblem(text)}>{text}</button>
          ))}
        </div>
        <form className="grid" onSubmit={recommend}>
          <Textarea label="Describe the health issue" value={problem} onChange={setProblem} placeholder="Example: I have skin rashes and itching for two days" />
          <button disabled={loading || !problem.trim()}>{loading ? "Checking..." : "Get recommendation"}</button>
        </form>
        {result ? (
          <div className={`chat-result ${result.recommendation.emergencyStatus ? "emergency" : ""}`}>
            <p><strong>Patient Problem:</strong> {result.recommendation.patientProblem}</p>
            <p><strong>Recommended Doctor:</strong> {result.recommendation.recommendedDoctor || "More details needed"}</p>
            <p><strong>Reason:</strong> {result.recommendation.reason}</p>
            {result.recommendation.alternativeDoctor ? <p><strong>Alternative Doctor:</strong> {result.recommendation.alternativeDoctor}</p> : null}
            <p><strong>Emergency Status:</strong> {result.recommendation.emergencyStatus ? "Yes - contact emergency services immediately." : "No"}</p>
            <p><strong>Solution:</strong> {getProblemSolution(result.recommendation.patientProblem || problem, result.recommendation.emergencyStatus)}</p>
          </div>
        ) : null}
        {result?.assistantIntake ? (
          <div className="care-panel">
            <h3>Assistant intake recorded</h3>
            <p>{result.assistantIntake.message}</p>
            <p><strong>Next step:</strong> {result.assistantIntake.nextStep}</p>
          </div>
        ) : null}
      </div>
      <div className="card">
        <h3>Available doctors for this concern</h3>
        <div className="list">
          {result?.matchingDoctors?.length ? (
            result.matchingDoctors.map((doctor) => <DoctorMini key={doctor._id} doctor={doctor} />)
          ) : (
            <div className="empty-state">
              <strong>No available doctor selected yet</strong>
              <p className="muted">Use the assistant first. If no slot is open, your concern is still saved and you can book a General Physician from Doctor Search.</p>
            </div>
          )}
        </div>
        <h3>Conversation history</h3>
        <div className="list">
          {history.slice(0, 6).map((item) => (
            <div className="list-item" key={item._id || item.conversationId}>
              <strong>{item.recommendation?.recommendedDoctor || item.recommendedDoctor || item.recommendedSpecializations?.[0] || "More details requested"}</strong>
              <div className="muted">{item.reason || item.recommendation?.reason}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Doctors({ api, user, notify }) {
  const [doctors, setDoctors] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [quickMeds, setQuickMeds] = useState([]);
  const [quickCart, setQuickCart] = useState([]);
  const [filters, setFilters] = useState({ specialization: "", location: "", availability: "", q: "", maxFee: "" });
  const [selected, setSelected] = useState(null);
  const [booking, setBooking] = useState({ dateTime: "", mode: "online" });
  const [message, setMessage] = useState("");

  async function load() {
    const params = new URLSearchParams(Object.fromEntries(Object.entries(filters).filter(([, value]) => value)));
    setDoctors(await api(`/doctors?${params}`));
    if (user.role === "patient") setFavorites(await api("/favorites"));
    if (user.role === "patient") setQuickMeds(await api("/medicines"));
  }

  function chooseSpecialty(specialization) {
    const nextFilters = { ...filters, specialization };
    setFilters(nextFilters);
    const params = new URLSearchParams(Object.fromEntries(Object.entries(nextFilters).filter(([, value]) => value)));
    api(`/doctors?${params}`).then(setDoctors).catch((error) => setMessage(error.message));
  }

  useEffect(() => {
    load();
  }, []);

  async function book(doctor) {
    setMessage("");
    try {
      await api("/appointments", {
        method: "POST",
        body: JSON.stringify({ doctorId: doctor._id, dateTime: booking.dateTime, mode: booking.mode }),
      });
      setMessage("Appointment request created. The doctor can accept or reject it.");
      notify("✅ Appointment Booked Successfully");
      await load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function toggleFavorite(doctor) {
    const isSaved = favorites.some((item) => item._id === doctor._id);
    await api(`/favorites/${doctor._id}`, { method: isSaved ? "DELETE" : "POST" });
    setFavorites(await api("/favorites"));
  }

  async function quickOrder() {
    if (!quickCart.length) return;
    await api("/medicine-orders", {
      method: "POST",
      body: JSON.stringify({ items: quickCart.map((item) => ({ medicineId: item._id, quantity: 1 })) }),
    });
    setQuickCart([]);
    setMessage("Medicine order placed quickly. You can see details in Wellness.");
    notify("✅ Order Placed Successfully");
  }

  return (
    <section className="grid">
      {user.role === "patient" ? (
        <div className="quick-order">
          <div className="section-title">
            <div>
              <h2>Quick Medicine Order</h2>
              <p className="muted">Need basic medicines fast? Add available items and order in one click.</p>
            </div>
            <button disabled={!quickCart.length} onClick={quickOrder}>Order {quickCart.length ? `${quickCart.length} items` : "now"}</button>
          </div>
          <div className="grid three">
            {quickMeds.slice(0, 3).map((medicine, index) => (
              <div className="medicine-chip" key={medicine._id}>
                <img src={MEDICINE_PHOTOS[index % MEDICINE_PHOTOS.length]} alt={medicine.name} />
                <div>
                  <strong>{medicine.name}</strong>
                  <div className="muted">Rs. {medicine.price} - {medicine.stock > 0 ? "In stock" : "Unavailable"}</div>
                  {medicine.prescriptionRequired ? <span className="badge warn">Prescription required</span> : <span className="badge good">Quick order</span>}
                </div>
                <button disabled={medicine.stock <= 0} onClick={() => setQuickCart([...quickCart, medicine])}>Add</button>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <div className="card">
        <div className="section-title">
          <div>
            <h2>Doctor Search & Discovery</h2>
            <p className="muted">All PRD doctor categories are available. Pick a specialty or search by city, fee, or doctor name.</p>
          </div>
          <button onClick={load}>Search</button>
        </div>
        <div className="specialty-strip">
          {SPECIALIZATIONS.map((specialization) => (
            <button type="button" key={specialization} onClick={() => chooseSpecialty(specialization)}>{specialization}</button>
          ))}
        </div>
        <div className="grid five">
          <Select label="Specialization" value={filters.specialization} onChange={(v) => setFilters({ ...filters, specialization: v })} options={["", ...SPECIALIZATIONS]} />
          <Input label="Location" value={filters.location} onChange={(v) => setFilters({ ...filters, location: v })} />
          <Select label="Availability" value={filters.availability} onChange={(v) => setFilters({ ...filters, availability: v })} options={["", "true"]} />
          <Input label="Doctor or qualification" value={filters.q} onChange={(v) => setFilters({ ...filters, q: v })} />
          <Input label="Max fee" type="number" value={filters.maxFee} onChange={(v) => setFilters({ ...filters, maxFee: v })} />
        </div>
        <div className="row">
          <span className="badge good">{doctors.length} doctors found</span>
          <div className="status">{message}</div>
        </div>
      </div>
      <div className="grid three">
        {favorites.length ? (
          <div className="card">
            <h3>Favorite Doctors</h3>
            <div className="list">
              {favorites.map((doctor) => <DoctorMini key={doctor._id} doctor={doctor} />)}
            </div>
          </div>
        ) : null}
        {doctors.length ? doctors.map((doctor, index) => (
          <article className="card doctor-card" key={doctor._id}>
            <img className="doctor-photo" src={DOCTOR_PHOTOS[index % DOCTOR_PHOTOS.length]} alt={`${doctor.specialization} doctor`} />
            <header>
              <div>
                <h3>{doctor.userId?.name || "Doctor"}</h3>
                <span className="badge">{doctor.specialization}</span>
              </div>
              <span className="badge good">Rating {doctor.rating || 0}</span>
            </header>
            <div className="doctor-meta">
              <p className="muted">{doctor.qualifications || "Qualifications not added"} - {doctor.experience || 0} years</p>
              <p><strong>Fee:</strong> Rs. {doctor.fee} - <strong>Location:</strong> {doctor.location || "Not listed"}</p>
              <p className="muted">Modes: {doctor.consultationModes?.join(", ") || "online, in-person"}</p>
              <span className={`badge ${doctor.availability?.some((slot) => !slot.isBooked) ? "good" : "warn"}`}>
                {doctor.availability?.some((slot) => !slot.isBooked) ? "Book free slot" : "Assistant intake only"}
              </span>
              <span className={`badge ${doctor.liveStatus === "available" ? "good" : doctor.liveStatus === "busy" ? "warn" : "danger"}`}>
                Live: {statusLabel(doctor.liveStatus)}
              </span>
              <p className="muted"><strong>Clinic:</strong> {doctor.hospital?.name || "Clinic"} - {doctor.hospital?.address || doctor.location}</p>
            </div>
            <div className="row">
              {user.role === "patient" ? <button className="secondary" onClick={() => toggleFavorite(doctor)}>{favorites.some((item) => item._id === doctor._id) ? "Saved" : "Save"}</button> : null}
              <button className="secondary" onClick={() => setSelected(selected === doctor._id ? null : doctor._id)}>Book</button>
              <button className="secondary" onClick={() => api(`/doctors/${doctor._id}`).then((data) => alert(JSON.stringify(data.reviews, null, 2)))}>Reviews</button>
            </div>
            {selected === doctor._id ? (
              <div className="grid">
                <Select label="Available slot" value={booking.dateTime} onChange={(v) => setBooking({ ...booking, dateTime: v })} options={["", ...doctor.availability.filter((slot) => !slot.isBooked).map((slot) => slot.dateTime)]} />
                <Select label="Mode" value={booking.mode} onChange={(v) => setBooking({ ...booking, mode: v })} options={doctor.consultationModes || ["online", "in-person"]} />
                <button disabled={user.role !== "patient" || !booking.dateTime} onClick={() => book(doctor)}>Confirm booking</button>
              </div>
            ) : null}
          </article>
        )) : (
          <div className="card empty-state">
            <h3>No doctors match these filters</h3>
            <p>Clear filters or choose General Physician. The assistant can still record the patient's concern if no exact doctor slot is open.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Appointments({ api, user }) {
  const [items, setItems] = useState([]);
  const [payments, setPayments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [review, setReview] = useState({ doctorId: "", rating: 5, comment: "" });
  const [consultationId, setConsultationId] = useState("");

  async function load() {
    if (user.role === "patient" || user.role === "admin") {
      setItems(await api(`/appointments/patient/${user._id}`));
      setPayments(await api("/payments/history"));
      setPrescriptions(await api(`/prescriptions/patient/${user._id}`));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateAppointment(id, status) {
    await api(`/appointments/${id}`, { method: "PUT", body: JSON.stringify({ status }) });
    load();
  }

  async function pay(id) {
    await api("/payments/create", { method: "POST", body: JSON.stringify({ appointmentId: id }) });
    load();
  }

  async function submitReview(event) {
    event.preventDefault();
    await api("/reviews", { method: "POST", body: JSON.stringify(review) });
    setReview({ doctorId: "", rating: 5, comment: "" });
    alert("Review submitted");
  }

  if (user.role === "doctor") {
    return <DoctorDashboard api={api} user={user} />;
  }

  return (
    <section className="grid">
      <div className="grid three">
        <div className="stat"><strong>{items.filter((item) => ["pending", "requested"].includes(item.status)).length}</strong><span className="muted">Pending</span></div>
        <div className="stat"><strong>{items.filter((item) => ["confirmed", "accepted"].includes(item.status)).length}</strong><span className="muted">Confirmed</span></div>
        <div className="stat"><strong>{prescriptions.length}</strong><span className="muted">Prescriptions</span></div>
      </div>
      <div className="grid two">
      <div className="card">
        <h2>My Appointments</h2>
        <div className="list">
          {items.map((item) => (
            <div className="list-item" key={item._id}>
              <strong>{item.doctorId?.userId?.name} - {item.doctorId?.specialization}</strong>
              <p className="muted">{new Date(item.dateTime).toLocaleString()} - {item.mode}</p>
              <div className="row">
                <span className="badge">{statusLabel(item.status)}</span>
                <span className={`badge ${item.paymentStatus === "paid" ? "good" : "warn"}`}>{item.paymentStatus}</span>
                <button className="secondary" onClick={() => updateAppointment(item._id, "cancelled")}>Cancel</button>
                <button disabled={item.paymentStatus === "paid"} onClick={() => pay(item._id)}>Pay fee</button>
                <button className="secondary" onClick={() => setConsultationId(consultationId === item._id ? "" : item._id)}>Consult</button>
                <button className="secondary" onClick={() => setReview({ ...review, doctorId: item.doctorId?._id })}>Review</button>
              </div>
              {consultationId === item._id ? <ConsultationPanel api={api} appointmentId={item._id} /> : null}
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <h2>Payments & Reviews</h2>
        <form className="grid" onSubmit={submitReview}>
          <Input label="Selected doctor ID" value={review.doctorId} onChange={(v) => setReview({ ...review, doctorId: v })} />
          <Input label="Rating" type="number" value={review.rating} onChange={(v) => setReview({ ...review, rating: Number(v) })} />
          <Textarea label="Comment" value={review.comment} onChange={(v) => setReview({ ...review, comment: v })} />
          <button>Submit review</button>
        </form>
        <h3>Digital Prescriptions</h3>
        <div className="list">
          {prescriptions.map((item) => (
            <div className="prescription" key={item._id}>
              <strong>{item.doctorId?.userId?.name || "Doctor"}</strong>
              <p className="muted">{item.medicines}</p>
              <button className="secondary" onClick={() => downloadTextFile(`prescription-${item._id}.txt`, `Book A Doctor Prescription\n\nDoctor: ${item.doctorId?.userId?.name || "Doctor"}\nMedicines: ${item.medicines}\nAdvice: ${item.advice}\nFollow up: ${item.followUpDate ? new Date(item.followUpDate).toLocaleDateString() : "Not set"}`)}>Download</button>
            </div>
          ))}
        </div>
        <div className="list">
          {payments.map((payment) => (
            <div className="list-item" key={payment._id}>
              <strong>Rs. {payment.amount}</strong>
              <div className="muted">{payment.invoiceNumber} - {payment.transactionId}</div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

function ConsultationPanel({ api, appointmentId }) {
  const [consultation, setConsultation] = useState(null);
  const [message, setMessage] = useState("");

  async function load() {
    setConsultation(await api(`/consultations/${appointmentId}`));
  }

  useEffect(() => {
    load();
  }, [appointmentId]);

  async function sendMessage(event) {
    event.preventDefault();
    if (!message.trim()) return;
    await api(`/consultations/${appointmentId}/messages`, {
      method: "POST",
      body: JSON.stringify({ text: message }),
    });
    setMessage("");
    load();
  }

  if (!consultation) return <div className="consult-panel">Loading consultation...</div>;

  return (
    <div className="consult-panel grid">
      <div className="row">
        <span className="badge good">Online consultation</span>
        <button className="secondary" type="button" onClick={() => alert(`Audio room: ${consultation.audioRoomUrl}`)}>Audio call</button>
        <button className="secondary" type="button" onClick={() => alert(`Video room: ${consultation.videoRoomUrl}`)}>Video call</button>
      </div>
      <div className="chat-log">
        {consultation.chatMessages.length ? consultation.chatMessages.map((msg, index) => (
          <div className={`chat-msg ${msg.senderRole}`} key={`${msg.createdAt}-${index}`}>
            <strong>{statusLabel(msg.senderRole)}</strong>
            <div>{msg.text}</div>
          </div>
        )) : <p className="muted">No chat yet. Send the first message to your doctor.</p>}
      </div>
      <form className="row" onSubmit={sendMessage}>
        <input value={message} placeholder="Type consultation message" onChange={(event) => setMessage(event.target.value)} />
        <button>Send</button>
      </form>
    </div>
  );
}

function DoctorDashboard({ api, user }) {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [slot, setSlot] = useState("");
  const [prescription, setPrescription] = useState({ appointmentId: "", diagnosisNote: "", medicines: "", advice: "", followUpDate: "" });
  const [consultationId, setConsultationId] = useState("");

  async function load() {
    const doctors = await api("/doctors?status=all");
    const mine = doctors.find((doc) => doc.userId?._id === user._id);
    setDoctor(mine);
    if (mine) setAppointments(await api(`/appointments/doctor/${mine._id}`));
  }

  useEffect(() => {
    load();
  }, []);

  async function addSlot(event) {
    event.preventDefault();
    await api(`/doctors/${doctor._id}/slots`, { method: "POST", body: JSON.stringify({ dateTime: slot }) });
    setSlot("");
    load();
  }

  async function changeStatus(id, status) {
    await api(`/appointments/${id}`, { method: "PUT", body: JSON.stringify({ status }) });
    load();
  }

  async function updateLiveStatus(liveStatus) {
    await api(`/doctors/${doctor._id}/status`, { method: "PUT", body: JSON.stringify({ liveStatus }) });
    load();
  }

  async function createPrescription(event) {
    event.preventDefault();
    await api("/prescriptions", { method: "POST", body: JSON.stringify(prescription) });
    setPrescription({ appointmentId: "", diagnosisNote: "", medicines: "", advice: "", followUpDate: "" });
    alert("Prescription sent to patient");
  }

  return (
    <section className="grid two">
      <div className="card">
        <h2>Doctor Dashboard</h2>
        {doctor ? (
          <>
            <p><strong>{doctor.specialization}</strong> - verification: <span className="badge warn">{doctor.verificationStatus}</span></p>
            <div className="row">
              <span className={`badge ${doctor.liveStatus === "available" ? "good" : doctor.liveStatus === "busy" ? "warn" : "danger"}`}>{statusLabel(doctor.liveStatus)}</span>
              <button className="secondary" onClick={() => updateLiveStatus("available")}>Available</button>
              <button className="secondary" onClick={() => updateLiveStatus("busy")}>Busy</button>
              <button className="secondary" onClick={() => updateLiveStatus("offline")}>Offline</button>
            </div>
            <form className="grid" onSubmit={addSlot}>
              <Input label="Add available slot" type="datetime-local" value={slot} onChange={setSlot} />
              <button>Add slot</button>
            </form>
            <form className="grid" onSubmit={createPrescription}>
              <h3>Create Digital Prescription</h3>
              <Select label="Appointment" value={prescription.appointmentId} onChange={(v) => setPrescription({ ...prescription, appointmentId: v })} options={["", ...appointments.map((item) => item._id)]} />
              <Input label="Diagnosis note" value={prescription.diagnosisNote} onChange={(v) => setPrescription({ ...prescription, diagnosisNote: v })} />
              <Textarea label="Medicines" value={prescription.medicines} onChange={(v) => setPrescription({ ...prescription, medicines: v })} />
              <Textarea label="Advice" value={prescription.advice} onChange={(v) => setPrescription({ ...prescription, advice: v })} />
              <Input label="Follow-up date" type="date" value={prescription.followUpDate} onChange={(v) => setPrescription({ ...prescription, followUpDate: v })} />
              <button disabled={!prescription.appointmentId}>Send prescription</button>
            </form>
          </>
        ) : <p className="muted">Doctor profile not found.</p>}
      </div>
      <div className="card">
        <h2>Appointment Requests</h2>
        <div className="list">
          {appointments.map((item) => (
            <div className="list-item" key={item._id}>
              <strong>{item.patientId?.name}</strong>
              <p className="muted">{new Date(item.dateTime).toLocaleString()} - {item.patientId?.medicalHistory || "No history added"}</p>
              <div className="row">
                <span className="badge">{statusLabel(item.status)}</span>
                <button className="success" onClick={() => changeStatus(item._id, "confirmed")}>Confirm</button>
                <button className="danger" onClick={() => changeStatus(item._id, "rejected")}>Reject</button>
                <button className="secondary" onClick={() => changeStatus(item._id, "completed")}>Complete</button>
                <button className="secondary" onClick={() => setConsultationId(consultationId === item._id ? "" : item._id)}>Consult</button>
              </div>
              {consultationId === item._id ? <ConsultationPanel api={api} appointmentId={item._id} /> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Dashboard({ api, user }) {
  if (user.role === "admin") return <AdminDashboard api={api} />;
  if (user.role === "doctor") return <DoctorDashboard api={api} user={user} />;
  return <PatientProfile api={api} user={user} />;
}

function PatientProfile({ api, user }) {
  const [profile, setProfile] = useState(user);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api("/notifications").then(setNotifications).catch(() => {});
  }, []);

  async function save(event) {
    event.preventDefault();
    const data = await api(`/users/${user._id}`, { method: "PUT", body: JSON.stringify(profile) });
    localStorage.setItem("user", JSON.stringify(data.user));
    alert("Profile updated");
  }

  return (
    <section className="grid two">
      <div className="card">
        <h2>Profile Management</h2>
        <form className="grid" onSubmit={save}>
          <Input label="Name" value={profile.name || ""} onChange={(v) => setProfile({ ...profile, name: v })} />
          <Input label="Contact number" value={profile.contactNumber || ""} onChange={(v) => setProfile({ ...profile, contactNumber: v })} />
          <Input label="Address" value={profile.address || ""} onChange={(v) => setProfile({ ...profile, address: v })} />
          <Textarea label="Medical history" value={profile.medicalHistory || ""} onChange={(v) => setProfile({ ...profile, medicalHistory: v })} />
          <button>Save profile</button>
        </form>
      </div>
      <div className="card">
        <h2>Notifications</h2>
        <div className="list">
          {notifications.map((note) => (
            <div className="list-item" key={note._id}>
              <strong>{note.title}</strong>
              <p className="muted">{note.channel} - {note.message}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HealthCenter({ api, user, copy }) {
  const [records, setRecords] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [packages, setPackages] = useState([]);
  const [emergency, setEmergency] = useState(null);
  const [record, setRecord] = useState({ title: "", recordType: "report", description: "", fileUrl: "" });
  const [reminder, setReminder] = useState({ medicineName: "", dosage: "", reminderTime: "", startDate: "", endDate: "" });
  const [metric, setMetric] = useState({ weight: "", bloodPressure: "", sugarLevel: "", pulse: "", notes: "" });

  if (user.role !== "patient" && user.role !== "admin") {
    return (
      <section className="card">
        <h2>Health Center</h2>
        <p className="muted">Medical records, medicine reminders, and health tracking are available from patient accounts. Doctors can view patient history from appointment requests.</p>
      </section>
    );
  }

  async function load() {
    const [recordData, reminderData, metricData, packageData, emergencyData] = await Promise.all([
      api(`/medical-records/${user._id}`),
      api(`/reminders/${user._id}`),
      api(`/health-metrics/${user._id}`),
      api("/health-packages"),
      api("/emergency"),
    ]);
    setRecords(recordData);
    setReminders(reminderData);
    setMetrics(metricData);
    setPackages(packageData);
    setEmergency(emergencyData);
  }

  useEffect(() => {
    load();
  }, []);

  async function saveRecord(event) {
    event.preventDefault();
    await api("/medical-records", { method: "POST", body: JSON.stringify(record) });
    setRecord({ title: "", recordType: "report", description: "", fileUrl: "" });
    load();
  }

  async function saveReminder(event) {
    event.preventDefault();
    await api("/reminders", { method: "POST", body: JSON.stringify(reminder) });
    setReminder({ medicineName: "", dosage: "", reminderTime: "", startDate: "", endDate: "" });
    load();
  }

  async function saveMetric(event) {
    event.preventDefault();
    await api("/health-metrics", { method: "POST", body: JSON.stringify(metric) });
    setMetric({ weight: "", bloodPressure: "", sugarLevel: "", pulse: "", notes: "" });
    load();
  }

  return (
    <section className="grid">
      <div className="card emergency">
        <div className="section-title">
          <div>
            <h2>{copy.emergency}</h2>
            <p>{emergency?.message || "Emergency guidance loading..."}</p>
          </div>
          <button className="danger" onClick={() => alert(`Call ${emergency?.emergencyNumber || "108"} now. Nearest: ${emergency?.nearestHospital || "City Emergency Hospital"}`)}>Emergency Help</button>
        </div>
        <div className="row">
          <span className="badge danger">Ambulance {emergency?.ambulanceNumber || "102"}</span>
          <span className="badge warn">{emergency?.nearestHospital || "Nearest hospital loading"}</span>
        </div>
      </div>

      <div className="grid two">
        <div className="card">
          <h2>Medical Records</h2>
          <form className="grid" onSubmit={saveRecord}>
            <Input label="Record title" value={record.title} onChange={(v) => setRecord({ ...record, title: v })} />
            <Select label="Type" value={record.recordType} onChange={(v) => setRecord({ ...record, recordType: v })} options={["report", "prescription", "treatment", "note"]} />
            <Textarea label="Description" value={record.description} onChange={(v) => setRecord({ ...record, description: v })} />
            <Input label="File link or report note" value={record.fileUrl} onChange={(v) => setRecord({ ...record, fileUrl: v })} />
            <button disabled={!record.title}>Save record</button>
          </form>
          <div className="list">
            {records.map((item) => (
              <div className="list-item" key={item._id}>
                <strong>{item.title}</strong>
                <p className="muted">{item.recordType} - {item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>Medicine Reminders</h2>
          <form className="grid" onSubmit={saveReminder}>
            <Input label="Medicine" value={reminder.medicineName} onChange={(v) => setReminder({ ...reminder, medicineName: v })} />
            <Input label="Dosage" value={reminder.dosage} onChange={(v) => setReminder({ ...reminder, dosage: v })} />
            <Input label="Reminder time" type="time" value={reminder.reminderTime} onChange={(v) => setReminder({ ...reminder, reminderTime: v })} />
            <div className="grid two">
              <Input label="Start date" type="date" value={reminder.startDate} onChange={(v) => setReminder({ ...reminder, startDate: v })} />
              <Input label="End date" type="date" value={reminder.endDate} onChange={(v) => setReminder({ ...reminder, endDate: v })} />
            </div>
            <button disabled={!reminder.medicineName}>Add reminder</button>
          </form>
          <div className="list">
            {reminders.map((item) => (
              <div className="list-item" key={item._id}>
                <strong>{item.medicineName}</strong>
                <p className="muted">{item.dosage || "Dosage not set"} - {item.reminderTime || "No time"}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid two">
        <div className="card">
          <h2>Health Progress Tracker</h2>
          <form className="grid" onSubmit={saveMetric}>
            <div className="grid two">
              <Input label="Weight" type="number" value={metric.weight} onChange={(v) => setMetric({ ...metric, weight: v })} />
              <Input label="Pulse" type="number" value={metric.pulse} onChange={(v) => setMetric({ ...metric, pulse: v })} />
            </div>
            <div className="grid two">
              <Input label="Blood pressure" value={metric.bloodPressure} onChange={(v) => setMetric({ ...metric, bloodPressure: v })} />
              <Input label="Sugar level" value={metric.sugarLevel} onChange={(v) => setMetric({ ...metric, sugarLevel: v })} />
            </div>
            <Textarea label="Notes" value={metric.notes} onChange={(v) => setMetric({ ...metric, notes: v })} />
            <button>Add metric</button>
          </form>
          <div className="list">
            {metrics.slice(0, 5).map((item) => (
              <div className="list-item" key={item._id}>
                <strong>{new Date(item.recordedAt).toLocaleDateString()}</strong>
                <p className="muted">Weight {item.weight || "-"} - BP {item.bloodPressure || "-"} - Sugar {item.sugarLevel || "-"} - Pulse {item.pulse || "-"}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>Health Packages & Checkups</h2>
          <div className="list">
            {packages.map((item) => (
              <div className="list-item" key={item.id}>
                <strong>{item.name}</strong>
                <p className="muted">Rs. {item.price} - {item.tests.join(", ")}</p>
                <button className="secondary" onClick={() => alert(`${item.name} selected. Clinic will contact you for scheduling.`)}>Select package</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WellnessCenter({ api, user, notify, mode = "wellness" }) {
  const [medicines, setMedicines] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [medicineQuery, setMedicineQuery] = useState("");
  const [medicineCategory, setMedicineCategory] = useState("All");
  const [availability, setAvailability] = useState(null);
  const [labTests, setLabTests] = useState([]);
  const [labBookings, setLabBookings] = useState([]);
  const [labReports, setLabReports] = useState([]);
  const [profile, setProfile] = useState({ bloodGroup: "", allergies: "", chronicDiseases: "", emergencyContacts: "" });
  const [risk, setRisk] = useState({ age: user.age || "", smoking: false, diabetes: false, chestPain: false, breathlessness: false, familyHistory: false, stress: false });
  const [riskResult, setRiskResult] = useState(null);
  const [diet, setDiet] = useState({ age: user.age || "", condition: "" });
  const [dietPlan, setDietPlan] = useState(null);
  const [fitness, setFitness] = useState({ steps: "", waterIntake: "", sleepHours: "", exercise: "" });
  const [fitnessEntries, setFitnessEntries] = useState([]);
  const [labForm, setLabForm] = useState({ testId: "", preferredDate: "" });
  const [report, setReport] = useState({ title: "", reportType: "", fileUrl: "", notes: "" });

  async function load() {
    const [medicineData, orderData, tests, bookings, reports, profileData, fitnessData] = await Promise.all([
      api(`/medicines${medicineQuery ? `?q=${encodeURIComponent(medicineQuery)}` : ""}`),
      api(`/medicine-orders/${user._id}`),
      api("/lab-tests"),
      api(`/lab-bookings/${user._id}`),
      api(`/lab-reports/${user._id}`),
      api(`/health-profile/${user._id}`),
      api(`/fitness/${user._id}`),
    ]);
    setMedicines(medicineData);
    setOrders(orderData);
    setLabTests(tests);
    setLabBookings(bookings);
    setLabReports(reports);
    setProfile({ bloodGroup: "", allergies: "", chronicDiseases: "", emergencyContacts: "", ...profileData });
    setFitnessEntries(fitnessData);
  }

  useEffect(() => {
    if (user.role === "patient" || user.role === "admin") load();
  }, []);

  if (user.role !== "patient" && user.role !== "admin") {
    return <section className="card"><h2>Wellness</h2><p className="muted">Medicine store, lab tests, risk checks, diet, and fitness tools are available from patient accounts.</p></section>;
  }

  async function searchMedicines(event) {
    event.preventDefault();
    setMedicines(await api(`/medicines${medicineQuery ? `?q=${encodeURIComponent(medicineQuery)}` : ""}`));
  }

  async function checkAvailability(medicine) {
    const data = await api(`/medicines/${medicine._id}/availability`);
    setAvailability({ medicine: medicine.name, ...data });
  }

  async function placeOrder() {
    const order = await api("/medicine-orders", {
      method: "POST",
      body: JSON.stringify({ items: cart.map((item) => ({ medicineId: item._id, quantity: item.quantity || 1 })) }),
    });
    setCart([]);
    setOrders([order, ...orders]);
    notify("✅ Order Placed Successfully");
  }

  const wellnessServices = [
    [FaShieldHalved, "Yoga", "Build calmer routines with preventive lifestyle support."],
    [FaWeightScale, "Fitness", "Track daily steps, sleep, hydration, and exercise routines."],
    [FaRobot, "Mental Wellness", "Stress support, mindful check-ins, and guided care suggestions."],
    [FaPills, "Diet Plans", "Generate diet suggestions based on age and health condition."],
    [FaNotesMedical, "Healthy Lifestyle Tips", "Use reminders, risk checks, and health profile insights."],
    [FaFlask, "Preventive Health Checkups", "Book lab tests and keep diagnostic reports in one place."],
  ];
  const wellnessImages = [
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1493836512294-502baa1986e2?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
  ];
  const filteredMedicines = medicines.filter((med) => {
    if (medicineCategory === "All") return true;
    if (medicineCategory === "Prescription") return med.prescriptionRequired;
    if (medicineCategory === "In Stock") return med.stock > 0;
    return !med.prescriptionRequired;
  });
  const cartTotal = cart.reduce((total, item) => total + Number(item.price || 0) * Number(item.quantity || 1), 0);
  function updateCartQuantity(index, quantity) {
    const next = [...cart];
    next[index] = { ...next[index], quantity: Math.max(1, Number(quantity) || 1) };
    setCart(next);
  }

  async function bookLab(event) {
    event.preventDefault();
    await api("/lab-bookings", { method: "POST", body: JSON.stringify(labForm) });
    setLabForm({ testId: "", preferredDate: "" });
    load();
  }

  async function uploadReport(event) {
    event.preventDefault();
    await api("/lab-reports", { method: "POST", body: JSON.stringify(report) });
    setReport({ title: "", reportType: "", fileUrl: "", notes: "" });
    load();
  }

  async function saveProfile(event) {
    event.preventDefault();
    setProfile(await api(`/health-profile/${user._id}`, { method: "PUT", body: JSON.stringify(profile) }));
    alert("Health profile saved");
  }

  async function assessRisk(event) {
    event.preventDefault();
    setRiskResult(await api("/risk-assessment", { method: "POST", body: JSON.stringify(risk) }));
  }

  async function generateDiet(event) {
    event.preventDefault();
    setDietPlan(await api("/diet-plan", { method: "POST", body: JSON.stringify(diet) }));
  }

  async function saveFitness(event) {
    event.preventDefault();
    const entry = await api("/fitness", { method: "POST", body: JSON.stringify(fitness) });
    setFitnessEntries([entry, ...fitnessEntries]);
    setFitness({ steps: "", waterIntake: "", sleepHours: "", exercise: "" });
  }

  if (mode === "medicines") {
    return (
      <section className="grid">
        <div className="pharmacy-hero">
          <div>
            <span className="eyebrow"><FaPills /> Order Medicines</span>
            <h1>Professional Online Pharmacy</h1>
            <p>Search medicines, check stock, manage quantities, add to cart, and track orders from a dedicated pharmacy page.</p>
          </div>
        </div>

        <div className="pharmacy-shell">
          <div className="section-title">
            <div>
              <h2>Order Medicines</h2>
              <p className="muted">A professional online pharmacy experience with search, filters, stock checks, and fast checkout.</p>
            </div>
            <span className="badge good">{filteredMedicines.length} medicines</span>
          </div>
          <form className="pharmacy-toolbar" onSubmit={searchMedicines}>
            <input value={medicineQuery} placeholder="Search medicines by name" onChange={(event) => setMedicineQuery(event.target.value)} />
            <select value={medicineCategory} onChange={(event) => setMedicineCategory(event.target.value)}>
              <option>All</option>
              <option>In Stock</option>
              <option>Prescription</option>
              <option>OTC</option>
            </select>
            <button>Search</button>
          </form>
          {availability ? <div className="care-panel"><strong>{availability.medicine}</strong><p>{availability.inStock ? `In stock: ${availability.stock}` : `Unavailable. Alternatives: ${availability.alternatives.join(", ")}`}</p></div> : null}
          <div className="medicine-card-grid">
            {filteredMedicines.map((med, index) => (
              <article className="medicine-card" key={med._id}>
                <img src={MEDICINE_PHOTOS[index % MEDICINE_PHOTOS.length]} alt={med.name} />
                <div>
                  <span className={`badge ${med.stock > 0 ? "good" : "warn"}`}>{med.stock > 0 ? "Available" : "Unavailable"}</span>
                  <h3>{med.name}</h3>
                  <p className="muted">{med.prescriptionRequired ? "Prescription required" : "No prescription needed"}</p>
                </div>
                <strong>Rs. {med.price}</strong>
                <div className="row">
                  <button className="secondary" type="button" onClick={() => checkAvailability(med)}>Check stock</button>
                  <button disabled={med.stock <= 0} type="button" onClick={() => setCart([...cart, { ...med, quantity: 1 }])}>Add to Cart</button>
                </div>
                <button disabled={med.stock <= 0} type="button" onClick={async () => {
                  const order = await api("/medicine-orders", { method: "POST", body: JSON.stringify({ items: [{ medicineId: med._id, quantity: 1 }] }) });
                  setOrders([order, ...orders]);
                  notify("✅ Order Placed Successfully");
                }}>Buy Now</button>
              </article>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>Cart & Order Tracking</h2>
          <div className="list">
            {cart.map((item, index) => (
              <div className="list-item cart-row" key={`${item._id}-${index}`}>
                <span>{item.name}</span>
                <strong>Rs. {Number(item.price || 0) * Number(item.quantity || 1)}</strong>
                <input aria-label={`Quantity for ${item.name}`} type="number" min="1" value={item.quantity || 1} onChange={(event) => updateCartQuantity(index, event.target.value)} />
              </div>
            ))}
            {!cart.length ? <div className="empty-state"><strong>Your cart is empty</strong><p className="muted">Add medicines from the pharmacy list to place an order.</p></div> : null}
          </div>
          <div className="section-title">
            <strong>Total: Rs. {cartTotal}</strong>
            <button disabled={!cart.length} onClick={placeOrder}>Order online</button>
          </div>
          <h3>Recent Orders</h3>
          <div className="list">{orders.slice(0, 4).map((order) => <div className="list-item" key={order._id}>Rs. {order.total} - {statusLabel(order.status)}</div>)}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="grid">
      <div className="wellness-hero">
        <div>
          <span className="eyebrow"><FaShieldHalved /> Wellness & Pharmacy</span>
          <h1>Complete Care Beyond Appointments</h1>
          <p>Order medicines, book preventive checkups, follow fitness goals, and keep your health records organized in one secure patient workspace.</p>
        </div>
        <div className="wellness-metric">
          <strong>{orders.length}</strong>
          <span>medicine orders tracked</span>
        </div>
      </div>

      <div className="wellness-grid">
        {wellnessServices.map(([Icon, title, text], index) => (
          <div className="wellness-card" key={title}>
            <img src={wellnessImages[index % wellnessImages.length]} alt={title} />
            <div className="icon-bubble"><Icon /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>

      <div className="card emergency">
        <div className="section-title">
          <div>
            <h2>SOS Emergency Button</h2>
            <p>Quick emergency contact access with nearest hospital information.</p>
          </div>
          <button className="danger" onClick={() => alert("SOS: Call 108. Nearest hospital: City Emergency Hospital, 2.5 km away.")}>SOS Emergency</button>
        </div>
      </div>

      {false ? (<>
      <div className="pharmacy-shell">
        <div className="section-title">
          <div>
            <h2>Order Medicines</h2>
            <p className="muted">A professional online pharmacy experience with search, filters, stock checks, and fast checkout.</p>
          </div>
          <span className="badge good">{filteredMedicines.length} medicines</span>
        </div>
        <form className="pharmacy-toolbar" onSubmit={searchMedicines}>
          <input value={medicineQuery} placeholder="Search medicines by name" onChange={(event) => setMedicineQuery(event.target.value)} />
          <select value={medicineCategory} onChange={(event) => setMedicineCategory(event.target.value)}>
            <option>All</option>
            <option>In Stock</option>
            <option>Prescription</option>
            <option>OTC</option>
          </select>
          <button>Search</button>
        </form>
        {availability ? <div className="care-panel"><strong>{availability.medicine}</strong><p>{availability.inStock ? `In stock: ${availability.stock}` : `Unavailable. Alternatives: ${availability.alternatives.join(", ")}`}</p></div> : null}
        <div className="medicine-card-grid">
          {filteredMedicines.map((med, index) => (
            <article className="medicine-card" key={med._id}>
              <img src={MEDICINE_PHOTOS[index % MEDICINE_PHOTOS.length]} alt={med.name} />
              <div>
                <span className={`badge ${med.stock > 0 ? "good" : "warn"}`}>{med.stock > 0 ? "Available" : "Unavailable"}</span>
                <h3>{med.name}</h3>
                <p className="muted">{med.prescriptionRequired ? "Prescription required" : "No prescription needed"}</p>
              </div>
              <strong>Rs. {med.price}</strong>
              <div className="row">
                <button className="secondary" type="button" onClick={() => checkAvailability(med)}>Check stock</button>
                <button disabled={med.stock <= 0} type="button" onClick={() => setCart([...cart, { ...med, quantity: 1 }])}>Add to Cart</button>
              </div>
              <button disabled={med.stock <= 0} type="button" onClick={async () => {
                const order = await api("/medicine-orders", { method: "POST", body: JSON.stringify({ items: [{ medicineId: med._id, quantity: 1 }] }) });
                setOrders([order, ...orders]);
                notify("✅ Order Placed Successfully");
              }}>Buy Now</button>
            </article>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Cart & Orders</h2>
        <div className="list">
          {cart.map((item, index) => (
            <div className="list-item cart-row" key={`${item._id}-${index}`}>
              <span>{item.name}</span>
              <strong>Rs. {Number(item.price || 0) * Number(item.quantity || 1)}</strong>
              <input aria-label={`Quantity for ${item.name}`} type="number" min="1" value={item.quantity || 1} onChange={(event) => updateCartQuantity(index, event.target.value)} />
            </div>
          ))}
          {!cart.length ? <div className="empty-state"><strong>Your cart is empty</strong><p className="muted">Add medicines from the pharmacy list to place an order.</p></div> : null}
        </div>
        <div className="section-title">
          <strong>Total: Rs. {cartTotal}</strong>
          <button disabled={!cart.length} onClick={placeOrder}>Order online</button>
        </div>
        <h3>Recent Orders</h3>
        <div className="list">{orders.slice(0, 4).map((order) => <div className="list-item" key={order._id}>Rs. {order.total} - {statusLabel(order.status)}</div>)}</div>
      </div>
      </>) : null}

      <div className="grid two">
        <div className="card">
          <h2>Lab Test Booking</h2>
          <form className="grid" onSubmit={bookLab}>
            <div className="field">
              <label>Select test</label>
              <select value={labForm.testId} onChange={(event) => setLabForm({ ...labForm, testId: event.target.value })}>
                <option value="">Any</option>
                {labTests.map((test) => <option key={test._id} value={test._id}>{test.name} - Rs. {test.price}</option>)}
              </select>
            </div>
            <Input label="Preferred date" type="date" value={labForm.preferredDate} onChange={(v) => setLabForm({ ...labForm, preferredDate: v })} />
            <button disabled={!labForm.testId}>Book lab test</button>
          </form>
          <div className="list">{labTests.map((test) => <div className="list-item" key={test._id}><strong>{test.name}</strong><p className="muted">Rs. {test.price} - {test.fastingRequired ? "Fasting required" : "No fasting"}</p></div>)}</div>
          <h3>Bookings</h3>
          <div className="list">{labBookings.map((item) => <div className="list-item" key={item._id}>{item.testId?.name || "Lab test"} - {statusLabel(item.status)}</div>)}</div>
        </div>

        <div className="card">
          <h2>Test Report Viewer</h2>
          <form className="grid" onSubmit={uploadReport}>
            <Input label="Report title" value={report.title} onChange={(v) => setReport({ ...report, title: v })} />
            <Input label="Report type" value={report.reportType} onChange={(v) => setReport({ ...report, reportType: v })} />
            <Input label="File link / note" value={report.fileUrl} onChange={(v) => setReport({ ...report, fileUrl: v })} />
            <Textarea label="Notes" value={report.notes} onChange={(v) => setReport({ ...report, notes: v })} />
            <button disabled={!report.title}>Upload report</button>
          </form>
          <div className="list">{labReports.map((item) => <div className="list-item" key={item._id}><strong>{item.title}</strong><p className="muted">{item.reportType} - {item.notes}</p></div>)}</div>
        </div>
      </div>

      <div className="grid two">
        <div className="card">
          <h2>Health Profile</h2>
          <form className="grid" onSubmit={saveProfile}>
            <Input label="Blood group" value={profile.bloodGroup || ""} onChange={(v) => setProfile({ ...profile, bloodGroup: v })} />
            <Textarea label="Allergies" value={profile.allergies || ""} onChange={(v) => setProfile({ ...profile, allergies: v })} />
            <Textarea label="Chronic diseases" value={profile.chronicDiseases || ""} onChange={(v) => setProfile({ ...profile, chronicDiseases: v })} />
            <Textarea label="Emergency contacts" value={profile.emergencyContacts || ""} onChange={(v) => setProfile({ ...profile, emergencyContacts: v })} />
            <button>Save health profile</button>
          </form>
        </div>

        <div className="card">
          <h2>Health Risk Assessment</h2>
          <form className="grid" onSubmit={assessRisk}>
            <Input label="Age" type="number" value={risk.age} onChange={(v) => setRisk({ ...risk, age: v })} />
            {["smoking", "diabetes", "chestPain", "breathlessness", "familyHistory", "stress"].map((field) => (
              <label className="row" key={field}><input type="checkbox" checked={risk[field]} onChange={(event) => setRisk({ ...risk, [field]: event.target.checked })} /> {field}</label>
            ))}
            <button>Assess risk</button>
          </form>
          {riskResult ? <div className="care-panel"><strong>{riskResult.level} risk</strong><p>Suggested doctors: {riskResult.suggestedDoctors.join(", ")}</p><p>{riskResult.advice}</p></div> : null}
        </div>
      </div>

      <div className="grid two">
        <div className="card">
          <h2>Diet & Nutrition Suggestions</h2>
          <form className="grid" onSubmit={generateDiet}>
            <Input label="Age" type="number" value={diet.age} onChange={(v) => setDiet({ ...diet, age: v })} />
            <Input label="Health condition" value={diet.condition} onChange={(v) => setDiet({ ...diet, condition: v })} />
            <button>Generate diet plan</button>
          </form>
          {dietPlan ? <div className="list">{dietPlan.plan.map((line) => <div className="list-item" key={line}>{line}</div>)}</div> : null}
        </div>

        <div className="card">
          <h2>Fitness & Wellness Tracker</h2>
          <form className="grid" onSubmit={saveFitness}>
            <div className="grid three">
              <Input label="Steps" type="number" value={fitness.steps} onChange={(v) => setFitness({ ...fitness, steps: v })} />
              <Input label="Water intake glasses" type="number" value={fitness.waterIntake} onChange={(v) => setFitness({ ...fitness, waterIntake: v })} />
              <Input label="Sleep hours" type="number" value={fitness.sleepHours} onChange={(v) => setFitness({ ...fitness, sleepHours: v })} />
            </div>
            <Input label="Exercise" value={fitness.exercise} onChange={(v) => setFitness({ ...fitness, exercise: v })} />
            <button>Save fitness entry</button>
          </form>
          <div className="list">{fitnessEntries.slice(0, 5).map((item) => <div className="list-item" key={item._id}>Steps {item.steps || 0} - Water {item.waterIntake || 0} - Sleep {item.sleepHours || 0}h - {item.exercise || "No exercise note"}</div>)}</div>
        </div>
      </div>
    </section>
  );
}

function AdminDashboard({ api }) {
  const [analytics, setAnalytics] = useState(null);
  const [pending, setPending] = useState([]);
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);

  async function load() {
    setAnalytics(await api("/admin/analytics"));
    setPending(await api("/admin/doctors/pending"));
    setUsers(await api("/admin/users"));
    setLogs(await api("/ai/history"));
  }

  useEffect(() => {
    load();
  }, []);

  async function verify(id, status) {
    await api(`/admin/doctors/${id}/verify`, { method: "PUT", body: JSON.stringify({ status }) });
    load();
  }

  return (
    <section className="grid">
      <div className="grid three">
        {analytics ? Object.entries(analytics).map(([key, value]) => (
          <div className="stat" key={key}>
            <strong>{value}</strong>
            <span className="muted">{key}</span>
          </div>
        )) : null}
      </div>
      <div className="grid two">
        <div className="card">
          <h2>Doctor Verification</h2>
          <div className="list">
            {pending.map((doctor) => (
              <div className="list-item" key={doctor._id}>
                <strong>{doctor.userId?.name}</strong>
                <p className="muted">{doctor.specialization} - {doctor.qualifications}</p>
                <div className="row">
                  <button className="success" onClick={() => verify(doctor._id, "verified")}>Verify</button>
                  <button className="danger" onClick={() => verify(doctor._id, "rejected")}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h2>Users & AI Audit</h2>
          <div className="list">
            {users.slice(0, 5).map((person) => (
              <div className="list-item" key={person._id}>
                <strong>{person.name}</strong>
                <span className="badge">{person.role}</span>
              </div>
            ))}
            {logs.slice(0, 5).map((log) => (
              <div className="list-item" key={log._id}>
                <strong>{log.recommendedSpecializations?.join(", ") || "More details"}</strong>
                <p className="muted">{log.reason} {log.emergencyStatus ? "- Emergency flagged" : ""}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DoctorMini({ doctor }) {
  return (
    <div className="list-item">
      <strong>{doctor.userId?.name}</strong>
      <p className="muted">{doctor.specialization} - Rs. {doctor.fee} - {doctor.location || "Location not listed"}</p>
    </div>
  );
}

function Input({ label, value, onChange, type = "text", placeholder = "" }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div className="field">
      <label>{label}</label>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>{option || "Any"}</option>
        ))}
      </select>
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder = "" }) {
  return (
    <div className="field">
      <label>{label}</label>
      <textarea value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </div>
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
          <main className="container">
            <section className="card">
              <h2>Something stopped the page from loading</h2>
              <p>{this.state.error.message}</p>
              <button onClick={() => { localStorage.clear(); window.location.reload(); }}>Reset session and reload</button>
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
