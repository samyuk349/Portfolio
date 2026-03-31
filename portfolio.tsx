import { useEffect } from "react";

export default function Portfolio() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --cream: #faf6f0;
          --warm-white: #fff9f2;
          --ink: #1a1208;
          --terracotta: #c4603a;
          --terracotta-light: #e8916e;
          --sage: #7a9e7e;
          --gold: #c9973f;
          --muted: #8a7e6e;
          --border: #e8ddd0;
        }

        html { scroll-behavior: smooth; }

        body {
          font-family: 'DM Sans', sans-serif;
          background-color: var(--cream);
          color: var(--ink);
          overflow-x: hidden;
        }

        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.4rem 5vw;
          background: rgba(250, 246, 240, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }

        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          color: var(--ink);
          text-decoration: none;
          letter-spacing: 0.02em;
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
          list-style: none;
        }

        .nav-links a {
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          text-decoration: none;
          transition: color 0.2s;
        }

        .nav-links a:hover { color: var(--terracotta); }

        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 100px 5vw 4rem;
          gap: 1.8rem;
        }

        .hero-photo {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center top;
          border: 4px solid var(--terracotta);
          box-shadow: 0 12px 40px rgba(196,96,58,0.22);
        }

        .hero-eyebrow {
          display: inline-block;
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 1rem;
          padding: 0.35rem 0.9rem;
          border: 1px solid var(--terracotta);
          border-radius: 100px;
        }

        .hero-name {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.6rem, 6vw, 5rem);
          line-height: 1.08;
          color: var(--ink);
          margin-bottom: 0.4rem;
        }

        .hero-title {
          font-size: 1rem;
          font-weight: 300;
          color: var(--muted);
          letter-spacing: 0.08em;
          margin-bottom: 1.2rem;
        }

        .hero-desc {
          font-size: 1rem;
          line-height: 1.75;
          color: #4a3f30;
          max-width: 520px;
          margin: 0 auto 2rem;
        }

        .hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: var(--terracotta);
          color: #fff;
          padding: 0.85rem 2rem;
          border-radius: 100px;
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          transition: background 0.25s, transform 0.2s;
        }

        .hero-cta:hover { background: var(--terracotta-light); transform: translateY(-2px); }

        section { padding: 6rem 5vw; }

        .section-label {
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 0.6rem;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          line-height: 1.2;
          margin-bottom: 3rem;
          color: var(--ink);
        }

        .about { background: var(--warm-white); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }

        .about-grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 5rem; align-items: start; }

        .about-stat-block { display: flex; flex-direction: column; gap: 2rem; }

        .stat { border-left: 3px solid var(--terracotta); padding-left: 1.2rem; }

        .stat-number { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: var(--terracotta); line-height: 1; }

        .stat-label { font-size: 0.83rem; color: var(--muted); margin-top: 0.2rem; }

        .about-text p { font-size: 1rem; line-height: 1.85; color: #4a3f30; margin-bottom: 1.2rem; }

        .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.2rem; }

        .skill-pill {
          background: var(--warm-white);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 1.2rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 0.9rem;
          font-weight: 500;
          transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
        }

        .skill-pill:hover { border-color: var(--terracotta); transform: translateY(-3px); box-shadow: 0 8px 24px rgba(196,96,58,0.1); }

        .experience { background: var(--ink); color: var(--cream); }
        .experience .section-label { color: var(--terracotta-light); }
        .experience .section-title { color: var(--cream); }

        .exp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }

        .exp-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 1.2rem;
          padding: 2rem;
          transition: background 0.25s, transform 0.2s;
        }

        .exp-card:hover { background: rgba(255,255,255,0.08); transform: translateY(-3px); }

        .exp-tag { font-size: 0.72rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--terracotta-light); margin-bottom: 0.8rem; }

        .exp-card h3 { font-family: 'Playfair Display', serif; font-size: 1.25rem; color: var(--cream); margin-bottom: 0.6rem; }

        .exp-card p { font-size: 0.88rem; color: rgba(250,246,240,0.55); line-height: 1.7; }

        .work { border-top: 1px solid var(--border); }

        .work-feature {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          background: var(--warm-white);
          border: 1px solid var(--border);
          border-radius: 2rem;
          padding: 3rem;
        }

        .work-mock {
          aspect-ratio: 9/16;
          max-height: 420px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
        }

        .work-mock-logo-wrap {
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 4px solid var(--terracotta);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .work-mock-logo { width: 118%; height: 118%; object-fit: cover; display: block; }

        .work-mock-handle { font-size: 0.9rem; color: var(--muted); font-weight: 500; letter-spacing: 0.05em; }

        .work-info h3 { font-family: 'Playfair Display', serif; font-size: 1.9rem; margin-bottom: 1rem; }
        .work-info p { font-size: 0.95rem; line-height: 1.8; color: #4a3f30; margin-bottom: 1.5rem; }

        .work-link { display: inline-flex; align-items: center; gap: 0.5rem; color: var(--terracotta); font-weight: 500; font-size: 0.88rem; text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s; }
        .work-link:hover { border-color: var(--terracotta); }

        .work-gallery { margin-top: 3rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }

        .work-gallery-item { border-radius: 1.2rem; overflow: hidden; aspect-ratio: 1/1; box-shadow: 0 4px 16px rgba(100,60,20,0.1); transition: transform 0.25s, box-shadow 0.25s; }
        .work-gallery-item:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(100,60,20,0.18); }
        .work-gallery-item img { width: 100%; height: 100%; object-fit: cover; display: block; }

        .education { background: var(--warm-white); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }

        .edu-card { background: var(--cream); border: 1px solid var(--border); border-radius: 1.5rem; padding: 2.5rem; display: grid; grid-template-columns: auto 1fr; gap: 2rem; align-items: center; max-width: 700px; }

        .edu-year { font-family: 'Playfair Display', serif; font-size: 3rem; color: #b0a090; line-height: 1; writing-mode: vertical-rl; text-orientation: mixed; transform: rotate(180deg); }

        .edu-info h3 { font-family: 'Playfair Display', serif; font-size: 1.4rem; margin-bottom: 0.3rem; }
        .edu-inst { color: var(--muted); font-size: 0.9rem; margin-bottom: 0.5rem; }
        .edu-badge { display: inline-block; background: rgba(196,96,58,0.1); color: var(--terracotta); font-size: 0.75rem; padding: 0.25rem 0.75rem; border-radius: 100px; letter-spacing: 0.06em; }

        .contact { background: linear-gradient(135deg, #1a1208 0%, #2e1e0a 100%); color: var(--cream); text-align: center; }
        .contact .section-label { color: var(--terracotta-light); }
        .contact .section-title { color: var(--cream); margin-bottom: 1.5rem; }

        .contact-sub { font-size: 1rem; color: rgba(250,246,240,0.55); max-width: 440px; margin: 0 auto 3rem; line-height: 1.75; }

        .contact-links { display: flex; gap: 1.2rem; justify-content: center; flex-wrap: wrap; }

        .contact-btn { display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.85rem 1.8rem; border-radius: 100px; font-size: 0.85rem; font-weight: 500; text-decoration: none; transition: transform 0.2s, opacity 0.2s; }
        .contact-btn:hover { transform: translateY(-2px); opacity: 0.9; }
        .contact-btn.primary { background: var(--terracotta); color: #fff; }
        .contact-btn.outline { border: 1px solid rgba(255,255,255,0.2); color: var(--cream); }

        footer { text-align: center; padding: 1.8rem; font-size: 0.78rem; color: var(--muted); border-top: 1px solid var(--border); }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }

        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        @media (max-width: 768px) {
          .about-grid, .exp-grid, .work-feature { grid-template-columns: 1fr; }
          .nav-links { display: none; }
          .work-gallery { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      <nav>
        <a href="#" className="nav-logo">Vaibhavi Chordia</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">
        <img className="hero-photo" src="YOUR_PROFILE_PHOTO_URL" alt="Vaibhavi Chordia" />
        <div>
          <span className="hero-eyebrow">Portfolio</span>
          <h1 className="hero-name">Vaibhavi Chordia</h1>
          <p className="hero-title">Mass Communication Student &amp; Content Creator</p>
          <p className="hero-desc">Crafting compelling narratives and building communities through storytelling, digital content, and strategic communication. Based in Ahmedabad, Gujarat.</p>
          <a href="#about" className="hero-cta">Let's Connect ↓</a>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-grid">
          <div className="about-stat-block">
            <div className="section-label">About Me</div>
            <div className="stat"><div className="stat-number">2+</div><div className="stat-label">Years of Content Creation</div></div>
            <div className="stat"><div className="stat-number">2</div><div className="stat-label">Platforms Managed (Instagram &amp; YouTube)</div></div>
            <div className="stat"><div className="stat-number">NGO</div><div className="stat-label">Social Media Experience</div></div>
          </div>
          <div className="about-text">
            <h2 className="section-title">Story behind <em style={{fontFamily:"'Playfair Display',serif",color:"var(--terracotta)"}}>the creator</em></h2>
            <p>I'm a Mass Communication student at Karnavati University with a deep passion for storytelling — whether it's a beautifully plated dish on camera or an impactful social media campaign for a cause that matters.</p>
            <p>From running a food content page called <strong>@food_on_the_fork</strong> to creating awareness content for an NGO, I bring creativity, strategy, and genuine enthusiasm to every piece of content I make.</p>
            <p>I'm currently looking for opportunities where I can grow as a communicator, collaborate with passionate teams, and make content that connects.</p>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="section-label">What I bring</div>
        <h2 className="section-title">Skills &amp; Strengths</h2>
        <div className="skills-grid">
          <div className="skill-pill">📱 Social Media Management</div>
          <div className="skill-pill">✍️ Content Creation</div>
          <div className="skill-pill">📣 Digital Marketing</div>
          <div className="skill-pill">🗣️ Communication</div>
          <div className="skill-pill">🧩 Problem Solving</div>
          <div className="skill-pill">⏱️ Time Management</div>
          <div className="skill-pill">🤝 Teamwork</div>
          <div className="skill-pill">🌟 Leadership</div>
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="section-label">What I've done</div>
        <h2 className="section-title">Experience</h2>
        <div className="exp-grid">
          <div className="exp-card">
            <div className="exp-tag">NGO · Social Media</div>
            <h3>Social Media Content Creator</h3>
            <p>Created and managed social media content for an NGO, developing impactful communication that raised awareness and engaged communities around meaningful causes.</p>
          </div>
          <div className="exp-card">
            <div className="exp-tag">Instagram · YouTube · Food</div>
            <h3>Food Page Manager — @food_on_the_fork</h3>
            <p>Built and managed a food content page across Instagram and YouTube — from ideation and photography to editing, publishing, and growing an engaged audience of food lovers.</p>
          </div>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-label">Featured Project</div>
        <h2 className="section-title">Content I Create</h2>
        <div className="work-feature">
          <div className="work-mock">
            <div className="work-mock-logo-wrap">
              <img src="YOUR_LOGO_URL" alt="Food on the Fork logo" className="work-mock-logo" />
            </div>
            <div className="work-mock-handle">@food_on_the_fork</div>
          </div>
          <div className="work-info">
            <h3>A curated food content experience</h3>
            <p><strong>food_on_the_fork</strong> is a passion project where food meets storytelling.</p>
            <p>From local Ahmedabad street food to elaborate home-cooked meals — the page celebrates every kind of food story worth telling.</p>
            <a href="https://www.instagram.com/food_on_the_fork" target="_blank" rel="noreferrer" className="work-link">View on Instagram →</a>
          </div>
        </div>
        <div className="work-gallery">
          <div className="work-gallery-item"><img src="YOUR_FOOD1_URL" alt="Food 1" /></div>
          <div className="work-gallery-item"><img src="YOUR_FOOD2_URL" alt="Food 2" /></div>
          <div className="work-gallery-item"><img src="YOUR_FOOD3_URL" alt="Food 3" /></div>
          <div className="work-gallery-item"><img src="YOUR_FOOD4_URL" alt="Food 4" /></div>
        </div>
      </section>

      <section className="education" id="education">
        <div className="section-label">Academic Background</div>
        <h2 className="section-title">Education</h2>
        <div className="edu-card">
          <div className="edu-year">2024–27</div>
          <div className="edu-info">
            <h3>Bachelor in Mass Communication</h3>
            <div className="edu-inst">Karnavati University, Ahmedabad</div>
            <span className="edu-badge">Currently Pursuing</span>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="section-label">Say Hello</div>
        <h2 className="section-title">Let's work together</h2>
        <p className="contact-sub">Whether it's a collaboration, internship, or just a conversation about content — my inbox is always open.</p>
        <div className="contact-links">
          <a href="mailto:vaibhavichordia12@gmail.com" className="contact-btn primary">✉️ vaibhavichordia12@gmail.com</a>
          <a href="tel:9408021500" className="contact-btn outline">📞 9408021500</a>
          <a href="https://www.instagram.com/food_on_the_fork" target="_blank" rel="noreferrer" className="contact-btn outline">📸 @food_on_the_fork</a>
          <a href="https://www.linkedin.com/in/vaibhavi-chordia-2358a8376" target="_blank" rel="noreferrer" className="contact-btn outline">💼 LinkedIn</a>
        </div>
      </section>

      <footer>© 2026 Vaibhavi Chordia. All rights reserved.</footer>
    </>
  );
}
