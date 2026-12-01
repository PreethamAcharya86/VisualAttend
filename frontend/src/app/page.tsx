"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import "@/styles/landing.css";

const STEPS = [
  {
    num: "01",
    title: "Create Subject & Share Join Code",
    desc: "Teachers create a class in seconds and share a unique subject code or scannable QR code with students.",
    image: "/images/Screenshot-1.png",
    alt: "Create subject and share class link",
  },
  {
    num: "02",
    title: "Students Enroll with Face Scan",
    desc: "Students scan their face once using the webcam to register their 128D facial embedding and enroll in classes.",
    image: "/images/Screenshot-2.png",
    alt: "Student face scan login and dashboard",
  },
  {
    num: "03",
    title: "Capture or Upload Classroom Photos",
    desc: "Teachers take live classroom photos or upload multiple images at once for instant multi-face AI scanning.",
    image: "/images/Screenshot-3.png",
    alt: "Take attendance with classroom photos",
  },
  {
    num: "04",
    title: "Review, Save & Export Excel Reports",
    desc: "Verify recognized students, save attendance logs to Supabase, and download subject-wise Excel attendance sheets.",
    image: "/images/Screenshot-4.png",
    alt: "Attendance records and Excel export",
  },
];

const GALLERY_ITEMS = [
  { src: "/images/Screenshot1.png", label: "VisualAttend Overview" },
  { src: "/images/Screenshot-1.png", label: "Role & Portal Selection" },
  { src: "/images/Screenshot-2.png", label: "Student Face Scan & Dashboard" },
  { src: "/images/Screenshot-3.png", label: "AI Classroom Photo Analyzer" },
  { src: "/images/Screenshot-4.png", label: "Attendance Records & Excel Export" },
  { src: "/images/Screenshot-5.png", label: "Subject Management & QR Sharing" },
];

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const joinCode = searchParams.get("join-code");

  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (joinCode) {
      router.replace(`/student?join-code=${encodeURIComponent(joinCode)}`);
    }
  }, [joinCode, router]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="landing-page">
      {/* ===================== NAVBAR ===================== */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
        <div className="nav-container">
          <Link href="/" className="nav-brand" id="nav-logo">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="28" height="28" rx="8" fill="url(#logoGrad)" />
              <path
                d="M14 7C11.24 7 9 9.24 9 12C9 13.66 9.8 15.12 11.04 16.04L9.5 21H14H18.5L16.96 16.04C18.2 15.12 19 13.66 19 12C19 9.24 16.76 7 14 7ZM14 15C12.34 15 11 13.66 11 12C11 10.34 12.34 9 14 9C15.66 9 17 10.34 17 12C17 13.66 15.66 15 14 15Z"
                fill="white"
              />
              <defs>
                <linearGradient
                  id="logoGrad"
                  x1="0"
                  y1="0"
                  x2="28"
                  y2="28"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#3b82f6" />
                  <stop offset="0.5" stopColor="#6366f1" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            VisualAttend
          </Link>

          <ul className="nav-links">
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#how-it-works">How it Works</a>
            </li>
            <li>
              <a href="#screenshots">Gallery</a>
            </li>
            <li>
              <a href="#roles">Roles</a>
            </li>
          </ul>

          <div className="nav-cta">
            <a
              href="https://github.com/PreethamAcharya86/VisualAttend"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
              id="nav-github-btn"
            >
              GitHub
            </a>
            <Link
              href="/choose"
              className="btn btn-primary"
              id="nav-getstarted-btn"
            >
              Get Started →
            </Link>
          </div>
        </div>
      </nav>

      {/* ===================== HERO ===================== */}
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />

        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              AI-Powered Attendance
            </div>

            <h1 className="hero-title">
              Attendance,
              <br />
              Reimagined with
              <br />
              <span className="gradient-text">AI &amp; Face Recognition</span>
            </h1>

            <p className="hero-subtitle">
              VisualAttend is a polished, fast classroom attendance system
              designed for modern schools. Teachers scan classroom photos in
              seconds — AI handles the rest instantly.
            </p>

            <div className="hero-actions">
              <Link
                href="/choose"
                className="btn btn-primary btn-large"
                id="hero-getstarted-btn"
              >
                Start Managing Attendance Now →
              </Link>
              <a
                href="https://github.com/PreethamAcharya86/VisualAttend"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-large"
                id="hero-github-btn"
              >
                View on GitHub
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="mockup-frame">
              <div className="mockup-glow" />

              <div className="floating-badge floating-badge-1">
                <div className="badge-icon green">✅</div>
                <div>
                  <div className="badge-text-title">Attendance Marked</div>
                  <div className="badge-text-sub">Students recognized</div>
                </div>
              </div>

              <div className="floating-badge floating-badge-2">
                <div className="badge-icon blue">🤖</div>
                <div>
                  <div className="badge-text-title">AI Processing...</div>
                  <div className="badge-text-sub">Face detection active</div>
                </div>
              </div>

              <div className="mockup-window">
                <div className="mockup-topbar">
                  <span className="mockup-dot red" />
                  <span className="mockup-dot yellow" />
                  <span className="mockup-dot green" />
                  <div className="mockup-url">visualattend.app</div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/Screenshot1.png"
                  alt="VisualAttend Hero Screen — AI-powered attendance dashboard"
                  className="mockup-screenshot"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TECH STACK ===================== */}
      <div className="tech" id="tech">
        <div className="section-container">
          <p className="tech-label">
            Built with modern, production-ready technologies
          </p>
          <div className="tech-logos">
            <div className="tech-item">
              <div className="tech-icon">⚡</div>
              <span className="tech-name">Next.js</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon">🚀</div>
              <span className="tech-name">FastAPI</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon">🐍</div>
              <span className="tech-name">Python</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon">🧠</div>
              <span className="tech-name">dlib &amp; SVM</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon">🔢</div>
              <span className="tech-name">NumPy</span>
            </div>
            <div className="tech-item">
              <div className="tech-icon">🗄️</div>
              <span className="tech-name">Supabase</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== FEATURES ===================== */}
      <section className="features" id="features">
        <div className="section-container">
          <div className="section-header">
            <div className="section-tag">Features</div>
            <h2 className="section-title">
              Everything you need for smart attendance
            </h2>
            <p className="section-desc">
              Designed for speed and accuracy, VisualAttend automates every step
              from classroom capture to spreadsheet export.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrap blue">📸</div>
              <h3 className="feature-title">Multi-Face Recognition</h3>
              <p className="feature-desc">
                Detect and recognize multiple students from one or more
                classroom photos using 128D facial embeddings and SVM
                classification.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap purple">⚡</div>
              <h3 className="feature-title">Instant Student Login</h3>
              <p className="feature-desc">
                Students log in and register effortlessly via webcam face scan
                — no passwords to forget.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap cyan">🔗</div>
              <h3 className="feature-title">QR &amp; Code Enrollment</h3>
              <p className="feature-desc">
                Generate shareable join links and QR codes for every subject so
                students enroll in one click.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap green">📊</div>
              <h3 className="feature-title">Live Attendance Insights</h3>
              <p className="feature-desc">
                Students view real-time total classes, attended count, and
                percentage across all enrolled subjects.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap orange">📑</div>
              <h3 className="feature-title">Subject Excel Export</h3>
              <p className="feature-desc">
                Download formatted `.xlsx` workbooks with enrolled rosters,
                session timestamps, and Present/Absent status cells.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap pink">☁️</div>
              <h3 className="feature-title">Cloud-Synced Records</h3>
              <p className="feature-desc">
                Powered by Supabase for reliable, real-time storage of teachers,
                students, subjects, and attendance logs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="how-it-works" id="how-it-works">
        <div className="section-container">
          <div className="section-header">
            <div className="section-tag">Workflow</div>
            <h2 className="section-title">How VisualAttend Works</h2>
            <p className="section-desc">
              Four simple steps from class setup to automated attendance
              reports.
            </p>
          </div>

          <div className="steps-layout">
            <div className="steps-list">
              {STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className={`step-item ${activeStep === idx ? "active" : ""}`}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveStep(idx);
                  }}
                >
                  <div className="step-num">{step.num}</div>
                  <div className="step-content">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="steps-visual">
              <div className="steps-screenshot-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={STEPS[activeStep].image}
                  alt={STEPS[activeStep].alt}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SCREENSHOTS GALLERY ===================== */}
      <section className="gallery" id="screenshots">
        <div className="section-container">
          <div className="section-header">
            <div className="section-tag">Gallery</div>
            <h2 className="section-title">Inside VisualAttend</h2>
            <p className="section-desc">
              Explore the teacher and student portals built for fast daily
              classroom workflows.
            </p>
          </div>
        </div>

        <div className="screenshots-track">
          {[...GALLERY_ITEMS, ...GALLERY_ITEMS].map((item, idx) => (
            <div key={`${item.label}-${idx}`} className="screenshot-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.label} />
              <div className="screenshot-card-label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== ROLES SECTION ===================== */}
      <section className="roles" id="roles">
        <div className="section-container">
          <div className="section-header">
            <div className="section-tag">Portals</div>
            <h2 className="section-title">Built for Teachers &amp; Students</h2>
            <p className="section-desc">
              Choose your portal to start taking AI attendance or tracking your
              subject progress.
            </p>
          </div>

          <div className="roles-grid">
            <div className="role-card student">
              <div className="role-avatar student-av">🎓</div>
              <h3 className="role-title">Student Portal</h3>
              <p className="role-desc">
                Log in with a quick face scan, join subjects via code or QR
                link, and view live attendance statistics.
              </p>
              <ul className="role-features">
                <li>Face-scan login &amp; registration</li>
                <li>One-click enrollment via class code or QR</li>
                <li>Real-time attendance counts per subject</li>
              </ul>
              <Link href="/student" className="btn btn-primary">
                Continue as Student →
              </Link>
            </div>

            <div className="role-card teacher">
              <div className="role-avatar teacher-av">👩‍🏫</div>
              <h3 className="role-title">Teacher Portal</h3>
              <p className="role-desc">
                Manage subjects, scan classroom photos with AI, review results,
                and export Excel attendance sheets.
              </p>
              <ul className="role-features">
                <li>Multi-photo classroom face analyzer</li>
                <li>Shareable class links &amp; QR codes</li>
                <li>Formatted .xlsx attendance export</li>
              </ul>
              <Link href="/teacher" className="btn btn-primary">
                Continue as Teacher →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      <section className="cta-section">
        <div className="section-container">
          <div className="cta-box">
            <h2 className="cta-title">
              Ready to automate classroom attendance?
            </h2>
            <p className="cta-desc">
              Launch the VisualAttend portal and experience fast, AI-powered
              attendance tracking today.
            </p>
            <div className="cta-buttons">
              <Link href="/choose" className="btn btn-primary btn-large">
                Choose Your Role →
              </Link>
              <Link href="/teacher" className="btn btn-ghost btn-large">
                Teacher Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="footer">
        <div className="section-container">
          <div className="footer-inner">
            <div className="footer-brand">
              <div className="footer-logo">VisualAttend</div>
              <p className="footer-tagline">
                AI-powered classroom attendance system built with Next.js,
                FastAPI, dlib, and Supabase.
              </p>
            </div>

            <div>
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-links">
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#how-it-works">How it Works</a>
                </li>
                <li>
                  <a href="#screenshots">Gallery</a>
                </li>
                <li>
                  <a href="#roles">Roles</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Portals</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/choose">Choose Role</Link>
                </li>
                <li>
                  <Link href="/teacher">Teacher Portal</Link>
                </li>
                <li>
                  <Link href="/student">Student Portal</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#050914] text-slate-300">
          Loading VisualAttend…
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
