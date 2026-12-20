import "./App.css";

function App() {
  return (
    <div className="website">
      <nav className="navbar">
        <a href="#" className="logo">RAGHUNATH<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#career">Career</a>
          <a href="#projects">Projects</a>
          <a href="#travel">Travel</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              DATA · TECHNOLOGY · CREATIVITY · ADVENTURE
            </p>

           <h1 className="hero-title">
             Hello, I'm
             <span>Raghunath Padhy (Raj).</span>
           </h1>

            <h2>
              Curious Mind.<br />
              Creative Soul.<br />
              <span>Endless Explorer.</span>
            </h2>

            <p className="description">
              Aspiring Data Analyst & AI Enthusiast.
              Passionate about technology, photography,
              travelling and discovering new possibilities.
            </p>

            <div className="hero-buttons">
              <a href="#about" className="primary-btn">
                Explore My World ↗
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <p className="skills">
              EXCEL · SQL · PYTHON · POWER BI
            </p>
          </div>

          <div className="photo-frame">
            <img
  src="/images/raj-profile.png"
  alt="Raj - Personal Portfolio"
  className="profile-photo"
/>
          </div>
        </section>

        <section className="about" id="about">
          <p className="eyebrow">01 — GET TO KNOW ME</p>
          <h2>
            A little about{"\u00A0"} 
            <span>Raghunath Padhy (Raj).</span>
          </h2> 
          <h3>
            Curious by nature.<br />
            <span>Ambitious by choice.</span>
          </h3>
          <p>
            I am a Computer Science graduate exploring the
            world of data analytics, technology and creativity.
            I believe in continuous learning, meaningful
            experiences and exploring the world.
          </p>
        </section>

      <section className="about" id="career">
  <p className="eyebrow">02 — MY JOURNEY</p>

  <h2>
    Learning. Growing. <span>Building.</span>
  </h2>

  <p className="career-intro">
    Every step is a part of my journey towards
    becoming a skilled professional in technology
    and data analytics.
  </p>

  <div className="career-item">
    <span className="career-year">EDUCATION</span>
    <h3>B.Tech — Computer Science & Engineering</h3>
    <p>GITA Autonomous College</p>
    <span className="career-status">Graduate</span>
  </div>

  <div className="career-item">
    <span className="career-year">PROFESSIONAL TRAINING</span>
    <h3>Data Analyst Course</h3>
    <p>DataMites — Bhubaneswar</p>
    <span className="career-status">Currently Pursuing</span>
    <p className="career-description">
      Developing practical skills in Excel, SQL,
      Python, Power BI and data analytics.
    </p>
  </div>
</section>
<section className="skills-section" id="skills">
  <p className="eyebrow">03 — WHAT I WORK WITH</p>

  <h2>
    Skills & <span>Technologies.</span>
  </h2>

  <p className="skills-intro">
    Building my technical foundation and developing
    practical skills in data analytics.
  </p>

  <div className="skills-grid">
    <div className="skill-card">
      <span>01</span>
      <h3>Microsoft Excel</h3>
      <p>Data cleaning, formulas and spreadsheets</p>
    </div>

    <div className="skill-card">
      <span>02</span>
      <h3>SQL</h3>
      <p>Queries, filtering and data management</p>
    </div>

    <div className="skill-card">
      <span>03</span>
      <h3>Python</h3>
      <p>Programming and data analysis fundamentals</p>
    </div>

    <div className="skill-card">
      <span>04</span>
      <h3>Power BI</h3>
      <p>Data visualization and dashboards</p>
    </div>
  </div>
</section>
<section className="projects-section" id="projects">
  <p className="eyebrow">04 — MY WORK</p>

  <h2>
    Projects & <span>Experiments.</span>
  </h2>

  <p className="projects-intro">
    Turning knowledge into practical work,
    one project at a time.
  </p>

  <div className="projects-grid">
    <div className="project-card">
      <span className="project-number">01 — DATA ANALYTICS</span>

      <h3>Retail Sales Analysis Dashboard</h3>

      <p>
        Analysed retail sales performance across
        product categories, regions, payment methods
        and sales representatives using Microsoft Excel.
      </p>

      <div className="project-tags">
        <span>Excel</span>
        <span>PivotTables</span>
        <span>Data Analysis</span>
      </div>

      <a
        href="https://github.com/rpadhi11042004-cpu/retail-sales-analysis"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Project on GitHub ↗
      </a>
    </div>
  </div>
</section>

        <section className="about" id="travel">
          <p className="eyebrow">05 — MY WORLD</p>
          <h2>Born to <span>explore.</span></h2>
          <p>
            Travel, photography, nature, mountains and
            unforgettable experiences inspire me.
          </p>
        </section>

        <section className="about" id="contact">
  <p className="eyebrow">06 — LET'S CONNECT</p>
  <h2>Let's create something <span>meaningful.</span></h2>
  <p>Find me on my professional and creative platforms.</p>

  <div className="social-links">
    <a
      href="https://www.linkedin.com/in/raghunathpadhy2004/"
      target="_blank"
      rel="noopener noreferrer"
    >
      LinkedIn ↗
    </a>

    <a
      href="https://github.com/rpadhi11042004-cpu"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub ↗
    </a>

    <a
      href="https://www.instagram.com/raghunath__padhy_/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Instagram ↗
    </a>
  </div>
</section>
      </main>

      <footer>
        <a href="#" className="logo">RAGHUNATH<span>.</span></a>
        <p>© 2026 Raghunath. Crafted with curiosity.</p>
      </footer>
    </div>
  );
}

export default App;