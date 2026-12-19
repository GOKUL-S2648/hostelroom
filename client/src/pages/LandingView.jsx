
import React from "react";
import {
  ArrowUpRight,
  Building2,
  BedDouble,
  Users,
  ShieldCheck,
  ClipboardCheck,
  CalendarCheck,
  CheckCircle2
} from "lucide-react";

import "./LandingView.css";

const LandingView = ({ onEnter }) => {
  return (
    <div className="hostel-page">

      {/* NAVIGATION */}
      <header className="hostel-nav">
        <button
          className="hostel-logo"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          <span className="hostel-logo-mark">
            <Building2 size={19} />
          </span>
          <span>
            SMART HOSTEL
            <small>ROOM ALLOCATION PORTAL</small>
          </span>
        </button>

        <nav className="hostel-nav-links">
          <a href="#features">Features</a>
          <a href="#workflow">How it works</a>
          <a href="#facilities">Facilities</a>
        </nav>

        <button className="hostel-nav-button" onClick={onEnter}>
          Get started <ArrowUpRight size={16} />
        </button>
      </header>

      <main>

        {/* HERO */}
        <section className="hostel-hero">

          <div className="hostel-hero-content">

            <div className="hostel-status">
              <span />
              SMART CAMPUS ACCOMMODATION
            </div>

            <h1>
              A better way
              <br />
              to find your
              <br />
              <span>campus space.</span>
            </h1>

            <p className="hostel-hero-text">
              A smarter hostel management experience designed
              to simplify room discovery, student applications
              and accommodation allocation.
            </p>

            <div className="hostel-hero-actions">
              <button className="hostel-primary" onClick={onEnter}>
                Explore portal <ArrowUpRight size={17} />
              </button>

              <a href="#features" className="hostel-learn">
                Discover more <span>↓</span>
              </a>
            </div>

            <div className="hostel-mini-stats">
              <div>
                <strong>01</strong>
                <span>ROOM DISCOVERY</span>
              </div>

              <div>
                <strong>02</strong>
                <span>SMART ALLOCATION</span>
              </div>

              <div>
                <strong>03</strong>
                <span>BOOKING TRACKING</span>
              </div>
            </div>

          </div>

          {/* HERO IMAGE */}
          <div className="hostel-visual">

            <div className="hostel-visual-top">
              <span>ACCOMMODATION / SH-2026</span>

              <span className="hostel-visual-ready">
                <i /> PORTAL OVERVIEW
              </span>
            </div>

            <div className="hostel-hero-image">

              <img
                src="/images/hostel-hero.png"
                alt="Modern student hostel accommodation"
              />

              <div className="hostel-image-overlay" />

              <div className="hostel-image-caption">
                <span>STUDENT LIVING</span>
                <strong>Designed for better campus life.</strong>
              </div>

              <div className="hostel-image-index">
                RESIDENCE / 01
              </div>

            </div>

            {/* FLOATING PANEL */}
            <div className="hostel-floating-panel">

              <div className="hostel-panel-heading">

                <div>
                  <span className="hostel-panel-icon">
                    <BedDouble size={15} />
                  </span>

                  <div>
                    <strong>ROOM MANAGEMENT</strong>
                    <small>SMART ALLOCATION SYSTEM</small>
                  </div>
                </div>

                <span className="hostel-panel-active">
                  ACTIVE
                </span>

              </div>

              <div className="hostel-panel-divider" />

              <div className="hostel-panel-row">
                <span>ROOM DISCOVERY</span>
                <strong>AVAILABLE</strong>
              </div>

              <div className="hostel-panel-row">
                <span>BOOKING REQUESTS</span>
                <strong>TRACKABLE</strong>
              </div>

              <div className="hostel-panel-row">
                <span>STUDENT ACCESS</span>
                <strong>SECURE</strong>
              </div>

            </div>

          </div>
        </section>

        {/* FEATURE STRIP */}
        <section className="hostel-techbar">

          <div className="hostel-tech-title">
            PORTAL FEATURES
          </div>

          <div><BedDouble size={17} /> ROOM DISCOVERY</div>
          <div><ClipboardCheck size={17} /> ONLINE APPLICATIONS</div>
          <div><ShieldCheck size={17} /> SECURE ACCESS</div>
          <div><CalendarCheck size={17} /> BOOKING TRACKING</div>

        </section>

        {/* FEATURES */}
        <section className="hostel-features" id="features">

          <div className="hostel-section-head">

            <span className="hostel-section-number">01</span>

            <div>
              <span className="hostel-kicker">
                PLATFORM FEATURES
              </span>

              <h2>
                Everything
                <br />
                in one place.
              </h2>
            </div>

          </div>

          <div className="hostel-feature-grid">

            <article className="hostel-feature-card">
              <div className="hostel-card-icon">
                <BedDouble size={22} />
              </div>

              <span className="hostel-card-number">01</span>

              <h3>Discover</h3>

              <p>
                Explore available hostel rooms and review
                room details, facilities and accommodation options.
              </p>

              <span className="hostel-card-arrow">↗</span>
            </article>

            <article className="hostel-feature-card">
              <div className="hostel-card-icon">
                <ClipboardCheck size={22} />
              </div>

              <span className="hostel-card-number">02</span>

              <h3>Allocate</h3>

              <p>
                Submit room applications and simplify
                the student room allocation process.
              </p>

              <span className="hostel-card-arrow">↗</span>
            </article>

            <article className="hostel-feature-card">
              <div className="hostel-card-icon">
                <Users size={22} />
              </div>

              <span className="hostel-card-number">03</span>

              <h3>Manage</h3>

              <p>
                Access student information, manage room
                records and monitor booking requests.
              </p>

              <span className="hostel-card-arrow">↗</span>
            </article>

          </div>
        </section>

        {/* WORKFLOW */}
        <section className="hostel-workflow" id="workflow">

          <div className="hostel-workflow-copy">

            <span className="hostel-kicker">
              ALLOCATION PROCESS / 02
            </span>

            <h2>
              Simple steps.
              <br />
              Smarter living.
            </h2>

            <p>
              From discovering a room to tracking an application,
              the portal brings the hostel allocation journey
              together in one convenient workspace.
            </p>

            <button
              className="hostel-outline-button"
              onClick={onEnter}
            >
              Start your journey <ArrowUpRight size={16} />
            </button>

          </div>

          <div className="hostel-workflow-list">

            <div className="hostel-workflow-item">
              <span>01</span>
              <div>
                <strong>Register</strong>
                <p>
                  Create your student account and access the portal.
                </p>
              </div>
              <ArrowUpRight size={17} />
            </div>

            <div className="hostel-workflow-item">
              <span>02</span>
              <div>
                <strong>Explore</strong>
                <p>
                  Browse available rooms and their facilities.
                </p>
              </div>
              <ArrowUpRight size={17} />
            </div>

            <div className="hostel-workflow-item">
              <span>03</span>
              <div>
                <strong>Apply</strong>
                <p>
                  Submit your preferred room booking request.
                </p>
              </div>
              <ArrowUpRight size={17} />
            </div>

            <div className="hostel-workflow-item">
              <span>04</span>
              <div>
                <strong>Track</strong>
                <p>
                  View your booking and allocation status.
                </p>
              </div>
              <ArrowUpRight size={17} />
            </div>

          </div>
        </section>

        {/* FACILITIES */}
        <section className="hostel-facilities" id="facilities">

          <div className="hostel-facilities-heading">

            <div>
              <span className="hostel-kicker">
                CAMPUS LIVING / 03
              </span>

              <h2>
                More than
                <br />
                just a room.
              </h2>
            </div>

            <p>
              Explore accommodation information and facilities
              through a single, organized student portal.
            </p>

          </div>

          <div className="hostel-facility-grid">

            <article className="hostel-facility-card">
              <img
                src="/images/hostel-room.png"
                alt="Student hostel room"
              />

              <div>
                <span>01 / ACCOMMODATION</span>
                <h3>Comfortable rooms</h3>
              </div>
            </article>

            <article className="hostel-facility-card">
              <img
                src="/images/hostel-study.png"
                alt="Student study area"
              />

              <div>
                <span>02 / STUDENT LIFE</span>
                <h3>Study spaces</h3>
              </div>
            </article>

            <article className="hostel-facility-card">
              <img
                src="/images/hostel-common.png"
                alt="Hostel common area"
              />

              <div>
                <span>03 / COMMUNITY</span>
                <h3>Shared spaces</h3>
              </div>
            </article>

          </div>
        </section>

        {/* INTELLIGENCE */}
        <section className="hostel-intelligence">

          <div className="hostel-intelligence-grid">

            <div className="hostel-intelligence-number">
              04
            </div>

            <div>
              <span className="hostel-kicker">
                SMART MANAGEMENT
              </span>

              <h2>
                Better visibility.
                <br />
                Better management.
              </h2>

              <p>
                A centralized platform that connects student
                accommodation requests, room information and
                administrative management.
              </p>
            </div>

            <div className="hostel-intelligence-points">
              <span>
                <CheckCircle2 size={16} />
                Organized room records
              </span>

              <span>
                <CheckCircle2 size={16} />
                Student booking visibility
              </span>

              <span>
                <CheckCircle2 size={16} />
                Centralized administration
              </span>
            </div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="hostel-final">

          <div className="hostel-final-grid">

            <div>
              <span className="hostel-kicker">
                SMART HOSTEL PORTAL
              </span>

              <h2>
                Find your space.
                <br />
                Start your journey.
              </h2>
            </div>

            <div className="hostel-final-right">

              <p>
                Discover a simpler way to explore accommodation,
                apply for rooms and manage your hostel experience.
              </p>

              <button className="hostel-primary" onClick={onEnter}>
                Enter the portal <ArrowUpRight size={17} />
              </button>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="hostel-footer">

        <div className="hostel-footer-brand">
          <span className="hostel-logo-mark">
            <Building2 size={15} />
          </span>

          <strong>Smart Hostel</strong>
        </div>

        <span>SMART HOSTEL ROOM ALLOCATION PORTAL</span>
        <span>2026</span>

      </footer>

    </div>
  );
};

export default LandingView;
