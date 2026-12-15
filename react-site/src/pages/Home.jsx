// AUTO-CONVERTED from the original index.html — markup kept identical.
import React from "react";

export default function Home() {
  return (
    <>
      {/* BG CANVAS */}
      {" "}
      <canvas id="bgCanvas"></canvas>
      {" "}
      <div className="noise"></div>
      {" "}
      {/* WHATSAPP FLOAT */}
      {" "}
      <a href="https://wa.me/919700505046?text=Hi%2C%20I%20want%20to%20know%20more%20about%20your%20courses" className="wa-float" target="_blank" id="waBtn" aria-label="Chat on WhatsApp">
        {" "}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          {" "}
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"></path>
          {" "}
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.123 1.532 5.855L.054 23.454a.5.5 0 00.492.546h.044l5.736-1.503A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 01-5.006-1.369l-.358-.214-3.712.973.99-3.617-.234-.373A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"></path>
          {" "}
        </svg>
        {" "}
      </a>
      {" "}
      {/* ══════════ NAVBAR ══════════ */}
      {" "}
      <header className="nav" id="nav">
        {" "}
        <div className="nav-inner">
          {" "}
          <a href="#home" className="nav-brand">
            {" "}
            <img src="logo.png" alt="Creative Craft Media" className="nav-logo-img" />
            {" "}
          </a>
          {" "}
          <nav className="nav-menu" id="navMenu">
            {" "}
            <a href="#home" className="nl">
              Home
            </a>
            {" "}
            <a href="#about" className="nl">
              About
            </a>
            {" "}
            <a href="#founders" className="nl">
              Team
            </a>
            {" "}
            <a href="services.html" className="nl">
              Services
            </a>
            {" "}
            <a href="#courses" className="nl">
              Courses
            </a>
            {" "}
            <a href="testimonials.html" className="nl">
              Testimonials
            </a>
            {" "}
            <a href="#contact" className="nl">
              Contact
            </a>
            {" "}
            <a href="tel:9700505046" className="nav-btn">
              Enroll Now
            </a>
            {" "}
          </nav>
          {" "}
          <button className="burger" id="burger" aria-label="Open menu">
            {" "}
            <span></span>
            <span></span>
            <span></span>
            {" "}
          </button>
          {" "}
        </div>
        {" "}
      </header>
      {" "}
      {/* MOBILE NAV OVERLAY */}
      {" "}
      <div className="mob-overlay" id="mobOverlay"></div>
      {" "}
      {/* MOBILE NAV — Floating card, slides from left */}
      {" "}
      <div className="mob-nav-panel" id="mobNavPanel">
        {" "}
        <div className="nav-bg-anim" aria-hidden="true">
          {" "}
          <span className="nb nb1"></span>
          <span className="nb nb2"></span>
          {" "}
          <span className="nb nb3"></span>
          <span className="nb nb4"></span>
          {" "}
          <span className="sp sp1"></span>
          <span className="sp sp2"></span>
          {" "}
          <span className="sp sp3"></span>
          <span className="sp sp4"></span>
          {" "}
          <span className="sp sp5"></span>
          {" "}
        </div>
        {" "}
        {/* Logo left · Close right */}
        {" "}
        <div className="mob-nav-head">
          {" "}
          <img src="logo.png" alt="Creator Craft" className="mob-logo-img" />
          {" "}
          <button className="mob-nav-close" id="mobNavClose" aria-label="Close">
            {" "}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {" "}
              <line x1="18" y1="6" x2="6" y2="18"></line>
              {" "}
              <line x1="6" y1="6" x2="18" y2="18"></line>
              {" "}
            </svg>
            {" "}
          </button>
          {" "}
        </div>
        {" "}
        {/* Centered nav links */}
        {" "}
        <nav className="mob-nav-links">
          {" "}
          <a href="#home" className="msl active-link">
            Home
          </a>
          {" "}
          <a href="#about" className="msl">
            About Us
          </a>
          {" "}
          <a href="#courses" className="msl">
            Our Courses
          </a>
          {" "}
          <a href="services.html" className="msl">
            Services
          </a>
          {" "}
          <a href="testimonials.html" className="msl">
            Testimonials
          </a>
          {" "}
          <a href="#contact" className="msl">
            Contact
          </a>
          {" "}
          <a href="/workshop" className="msl">
            Student Login
          </a>
          {" "}
        </nav>
        {" "}
      </div>
      {" "}
      {/* ══════════ HERO ══════════ */}
      {" "}
      <section className="hero" id="home">
        {" "}
        <div id="tsparticles" style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", zIndex: "1", pointerEvents: "none" }}></div>
        {" "}
        <div className="hero-glow g1"></div>
        {" "}
        <div className="hero-glow g2"></div>
        {" "}
        <div className="hero-inner">
          {" "}
          <div className="hero-left">
            {" "}
            <div className="hero-eyebrow">
              {" "}
              <span className="dot-live"></span>
              {" "}Creative Craft Media{" "}
            </div>
            {" "}
            <h1 className="hero-h1">
              {" "}
              <span className="hl">
                <span style={{ color: "var(--cyan)" }}>
                  IMAGINE
                </span>
              </span>
              {" "}
              <span className="hl">
                <span style={{ color: "#ffffff" }}>
                  CREATE
                </span>
              </span>
              {" "}
              <span className="hl">
                <span style={{ color: "var(--cyan)" }}>
                  IMPACT
                </span>
                {" "}
                <em className="glow-word">
                  GROW
                </em>
              </span>
              {" "}
            </h1>
            {" "}
            <p className="hero-p">
              Nellore's Premier{" "}
              <strong>
                Content Production &amp; Digital Marketing Network
              </strong>
              . Brand Strategies · AI Film-Making · Meta Ads · Websites · Workshops.{" "}
            </p>
            {" "}
            <div className="hero-btns">
              {" "}
              <a href="#courses" className="btn-ani">
                {" "}View Courses{" "}
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ marginLeft: "4px" }}>
                  {" "}
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  {" "}
                </svg>
                {" "}
              </a>
              {" "}
              <a href="services.html" className="btn-ani" style={{ background: "transparent", border: "1px solid rgba(56, 189, 248, 0.4)", color: "var(--wh)" }}>
                {" "}Explore Services{" "}
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ marginLeft: "4px" }}>
                  {" "}
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  {" "}
                </svg>
                {" "}
              </a>
              {" "}
            </div>
            {" "}
            <div className="hero-stats">
              {" "}
              <div className="hs">
                {" "}
                <div className="hs-n">
                  <span className="cnt" data-to="50">
                    0
                  </span>
                  +
                </div>
                {" "}
                <div className="hs-l">
                  Brands
                </div>
                {" "}
              </div>
              {" "}
              <div className="hs">
                {" "}
                <div className="hs-n">
                  <span className="cnt" data-to="5">
                    0
                  </span>
                </div>
                {" "}
                <div className="hs-l">
                  Courses
                </div>
                {" "}
              </div>
              {" "}
              <div className="hs">
                {" "}
                <div className="hs-n">
                  <span className="cnt" data-to="30">
                    0
                  </span>
                </div>
                {" "}
                <div className="hs-l">
                  Max/Batch
                </div>
                {" "}
              </div>
              {" "}
              <div className="hs">
                {" "}
                <div className="hs-n">
                  <span className="cnt" data-to="100">
                    0
                  </span>
                  %
                </div>
                {" "}
                <div className="hs-l">
                  Practical
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="hero-right">
            {" "}
            {/* Floating particles canvas */}
            {" "}
            <canvas className="iph-particles-canvas" id="iphParticles"></canvas>
            {" "}
            {/* Ambient cinematic lighting */}
            {" "}
            <div className="iph-ambient-orb iph-orb1"></div>
            {" "}
            <div className="iph-ambient-orb iph-orb2"></div>
            {" "}
            {/* iPhone 3D scene */}
            {" "}
            <div className="iph-scene" id="iphScene">
              {" "}
              {/* iPhone Back (Secondary phone) */}
              {" "}
              <div className="iph-frame iph-frame-back">
                {" "}
                <img src="orange-iphone.png" alt="iPhone back" className="iph-back-img" />
                {" "}
              </div>
              {" "}
              {/* iPhone Front (Main phone) */}
              {" "}
              <div className="iph-frame iph-frame-front">
                {" "}
                {/* Frame shine sweep */}
                {" "}
                <div className="iph-frame-shine"></div>
                {" "}
                {/* Side buttons */}
                {" "}
                <div className="iph-btn-action"></div>
                {" "}
                <div className="iph-btn-vol-u"></div>
                {" "}
                <div className="iph-btn-vol-d"></div>
                {" "}
                <div className="iph-btn-power"></div>
                {" "}
                {/* Dynamic Island */}
                {" "}
                <div className="iph-di">
                  {" "}
                  <div className="iph-di-cam"></div>
                  {" "}
                </div>
                {" "}
                {/* Screen */}
                {" "}
                <div className="iph-screen">
                  {" "}
                  {/* Cinematic video background */}
                  {" "}
                  <div className="iph-video-bg">
                    {" "}
                    <video className="iph-video-element" src="reel.mp4" autoPlay loop muted playsInline></video>
                    {" "}
                    {/* Scanline overlay */}
                    {" "}
                    <div className="iph-scanline"></div>
                    {" "}
                  </div>
                  {" "}
                  {/* Letterbox bars */}
                  {" "}
                  <div className="iph-lbox iph-lbox-t"></div>
                  {" "}
                  <div className="iph-lbox iph-lbox-b"></div>
                  {" "}
                  {/* Status bar */}
                  {" "}
                  <div className="iph-statusbar">
                    {" "}
                    <span className="iph-time">
                      9:41
                    </span>
                    {" "}
                    <div className="iph-status-icons">
                      {" "}
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="rgba(255,255,255,0.7)">
                        {" "}
                        <rect x="0" y="2" width="2" height="6" rx="0.5"></rect>
                        {" "}
                        <rect x="3" y="1" width="2" height="7" rx="0.5"></rect>
                        {" "}
                        <rect x="6" y="0" width="2" height="8" rx="0.5"></rect>
                        {" "}
                        <rect x="9" y="0" width="3" height="8" rx="0.5" opacity="0.3"></rect>
                        {" "}
                      </svg>
                      {" "}
                      <svg width="12" height="8" viewBox="0 0 12 9" fill="rgba(255,255,255,0.7)">
                        {" "}
                        <path d="M6 1.5C8.5 1.5 10.7 2.7 12 4.5l-1.5 1.5C9.4 4.3 7.8 3.5 6 3.5S2.6 4.3 1.5 6L0 4.5C1.3 2.7 3.5 1.5 6 1.5z"></path>
                        {" "}
                        <path d="M6 5C7.2 5 8.3 5.5 9 6.3L7.5 7.8C7 7.3 6.5 7 6 7s-1 .3-1.5.8L3 6.3C3.7 5.5 4.8 5 6 5z"></path>
                        {" "}
                        <circle cx="6" cy="9" r="1"></circle>
                        {" "}
                      </svg>
                      {" "}
                      <div className="iph-battery">
                        {" "}
                        <div className="iph-bat-fill"></div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {/* REC badge */}
                  {" "}
                  <div className="iph-rec">
                    {" "}
                    <span className="iph-rec-dot"></span>
                    {" "}
                    <span className="iph-rec-txt">
                      REC
                    </span>
                    {" "}
                    <span className="iph-timecode">
                      00:00:42
                    </span>
                    {" "}
                  </div>
                  {" "}
                  {/* Camera grid lines */}
                  {" "}
                  <div className="iph-grid">
                    {" "}
                    <div className="iph-grid-h h1"></div>
                    {" "}
                    <div className="iph-grid-h h2"></div>
                    {" "}
                    <div className="iph-grid-v v1"></div>
                    {" "}
                    <div className="iph-grid-v v2"></div>
                    {" "}
                  </div>
                  {" "}
                  {/* Instagram engagement sidebar */}
                  {" "}
                  <div className="iph-engage">
                    {" "}
                    <div className="iph-eng-item">
                      {" "}
                      <div className="iph-eng-icon">
                        ♥
                      </div>
                      {" "}
                      <span>
                        84K
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div className="iph-eng-item">
                      {" "}
                      <div className="iph-eng-icon">
                        💬
                      </div>
                      {" "}
                      <span>
                        1.2K
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div className="iph-eng-item">
                      {" "}
                      <div className="iph-eng-icon">
                        ➤
                      </div>
                      {" "}
                      <span>
                        Share
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {/* Creator info bar */}
                  {" "}
                  <div className="iph-creator">
                    {" "}
                    <div className="iph-creator-ava"></div>
                    {" "}
                    <div>
                      {" "}
                      <div className="iph-creator-handle">
                        @creativecraftmedia
                      </div>
                      {" "}
                      <div className="iph-creator-sub">
                        Cinematic Reel · 2.4M views
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {/* Progress bar */}
                  {" "}
                  <div className="iph-progress">
                    {" "}
                    <div className="iph-prog-fill"></div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {/* end .iph-scene */}
            {" "}
            {/* Floating chips */}
            {" "}
            <div className="fc c1">
              ₹50K–2L/month
            </div>
            {" "}
            <div className="fc c2">
              8 Days Only
            </div>
            {" "}
            <div className="fc c3">
              Certificate
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <div className="glow-divider gd-vi"></div>
      {" "}
      {/* ══════════ MARQUEE ══════════ */}
      {" "}
      <div className="mq-wrap">
        {" "}
        <div className="mq-track">
          {" "}
          <span>
            Cinematic Shoot Mastery
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Pro-Level Editing
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            AI Film-Making
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Canva &amp; Digital Marketing
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Content Creator Program
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Zero Equipment Needed
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Personal Mentorship
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Real Earning Potential
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Nellore's #1 Creator Lab
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Cinematic Shoot Mastery
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Pro-Level Editing
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            AI Film-Making
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Canva &amp; Digital Marketing
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Content Creator Program
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Zero Equipment Needed
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Personal Mentorship
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Real Earning Potential
          </span>
          <b>
            ✦
          </b>
          {" "}
          <span>
            Nellore's #1 Creator Lab
          </span>
          <b>
            ✦
          </b>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="glow-divider gd-vi"></div>
      {" "}
      {/* ══════════ SERVICES HIGHLIGHT ══════════ */}
      {" "}
      <section className="section svc-highlight-sec" id="services-overview">
        {" "}
        <div className="container">
          {" "}
          <div className="sec-head reveal">
            {" "}
            <div className="eyebrow">
              What We Do
            </div>
            {" "}
            <h2 className="sh2">
              Our{" "}
              <span className="bt">
                Core Services
              </span>
            </h2>
            {" "}
            <p className="sec-sub">
              From viral reels to full-scale digital marketing — we build brands that stand out.
            </p>
            {" "}
          </div>
          {" "}
          <div className="svc-hl-grid">
            {" "}
            {/* Meta & Google Ads */}
            {" "}
            <div className="svc-hl-card reveal" data-service="ads">
              {" "}
              <div className="svc-hl-icon-wrap">
                {" "}
                <div className="svc-hl-icon">
                  📊
                </div>
                {" "}
                <div className="svc-hl-icon-glow"></div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-body">
                {" "}
                <h3>
                  Meta &amp; Google Ads
                </h3>
                {" "}
                <p>
                  High-ROI ad campaigns on Facebook, Instagram &amp; Google. Lead generation, retargeting &amp; brand awareness at scale.
                </p>
                {" "}
                <div className="svc-hl-tags">
                  {" "}
                  <span>
                    Facebook Ads
                  </span>
                  <span>
                    Instagram Ads
                  </span>
                  <span>
                    Google Ads
                  </span>
                  <span>
                    Lead Gen
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-cta-row">
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I%20want%20to%20know%20more%20about%20Meta%20%26%20Google%20Ads." target="_blank" className="svc-hl-btn">
                  Get Started →
                </a>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-shine"></div>
              {" "}
            </div>
            {" "}
            {/* Website Designing */}
            {" "}
            <div className="svc-hl-card reveal" data-service="web">
              {" "}
              <div className="svc-hl-icon-wrap">
                {" "}
                <div className="svc-hl-icon">
                  🌐
                </div>
                {" "}
                <div className="svc-hl-icon-glow"></div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-body">
                {" "}
                <h3>
                  Website Designing
                </h3>
                {" "}
                <p>
                  Modern, fast &amp; conversion-focused websites for businesses. From landing pages to full brand websites — built to impress.
                </p>
                {" "}
                <div className="svc-hl-tags">
                  {" "}
                  <span>
                    Landing Pages
                  </span>
                  <span>
                    Business Sites
                  </span>
                  <span>
                    Portfolio
                  </span>
                  <span>
                    E-commerce
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-cta-row">
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I%20want%20to%20know%20more%20about%20Website%20Designing." target="_blank" className="svc-hl-btn">
                  Get Started →
                </a>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-shine"></div>
              {" "}
            </div>
            {" "}
            {/* Reels Shoot & Edit */}
            {" "}
            <div className="svc-hl-card reveal" data-service="reels">
              {" "}
              <div className="svc-hl-icon-wrap">
                {" "}
                <div className="svc-hl-icon">
                  🎬
                </div>
                {" "}
                <div className="svc-hl-icon-glow"></div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-body">
                {" "}
                <h3>
                  Reels Shoot &amp; Edit
                </h3>
                {" "}
                <p>
                  Viral-ready short-form content. Cinematic shooting + pro editing delivered for Instagram, YouTube Shorts &amp; more.
                </p>
                {" "}
                <div className="svc-hl-tags">
                  {" "}
                  <span>
                    Instagram Reels
                  </span>
                  <span>
                    YouTube Shorts
                  </span>
                  <span>
                    Color Grading
                  </span>
                  <span>
                    Transitions
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-cta-row">
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I%20want%20to%20know%20more%20about%20Reels%20Shoot%20%26%20Edit." target="_blank" className="svc-hl-btn">
                  Get Started →
                </a>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-shine"></div>
              {" "}
            </div>
            {" "}
            {/* Events & Special Shoots */}
            {" "}
            <div className="svc-hl-card reveal" data-service="events">
              {" "}
              <div className="svc-hl-icon-wrap">
                {" "}
                <div className="svc-hl-icon">
                  🎉
                </div>
                {" "}
                <div className="svc-hl-icon-glow"></div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-body">
                {" "}
                <h3>
                  Events &amp; Special Shoots
                </h3>
                {" "}
                <p>
                  Cinematic coverage for weddings, pre-weddings, birthday events, corporate events &amp; special moments.{" "}
                </p>
                {" "}
                <div className="svc-hl-tags">
                  {" "}
                  <span>
                    Weddings
                  </span>
                  <span>
                    Pre-Wedding
                  </span>
                  <span>
                    Corporate Events
                  </span>
                  <span>
                    Birthdays
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-cta-row">
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I%20want%20to%20book%20an%20Event%20Shoot." target="_blank" className="svc-hl-btn">
                  Book Now →
                </a>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-shine"></div>
              {" "}
            </div>
            {" "}
            {/* Brand Promotional Content */}
            {" "}
            <div className="svc-hl-card reveal" data-service="brand">
              {" "}
              <div className="svc-hl-icon-wrap">
                {" "}
                <div className="svc-hl-icon">
                  🎯
                </div>
                {" "}
                <div className="svc-hl-icon-glow"></div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-body">
                {" "}
                <h3>
                  Brand Promotional Shoots
                </h3>
                {" "}
                <p>
                  Product shoots, walkthrough videos, food reels &amp; cinematic brand content that converts viewers into customers.
                </p>
                {" "}
                <div className="svc-hl-tags">
                  {" "}
                  <span>
                    Product Shoots
                  </span>
                  <span>
                    Walkthroughs
                  </span>
                  <span>
                    Food Reels
                  </span>
                  <span>
                    Brand Films
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-cta-row">
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I%20want%20to%20know%20more%20about%20Brand%20Promotional%20Shoots." target="_blank" className="svc-hl-btn">
                  Get Started →
                </a>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-shine"></div>
              {" "}
            </div>
            {" "}
            {/* AI Film-Making */}
            {" "}
            <div className="svc-hl-card reveal" data-service="ai">
              {" "}
              <div className="svc-hl-icon-wrap">
                {" "}
                <div className="svc-hl-icon">
                  🤖
                </div>
                {" "}
                <div className="svc-hl-icon-glow"></div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-body">
                {" "}
                <h3>
                  AI Film-Making
                </h3>
                {" "}
                <p>
                  Next-gen AI video production using Runway, Kling, Higgsfield &amp; more. The future of content — available today.
                </p>
                {" "}
                <div className="svc-hl-tags">
                  {" "}
                  <span>
                    Runway AI
                  </span>
                  <span>
                    Kling
                  </span>
                  <span>
                    Text-to-Video
                  </span>
                  <span>
                    AI Editing
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-cta-row">
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I%20want%20to%20know%20more%20about%20AI%20Film-Making." target="_blank" className="svc-hl-btn">
                  Explore →
                </a>
                {" "}
              </div>
              {" "}
              <div className="svc-hl-shine"></div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="svc-hl-bottom reveal">
            {" "}
            <p>
              50+ Brands Served &nbsp;·&nbsp; Nellore's #1 Content Lab &nbsp;·&nbsp; Results Guaranteed
            </p>
            {" "}
            <a href="services.html" className="btn-ani">
              View All Services{" "}
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ marginLeft: "4px" }}>
                {" "}
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                {" "}
              </svg>
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <div className="glow-divider gd-am"></div>
      {" "}
      {/* ══════════ TOOLS ORBIT ══════════ */}
      {" "}
      <section className="tools-sec">
        {" "}
        <div className="container">
          {" "}
          <div className="sec-head reveal">
            {" "}
            <div className="eyebrow">
              Our Toolkit
            </div>
            {" "}
            <h2 className="sh2">
              Tools We{" "}
              <span className="bt">
                Train On
              </span>
            </h2>
            {" "}
            <p className="sec-sub">
              Industry-standard software taught hands-on — the exact tools used by professionals every day.{" "}
            </p>
            {" "}
          </div>
          {" "}
          <div className="orbit-wrap">
            {" "}
            {/* Orbit particles canvas — contained to this area only */}
            {" "}
            <canvas className="orbit-particles-canvas" id="orbitParticles"></canvas>
            {" "}
            {/* Center logo */}
            {" "}
            <div className="orbit-center">
              {" "}
              <img src="logo.png" alt="CCM" className="orbit-logo" />
              {" "}
            </div>
            {" "}
            {/* Sweeping arc (half-circle glow that rotates) */}
            {" "}
            <svg className="orbit-sweep-svg" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
              {" "}
              <defs>
                {" "}
                <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  {" "}
                  <stop offset="0%" stopColor="rgba(99,102,241,0)"></stop>
                  {" "}
                  <stop offset="60%" stopColor="rgba(99,102,241,0.4)"></stop>
                  {" "}
                  <stop offset="100%" stopColor="rgba(165,180,252,1)"></stop>
                  {" "}
                </linearGradient>
                {" "}
              </defs>
              {" "}
              <path className="orbit-sweep-arc" d="M 250,30 A 220,220 0 0 1 250,470" fill="none" stroke="url(#sweepGrad)" strokeWidth="2.5" strokeLinecap="round"></path>
              {" "}
              <circle className="orbit-sweep-dot" cx="250" cy="30" r="5" fill="#a5b4fc" filter="url(#dotGlow)"></circle>
              {" "}
              <defs>
                {" "}
                <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
                  {" "}
                  <feGaussianBlur stdDeviation="3" result="blur"></feGaussianBlur>
                  {" "}
                  <feMerge>
                    {" "}
                    <feMergeNode in="blur"></feMergeNode>
                    {" "}
                    <feMergeNode in="SourceGraphic"></feMergeNode>
                    {" "}
                  </feMerge>
                  {" "}
                </filter>
                {" "}
              </defs>
              {" "}
            </svg>
            {" "}
            {/* Single ring: all 10 tools, evenly spaced 36deg apart */}
            {" "}
            <div className="orbit-ring ring1">
              {" "}
              <div className="t-item" style={{ "--ang": "0deg" }}>
                {" "}
                <div className="tool-icon">
                  {" "}
                  <img src="tool-chatgpt.png" alt="ChatGPT" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  ChatGPT
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "36deg" }}>
                {" "}
                <div className="tool-icon ti-gem">
                  {" "}
                  <img src="tool-gemini.png" alt="Gemini" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  Gemini
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "72deg" }}>
                {" "}
                <div className="tool-icon ti-grok">
                  {" "}
                  <img src="tool-grok.png" alt="Grok" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  Grok
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "108deg" }}>
                {" "}
                <div className="tool-icon ti-el">
                  {" "}
                  <img src="tool-elevenlabs.png" alt="ElevenLabs" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  ElevenLabs
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "144deg" }}>
                {" "}
                <div className="tool-icon">
                  {" "}
                  <img src="tool-premiere.png" alt="Premiere Pro" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  Premiere Pro
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "180deg" }}>
                {" "}
                <div className="tool-icon ti-ae">
                  {" "}
                  <img src="tool-aftereffects.png" alt="After Effects" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  After Effects
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "216deg" }}>
                {" "}
                <div className="tool-icon ti-fcp">
                  {" "}
                  <img src="tool-finalcut.png" alt="Final Cut Pro" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  Final Cut Pro
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "252deg" }}>
                {" "}
                <div className="tool-icon ti-dv">
                  {" "}
                  <img src="tool-davinci.png" alt="DaVinci Resolve" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  DaVinci
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "288deg" }}>
                {" "}
                <div className="tool-icon ti-cap">
                  {" "}
                  <img src="tool-capcut.png" alt="CapCut" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  CapCut
                </span>
                {" "}
              </div>
              {" "}
              <div className="t-item" style={{ "--ang": "324deg" }}>
                {" "}
                <div className="tool-icon ti-whisk">
                  {" "}
                  <img src="tool-whisk.png" alt="Whisk AI" className="tool-img" />
                  {" "}
                </div>
                {" "}
                <span>
                  Whisk AI
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
      </section>
      {" "}
      <div className="glow-divider gd-cyan"></div>
      {" "}
      {/* ══════════ ABOUT ══════════ */}
      {" "}
      <section className="section about-sec" id="about">
        {" "}
        <div className="container">
          {" "}
          <div className="two-col">
            {" "}
            <div className="col reveal">
              {" "}
              <div className="eyebrow">
                About CCM
              </div>
              {" "}
              <h2 className="sh2">
                Nellore's First
                <br />
                <span className="bt">
                  Creator Training Lab
                </span>
              </h2>
              {" "}
              <p className="bp">
                Creative Craft Media is Nellore's first Professional Content Creation &amp; AI Film-Making Creator Training Lab — built by creators who work with Top 50+ Brands.
              </p>
              {" "}
              <p className="bp">
                We believe your mobile phone is your most powerful tool. No expensive camera needed — just the right training, mentorship, and mindset.
              </p>
              {" "}
            </div>
            {" "}
            <div className="col reveal">
              {" "}
              <div className="why-grid">
                {" "}
                <div className="wt">
                  <span className="wi">
                    📱
                  </span>
                  {" "}
                  <h2>
                    Zero Equipment
                  </h2>
                  {" "}
                  <p>
                    Your mobile is all you need. No camera investment required.
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="wt">
                  <span className="wi">
                    🎓
                  </span>
                  {" "}
                  <h2>
                    Personal Mentorship
                  </h2>
                  {" "}
                  <p>
                    Max 30 students per batch. Direct mentor access &amp; personal feedback.
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="wt">
                  <span className="wi">
                    💰
                  </span>
                  {" "}
                  <h2>
                    Real Earning
                  </h2>
                  {" "}
                  <p>
                    Content creators earn ₹50K–2L/month. Wedding videographers ₹50K–3L/month.
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="wt">
                  <span className="wi">
                    🤖
                  </span>
                  {" "}
                  <h2>
                    AI Future-Ready
                  </h2>
                  {" "}
                  <p>
                    Only institute in Nellore with AI Video Tools — Higgsfield, Runway, Kling.
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="wt wt-wide">
                  <span className="wi">
                    📜
                  </span>
                  {" "}
                  <h2>
                    Certificate + Portfolio + Real-Time Shoots
                  </h2>
                  {" "}
                  <p>
                    Get certified with a real portfolio — not just theory — to show clients and employers.
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <div className="glow-divider gd-cyan"></div>
      {" "}
      {/* ══════════ CINEMATIC SHOWCASE ══════════ */}
      {" "}
      <section className="section showcase-sec" id="showcase">
        {" "}
        <div className="container">
          {" "}
          <div className="sec-head reveal">
            {" "}
            <div className="eyebrow">
              Portfolio
            </div>
            {" "}
            <h2 className="sh2">
              Cinematic{" "}
              <span className="bt">
                Showcase
              </span>
            </h2>
            {" "}
            <p className="sec-sub">
              Swipe to explore our premium video production and editing projects.
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {/* Horizontal Scroll Container */}
        {" "}
        <div className="showcase-slider-wrap reveal">
          {" "}
          <button className="showcase-btn showcase-prev" aria-label="Previous">
            ←
          </button>
          {" "}
          <button className="showcase-btn showcase-next" aria-label="Next">
            →
          </button>
          {" "}
          <div className="showcase-slider" id="showcaseSlider">
            {" "}
            {/* Video Card 1 */}
            {" "}
            <div className="video-card-wrap">
              {" "}
              <div className="video-card">
                {" "}
                <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DgVFX4KM9CD/" data-instgrm-version="14" style={{ background: "#000", border: "0", margin: "0", padding: "0", width: "100%", minWidth: "100%", maxWidth: "100%" }}>
                  {" "}
                </blockquote>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {/* Video Card 2 */}
            {" "}
            <div className="video-card-wrap">
              {" "}
              <div className="video-card">
                {" "}
                <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/Dgzbo5QhhAq/" data-instgrm-version="14" style={{ background: "#000", border: "0", margin: "0", padding: "0", width: "100%", minWidth: "100%", maxWidth: "100%" }}>
                  {" "}
                </blockquote>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {/* Video Card 3 */}
            {" "}
            <div className="video-card-wrap">
              {" "}
              <div className="video-card">
                {" "}
                <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DYGwUskRRBq/?igsh=MWJxb2tzdjExZjJ3cA==" data-instgrm-version="14" style={{ background: "#000", border: "0", margin: "0", padding: "0", width: "100%", minWidth: "100%", maxWidth: "100%" }}>
                  {" "}
                </blockquote>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {/* Video Card 4 */}
            {" "}
            <div className="video-card-wrap">
              {" "}
              <div className="video-card">
                {" "}
                <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DX_24unP7ru/?igsh=MWZjemhkMDE5OXg1aw==" data-instgrm-version="14" style={{ background: "#000", border: "0", margin: "0", padding: "0", width: "100%", minWidth: "100%", maxWidth: "100%" }}>
                  {" "}
                </blockquote>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="video-card-wrap">
              {" "}
              <div className="video-card">
                {" "}
                <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DflaJL1h3_H/" data-instgrm-version="14" style={{ background: "#000", border: "0", margin: "0", padding: "0", width: "100%", minWidth: "100%", maxWidth: "100%" }}>
                  {" "}
                </blockquote>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {/* Video Card 5 */}
            {" "}
            <div className="video-card-wrap">
              {" "}
              <div className="video-card">
                {" "}
                <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/Dflb35msfHb/" data-instgrm-version="14" style={{ background: "#000", border: "0", margin: "0", padding: "0", width: "100%", minWidth: "100%", maxWidth: "100%" }}>
                  {" "}
                </blockquote>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {/* Swipe hint dots */}
          {" "}
          <div className="showcase-dots" id="showcaseDots"></div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <div className="glow-divider gd-rose"></div>
      {" "}
      {/* ══════════ FOUNDER ══════════ */}
      {" "}
      <section className="section founders-sec" id="founders">
        {" "}
        <div className="container">
          {" "}
          <div className="sec-head reveal">
            {" "}
            <div className="eyebrow">
              Meet The Founder
            </div>
            {" "}
            <h2 className="sh2">
              🚀 Founder of{" "}
              <span className="bt">
                Creative Craft Media
              </span>
            </h2>
            {" "}
            <p className="sec-sub">
              Built on creativity, strategy, and next-gen technology — led by a passionate expert who brings vision, execution, and innovation together.
            </p>
            {" "}
          </div>
          {" "}
          <div className="founder-card reveal">
            {" "}
            <div className="founder-img-wrap">
              {" "}
              <div className="founder-img-frame">
                {" "}
                <img src="founder-hemanth.png" alt="Peta Hemanth Prasad" className="founder-img" />
                {" "}
                <div className="founder-img-glow"></div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="founder-info">
              {" "}
              <h3 className="founder-name">
                Peta Hemanth Prasad
              </h3>
              {" "}
              <div className="founder-role">
                Founder · Marketing &amp; Digital Strategy Expert
              </div>
              {" "}
              <p className="founder-bio">
                Hemanth is the strategic force behind the brand's growth. With deep expertise in marketing and digital strategy, he ensures that creativity meets results.
              </p>
              {" "}
              <div className="founder-spec-label">
                He specializes in
              </div>
              {" "}
              <div className="founder-skills">
                {" "}
                <span>
                  📊 Brand Strategy &amp; Positioning
                </span>
                {" "}
                <span>
                  📱 Social Media Growth &amp; Management
                </span>
                {" "}
                <span>
                  📣 Digital Marketing Campaigns
                </span>
                {" "}
                <span>
                  ⚙️ Business Administration &amp; Scaling
                </span>
                {" "}
              </div>
              {" "}
              <p className="founder-quote">
                His mission is to help brands not just create content — but convert content into impact and revenue.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <div className="glow-divider gd-am"></div>
      {" "}
      {/* ══════════ COURSES ══════════ */}
      {" "}
      <section className="section courses-sec" id="courses">
        {" "}
        <div className="container">
          {" "}
          <div className="sec-head reveal">
            {" "}
            <div className="eyebrow">
              Our Courses
            </div>
            {" "}
            <h2 className="sh2">
              Choose Your{" "}
              <span className="bt">
                Path to Success
              </span>
            </h2>
            {" "}
            <p className="sec-sub">
              Offline Training · Limited Seats · 8 Days Hands-On · Certificate Included
            </p>
            {" "}
          </div>
          {" "}
          <div className="course-grid">
            {" "}
            {/* Course 1 */}
            {" "}
            <div className="cc reveal">
              {" "}
              <div className="cc-bg-glow"></div>
              {" "}
              <div className="cc-num">
                01
              </div>
              {" "}
              <div className="cc-top-bar">
                {" "}
                <div className="cc-icon-wrap">
                  {" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                    {" "}
                    <line x1="7" y1="2" x2="7" y2="22"></line>
                    {" "}
                    <line x1="17" y1="2" x2="17" y2="22"></line>
                    {" "}
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    {" "}
                    <line x1="2" y1="7" x2="7" y2="7"></line>
                    {" "}
                    <line x1="2" y1="17" x2="7" y2="17"></line>
                    {" "}
                    <line x1="17" y1="17" x2="22" y2={"17\\"}></line>
                    {" "}
                    <line x1="17" y1="7" x2="22" y2="7"></line>
                    {" "}
                  </svg>
                  {" "}
                </div>
                {" "}
                <div className="cc-badge">
                  20% OFF
                </div>
                {" "}
              </div>
              {" "}
              <div className="cc-content">
                {" "}
                <h3 className="cc-title">
                  Cinematic Shoot Mastery
                </h3>
                {" "}
                <p className="cc-sub">
                  iPhone Cinematography
                </p>
                {" "}
                <ul className="cc-points">
                  {" "}
                  <li>
                    Pro-level iPhone shooting techniques
                  </li>
                  {" "}
                  <li>
                    Gimbal handling &amp; cinematic transitions
                  </li>
                  {" "}
                  <li>
                    Lighting setup &amp; moodboard creation
                  </li>
                  {" "}
                  <li>
                    Viral reel scripting &amp; storytelling
                  </li>
                  {" "}
                  <li>
                    Live on-location practical sessions
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
              <div className="cc-foot">
                {" "}
                <div className="cc-price-wrap">
                  {" "}
                  <div className="cc-price">
                    <span className="cc-now">
                      ₹9,999
                    </span>
                    <span className="cc-was">
                      ₹11,999
                    </span>
                  </div>
                  {" "}
                  <div className="cc-meta">
                    <span>
                      ⏱ 8 Days
                    </span>
                    <span>
                      📍 Offline
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I'm%20interested%20in%20the%20*Cinematic%20Shoot%20Mastery*%20course." target="_blank" className="cc-enroll">
                  Enroll Now{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    {" "}
                    <polyline points="12 5 19 12 12 19"></polyline>
                    {" "}
                  </svg>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {/* Course 2 */}
            {" "}
            <div className="cc reveal">
              {" "}
              <div className="cc-bg-glow"></div>
              {" "}
              <div className="cc-num">
                02
              </div>
              {" "}
              <div className="cc-top-bar">
                {" "}
                <div className="cc-icon-wrap">
                  {" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <circle cx="6" cy="6" r="3"></circle>
                    {" "}
                    <circle cx="6" cy="18" r="3"></circle>
                    {" "}
                    <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
                    {" "}
                    <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
                    {" "}
                    <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
                    {" "}
                  </svg>
                  {" "}
                </div>
                {" "}
                <div className="cc-badge">
                  20% OFF
                </div>
                {" "}
              </div>
              {" "}
              <div className="cc-content">
                {" "}
                <h3 className="cc-title">
                  Pro-Level Editing Mastery
                </h3>
                {" "}
                <p className="cc-sub">
                  CapCut &amp; Professional Tools
                </p>
                {" "}
                <ul className="cc-points">
                  {" "}
                  <li>
                    Color grading &amp; cinematic effects
                  </li>
                  {" "}
                  <li>
                    Viral reel editing formulas
                  </li>
                  {" "}
                  <li>
                    Beat-synced transitions
                  </li>
                  {" "}
                  <li>
                    YouTube &amp; short-form optimization
                  </li>
                  {" "}
                  <li>
                    Build a professional editing portfolio
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
              <div className="cc-foot">
                {" "}
                <div className="cc-price-wrap">
                  {" "}
                  <div className="cc-price">
                    <span className="cc-now">
                      ₹7,999
                    </span>
                    <span className="cc-was">
                      ₹9,999
                    </span>
                  </div>
                  {" "}
                  <div className="cc-meta">
                    <span>
                      ⏱ 8 Days
                    </span>
                    <span>
                      📍 Offline
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I'm%20interested%20in%20the%20*Pro-Level%20Editing%20Mastery*%20course." target="_blank" className="cc-enroll">
                  Enroll Now{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    {" "}
                    <polyline points="12 5 19 12 12 19"></polyline>
                    {" "}
                  </svg>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {/* Course 3 */}
            {" "}
            <div className="cc reveal">
              {" "}
              <div className="cc-bg-glow"></div>
              {" "}
              <div className="cc-num">
                03
              </div>
              {" "}
              <div className="cc-top-bar">
                {" "}
                <div className="cc-icon-wrap">
                  {" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <path d="M12 2v20"></path>
                    {" "}
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    {" "}
                  </svg>
                  {" "}
                </div>
                {" "}
                <div className="cc-badge">
                  25% OFF
                </div>
                {" "}
              </div>
              {" "}
              <div className="cc-content">
                {" "}
                <h3 className="cc-title">
                  AI Film-Making
                </h3>
                {" "}
                <p className="cc-sub">
                  Future of Content Creation
                </p>
                {" "}
                <ul className="cc-points">
                  {" "}
                  <li>
                    Higgsfield, Runway &amp; Kling AI tools
                  </li>
                  {" "}
                  <li>
                    Text-to-video AI production
                  </li>
                  {" "}
                  <li>
                    AI scripting &amp; prompting mastery
                  </li>
                  {" "}
                  <li>
                    Combine real footage with AI
                  </li>
                  {" "}
                  <li>
                    Build your AI video agency
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
              <div className="cc-foot">
                {" "}
                <div className="cc-price-wrap">
                  {" "}
                  <div className="cc-price">
                    <span className="cc-now">
                      ₹8,999
                    </span>
                    <span className="cc-was">
                      ₹11,999
                    </span>
                  </div>
                  {" "}
                  <div className="cc-meta">
                    <span>
                      ⏱ 8 Days
                    </span>
                    <span>
                      📍 Offline
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I'm%20interested%20in%20the%20*AI%20Film-Making*%20course." target="_blank" className="cc-enroll">
                  Enroll Now{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    {" "}
                    <polyline points="12 5 19 12 12 19"></polyline>
                    {" "}
                  </svg>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {/* Course 4 */}
            {" "}
            <div className="cc reveal">
              {" "}
              <div className="cc-bg-glow"></div>
              {" "}
              <div className="cc-num">
                04
              </div>
              {" "}
              <div className="cc-top-bar">
                {" "}
                <div className="cc-icon-wrap">
                  {" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <path d="M12 20h9"></path>
                    {" "}
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                    {" "}
                  </svg>
                  {" "}
                </div>
                {" "}
                <div className="cc-badge">
                  20% OFF
                </div>
                {" "}
              </div>
              {" "}
              <div className="cc-content">
                {" "}
                <h3 className="cc-title">
                  Canva &amp; Digital Marketing
                </h3>
                {" "}
                <p className="cc-sub">
                  Design. Promote. Earn.
                </p>
                {" "}
                <ul className="cc-points">
                  {" "}
                  <li>
                    Canva design for social media
                  </li>
                  {" "}
                  <li>
                    Logos, banners &amp; branding creatives
                  </li>
                  {" "}
                  <li>
                    Instagram growth strategies
                  </li>
                  {" "}
                  <li>
                    Facebook &amp; Instagram paid ads
                  </li>
                  {" "}
                  <li>
                    Lead generation campaigns
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
              <div className="cc-foot">
                {" "}
                <div className="cc-price-wrap">
                  {" "}
                  <div className="cc-price">
                    <span className="cc-now">
                      ₹6,999
                    </span>
                    <span className="cc-was">
                      ₹8,999
                    </span>
                  </div>
                  {" "}
                  <div className="cc-meta">
                    <span>
                      ⏱ 8 Days
                    </span>
                    <span>
                      📍 Offline
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I'm%20interested%20in%20the%20*Canva%20%26%20Digital%20Marketing*%20course." target="_blank" className="cc-enroll">
                  Enroll Now{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    {" "}
                    <polyline points="12 5 19 12 12 19"></polyline>
                    {" "}
                  </svg>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {/* FLAGSHIP */}
          {" "}
          <div className="flagship-card reveal">
            {" "}
            <div className="fl-bg-glow"></div>
            {" "}
            <div className="fl-ribbon">
              ⭐ Best Value — 40% OFF
            </div>
            {" "}
            <div className="fl-inner">
              {" "}
              <div className="fl-left">
                {" "}
                <div className="fl-num">
                  05
                </div>
                {" "}
                <h3 className="fl-title">
                  The Content Creator Program
                </h3>
                {" "}
                <p className="fl-sub">
                  All 4 Courses + Real-Time Projects Experience
                </p>
                {" "}
                <div className="fl-includes">
                  {" "}
                  <span>
                    ✅ Cinematic Shoot Mastery
                  </span>
                  {" "}
                  <span>
                    ✅ Pro-Level Editing
                  </span>
                  {" "}
                  <span>
                    ✅ AI Film-Making
                  </span>
                  {" "}
                  <span>
                    ✅ Canva &amp; Digital Marketing
                  </span>
                  {" "}
                  <span>
                    ✅ Real-Time Projects
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="fl-right">
                {" "}
                <div className="fl-price">
                  {" "}
                  <div className="fl-now">
                    ₹19,999
                  </div>
                  {" "}
                  <div className="fl-was">
                    ₹34,999
                  </div>
                  {" "}
                </div>
                {" "}
                <p className="fl-desc" style={{ color: "var(--wh3)", fontSize: "14px", marginBottom: "24px", lineHeight: "1.6" }}>
                  Become a complete professional content creator — industry-ready with portfolio, certificate, and real project experience.
                </p>
                {" "}
                <div className="fl-meta">
                  {" "}
                  <span>
                    ⏱ 30 Days
                  </span>
                  {" "}
                  <span>
                    📍 Offline Lab
                  </span>
                  {" "}
                  <span>
                    📜 Master Certificate
                  </span>
                  {" "}
                </div>
                {" "}
                <a href="https://wa.me/919700505046?text=Hi!%20I%20want%20to%20enroll%20in%20the%20flagship%20*Content%20Creator%20Program*%21" target="_blank" className="fl-enroll">
                  🔥 Claim Offer{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    {" "}
                    <polyline points="12 5 19 12 12 19"></polyline>
                    {" "}
                  </svg>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <div className="glow-divider gd-vi"></div>
      {" "}
      {/* ══════════ CTA BAND ══════════ */}
      {" "}
      <div className="cta-band">
        {" "}
        <div className="cta-glow"></div>
        {" "}
        <div className="container cta-inner">
          {" "}
          <div className="cta-txt reveal">
            {" "}
            <h2>
              Turn Your{" "}
              <span className="bt">
                Passion
              </span>
              {" "}Into A
              <br />
              Top-Earning{" "}
              <span className="bt">
                Professional Career!
              </span>
            </h2>
            {" "}
          </div>
          {" "}
          <div className="cta-acts reveal">
            {" "}
            <a href="tel:9700505046" className="btn-vi big">
              📞 Call: 9700505046
            </a>
            {" "}
            <a href="mailto:creativecraftmedia.in@gmail.com" className="btn-ghost">
              📧 Email Us
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      {/* ══════════ CONTACT ══════════ */}
      {" "}
      <section className="section contact-sec" id="contact">
        {" "}
        <div className="container">
          {" "}
          <div className="two-col">
            {" "}
            <div className="col reveal">
              {" "}
              <div className="eyebrow">
                Get In Touch
              </div>
              {" "}
              <h2 className="sh2">
                Enroll Today —
                <br />
                <span className="bt">
                  Limited Seats!
                </span>
              </h2>
              {" "}
              <div className="ci-cards">
                {" "}
                <div className="ci">
                  {" "}
                  <div className="ci-i">
                    📍
                  </div>
                  {" "}
                  <div>
                    <strong>
                      Office
                    </strong>
                    {" "}
                    <p>
                      D.No.26-12-366/1, Sri Guru Towers, 2nd Floor, Beside Hanuman Statue, BV Nagar Mini Bypass Road, Nellore
                    </p>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="ci">
                  {" "}
                  <div className="ci-i">
                    📞
                  </div>
                  {" "}
                  <div>
                    <strong>
                      Phone / WhatsApp
                    </strong>
                    {" "}
                    <p>
                      <a href="tel:9700505046">
                        9700505046
                      </a>
                    </p>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="ci">
                  {" "}
                  <div className="ci-i">
                    📧
                  </div>
                  {" "}
                  <div>
                    <strong>
                      Email
                    </strong>
                    {" "}
                    <p>
                      <a href="mailto:creativecraftmedia.in@gmail.com">
                        creativecraftmedia.in@gmail.com
                      </a>
                    </p>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="ci">
                  {" "}
                  <div className="ci-i">
                    📸
                  </div>
                  {" "}
                  <div>
                    <strong>
                      Instagram
                    </strong>
                    {" "}
                    <p>
                      <a href="https://instagram.com/creativecraftmedia" target="_blank">
                        @creativecraftmedia
                      </a>
                    </p>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="ci">
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="col reveal">
              {" "}
              {/* FORM: sends to WhatsApp */}
              {" "}
              <div className="cform-wrap">
                {" "}
                <form className="cform" id="cForm">
                  {" "}
                  <h3 className="form-title">
                    Send Us a Message
                  </h3>
                  {" "}
                  <div className="frow">
                    {" "}
                    <div className="fg">
                      <label>
                        Name
                      </label>
                      <input type="text" id="fname" placeholder="Full Name" required />
                      {" "}
                    </div>
                    {" "}
                    <div className="fg">
                      <label>
                        Phone
                      </label>
                      <input type="tel" id="fphone" placeholder="WhatsApp Number" required />
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="fg">
                    {" "}
                    <label>
                      Service Interested In
                    </label>
                    {" "}
                    <select id="fservice">
                      <option value="">
                        Select a service
                      </option>
                      <option>
                        Short Reels
                      </option>
                      <option>
                        Cinematic Shoots
                      </option>
                      <option>
                        Walkthrough Videos
                      </option>
                      <option>
                        AI Creatives
                      </option>
                      <option>
                        Meta &amp; Google Ads
                      </option>
                      <option>
                        Social Media Growth
                      </option>
                      <option>
                        Pre-wedding Shoots
                      </option>
                      <option>
                        Couple Reels
                      </option>
                      <option>
                        Special Moments
                      </option>
                      <option>
                        Personal Branding
                      </option>
                      <option>
                        Portfolio Shoots
                      </option>
                      <option>
                        Workshops &amp; Creator Training Labs
                      </option>
                      <option>
                        Brand Promotional Shoots
                      </option>
                    </select>
                    {" "}
                  </div>
                  {" "}
                  <div className="fg">
                    <label>
                      Message
                    </label>
                    <textarea id="fmsg" rows="4" placeholder="Tell us about your goals…" />
                  </div>
                  {" "}
                  <button type="submit" className="btn-vi fw">
                    Send via WhatsApp
                  </button>
                  {" "}
                  <p className="form-note">
                    Clicking will open WhatsApp with your details pre-filled.
                  </p>
                  {" "}
                </form>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      {/* ══════════ FOOTER ══════════ */}
      {" "}
      <footer className="footer">
        {" "}
        <div className="container ft-top">
          {" "}
          <div className="ft-brand">
            {" "}
            <img src="logo.png" alt="Creative Craft Media" className="ft-logo" />
            {" "}
            <p>
              Nellore's First Professional Content Creation &amp; AI Film-Making Creator Training Lab. Turn your Mobile into a Career.
            </p>
            {" "}
            <a href="https://wa.me/919700505046" target="_blank" className="ft-wa">
              💬 WhatsApp Us
            </a>
            {" "}
          </div>
          {" "}
          <div className="ft-cols">
            {" "}
            <div className="ftc">
              {" "}
              <h5>
                Courses
              </h5>
              {" "}
              <a href="#courses">
                Cinematic Shoot Mastery
              </a>
              {" "}
              <a href="#courses">
                Pro-Level Editing Mastery
              </a>
              {" "}
              <a href="#courses">
                AI Film-Making
              </a>
              {" "}
              <a href="#courses">
                Canva &amp; Digital Marketing
              </a>
              {" "}
              <a href="#courses">
                Content Creator Program ⭐
              </a>
              {" "}
            </div>
            {" "}
            <div className="ftc">
              {" "}
              <h5>
                Company
              </h5>
              {" "}
              <a href="#about">
                About Us
              </a>
              {" "}
              <a href="#founders">
                Our Team
              </a>
              {" "}
              <a href="services.html">
                Services
              </a>
              {" "}
              <a href="#contact">
                Contact
              </a>
              {" "}
              <a href="/workshop">
                Student Login 🎓
              </a>
              {" "}
            </div>
            {" "}
            <div className="ftc">
              {" "}
              <h5>
                Contact
              </h5>
              {" "}
              <a href="tel:9700505046">
                📞 9700505046
              </a>
              {" "}
              <a href="mailto:creativecraftmedia.in@gmail.com">
                📧 creativecraftmedia.in@gmail.com
              </a>
              {" "}
              <span className="ft-hours">
                🕒 9AM – 8PM (Sun Holiday)
              </span>
              {" "}
              <h5 style={{ marginTop: "32px" }}>
                Follow Us
              </h5>
              {" "}
              <div className="ft-social">
                {" "}
                <a href="https://instagram.com/creativecraftmedia" target="_blank">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    {" "}
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    {" "}
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    {" "}
                  </svg>
                </a>
                {" "}
                <a href="#" target="_blank">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z">
                      {" "}
                    </path>
                    {" "}
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                    {" "}
                  </svg>
                </a>
                {" "}
                <a href="#" target="_blank" title="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {" "}
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    {" "}
                    <rect x="2" y="9" width="4" height="12"></rect>
                    {" "}
                    <circle cx="4" cy="4" r="2"></circle>
                    {" "}
                  </svg>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {/* BIG LOGO WATERMARK */}
        {" "}
        <div className="ft-big-logo-wrap">
          {" "}
          <div className="ft-big-logo-glow ft-blg-g1"></div>
          {" "}
          <div className="ft-big-logo-glow ft-blg-g2"></div>
          {" "}
          <img src="logo.png" alt="Creative Craft Media" className="ft-big-logo" />
          {" "}
          <div className="ft-big-logo-tagline">
            IMAGINE &nbsp;·&nbsp; CREATE &nbsp;·&nbsp; IMPACT &nbsp;·&nbsp; GROW
          </div>
          {" "}
        </div>
        {" "}
        <div className="ft-btm">
          {" "}
          <div className="container ft-btm-row">
            {" "}
            <span>
              © 2025 Creative Craft Media. All Rights Reserved.
            </span>
            {" "}
            <a href="tel:9700505046" className="ft-enroll">
              LIMITED SEATS — ENROLL NOW
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </footer>
      {" "}
      {" "}
      {/* Particles.js implementation for the exact network background effect */}
      {" "}
      {" "}
      {" "}
      {/* Floating WhatsApp Button */}
      {" "}
      <a href="https://wa.me/919700505046" className="wa-float" target="_blank" aria-label="Chat on WhatsApp">
        {" "}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {" "}
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z">
            {" "}
          </path>
          {" "}
        </svg>
        {" "}
        <span className="wa-dot"></span>
        {" "}
      </a>
      {" "}
      {/* Instagram Embed Script */}
    </>
  );
}
