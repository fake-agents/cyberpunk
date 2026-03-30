import React from 'react';

const App = () => {
  return (
    <div className="app-container">
      <div className="scanline-overlay"></div>

      <nav className="navbar">
        <div className="nav-container">
          <a href="#hero" className="nav-logo-brand">
            <img src="/nexagen_logo.png" alt="NEXAGEN Logo" className="brand-logo-img" />
            <span className="brand-text">NEXAGEN</span>
          </a>
          <ul className="nav-links">
            <li><a href="#hero" className="nav-link">HOME</a></li>
            <li><a href="#services" className="nav-link">SERVICES</a></li>
            <li><a href="#vault" className="nav-link">VAULT</a></li>
            <li><a href="#industries" className="nav-link">INDUSTRIES</a></li>
            <li><a href="#about" className="nav-link">ABOUT</a></li>
            <li><a href="#contact" className="nav-link">CONTACT</a></li>
            <li><a href="#contact" className="nav-cta-btn">[ DEPLOY NOW ]</a></li>
          </ul>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════
          HERO SECTION — Cyberpunk City + CTA
          ═══════════════════════════════════════════ */}
      <section className="hero-monolith" id="hero">
        <div className="tower-glow"></div>
        {/* Centered text overlay */}
        <div className="hero-content">
          <h1 className="hero-headline">
            YOUR DATA<br />
            <span className="hero-headline-accent">YOUR FORTRESS</span>
          </h1>
          <p className="hero-subtitle">
            Deploy private AI models — Chat, RAG, Image, Video & more — on your
            own hardware. Secured end-to-end with <span className="text-underline">WireGuard VPN encryption</span>.
            No data leaves your network. Ever.
          </p>
          <a href="#contact" className="hero-cta">[ GET STARTED ]</a>
          <div className="hero-terminal-line">
          </div>
        </div>


      </section>

      {/* ═══════════════════════════════════════════
          SERVICES SECTION — 6 Card Grid
          ═══════════════════════════════════════════ */}
      <section className="services" id="services">
        <div className="section-container">
          <header className="section-header">
            <span className="section-tag">// CORE_PROTOCOLS</span>
            <h2 className="section-title">SYSTEM <span className="title-accent">CAPABILITIES</span></h2>
            <p className="section-intro">
              Deploy sovereign AI infrastructure on your own hardware. Each module runs locally, encrypted end-to-end. No data ever touches third-party servers.
            </p>
          </header>

          <div className="services-grid services-grid-6">
            <div className="service-card">
              <div className="card-corner card-corner-tl"></div>
              <div className="card-corner card-corner-br"></div>
              <div className="card-label">[CHAT]</div>
              <div className="card-icon-wrapper"><span className="card-icon">⚡</span></div>
              <h3 className="card-title">Chat AI</h3>
              <p className="card-desc">
                ChatGPT-class LLMs running locally. Private conversations that never leave your firewall. Summarize, brainstorm, and analyze without exposure.
              </p>
            </div>

            <div className="service-card">
              <div className="card-corner card-corner-tl"></div>
              <div className="card-corner card-corner-br"></div>
              <div className="card-label">[RAG]</div>
              <div className="card-icon-wrapper"><span className="card-icon">◈</span></div>
              <h3 className="card-title">RAG Pipeline</h3>
              <p className="card-desc">
                Retrieval-Augmented Generation over your private documents. Query internal databases, contracts, and research with zero data leakage.
              </p>
            </div>

            <div className="service-card">
              <div className="card-corner card-corner-tl"></div>
              <div className="card-corner card-corner-br"></div>
              <div className="card-label">[IMAGE]</div>
              <div className="card-icon-wrapper"><span className="card-icon">✦</span></div>
              <h3 className="card-title">Image Generation</h3>
              <p className="card-desc">
                On-premise Stable Diffusion and FLUX models for content creation. Your prompts and outputs stay behind your firewall.
              </p>
            </div>

            <div className="service-card">
              <div className="card-corner card-corner-tl"></div>
              <div className="card-corner card-corner-br"></div>
              <div className="card-label">[VIDEO]</div>
              <div className="card-icon-wrapper"><span className="card-icon">▶</span></div>
              <h3 className="card-title">Video Generation</h3>
              <p className="card-desc">
                Local video AI models for content creation, editing, and synthesis. Your footage and prompts stay behind your firewall.
              </p>
            </div>

            <div className="service-card">
              <div className="card-corner card-corner-tl"></div>
              <div className="card-corner card-corner-br"></div>
              <div className="card-label">[CODE]</div>
              <div className="card-icon-wrapper"><span className="card-icon">&lt;/&gt;</span></div>
              <h3 className="card-title">Code Assistant</h3>
              <p className="card-desc">
                Private Copilot-style code completion and generation. Your codebase never trains a third-party model. Total IP protection.
              </p>
            </div>

            <div className="service-card">
              <div className="card-corner card-corner-tl"></div>
              <div className="card-corner card-corner-br"></div>
              <div className="card-label">[CUSTOM]</div>
              <div className="card-icon-wrapper"><span className="card-icon">+</span></div>
              <h3 className="card-title">Custom Solutions</h3>
              <p className="card-desc">
                Need something specific? We build and deploy bespoke AI pipelines tailored to your workflow, all running on your hardware.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          DIGITAL VAULT SECTION
          ═══════════════════════════════════════════ */}
      <section className="vault-section" id="vault">
        <div className="section-container">
          <div className="vault-grid">
            {/* Left: Tunnel Diagram */}
            <div className="vault-diagram">
              <div className="tunnel-visual">
                <div className="tunnel-node client-node">
                  <span className="node-label">CLIENT</span>
                </div>
                <div className="tunnel-line">
                  <span className="tunnel-text">WIREGUARD_TUNNEL_ENCRYPTED</span>
                  <div className="tunnel-dots"></div>
                  <div className="tunnel-lock">🔒</div>
                </div>
                <div className="tunnel-node vault-node">
                  <span className="node-label">VAULT</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="vault-content">
              <span className="section-tag">// SECTION_01: DIGITAL_VAULT</span>
              <h2 className="vault-title">Your own private<br />internet.</h2>
              <p className="vault-text">
                We orchestrate a kernel-level mesh network that wraps your AI in an unbreakable shell. Access your models from anywhere in the world as if you were sitting in the server room.
              </p>
              <div className="vault-tech-badges">
                <span className="tech-badge">AES-256</span>
                <span className="tech-separator">•</span>
                <span className="tech-badge">WireGuard</span>
                <span className="tech-separator">•</span>
                <span className="tech-badge">Zero-Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ═══════════════════════════════════════════
          INDUSTRIES / USE CASES
          ═══════════════════════════════════════════ */}
      <section className="industries-section" id="industries">
        <div className="section-container">
          <header className="section-header">
            <span className="section-tag">// DEPLOYMENT_ZONES</span>
            <h2 className="section-title">INDUSTRY <span className="title-accent">ACCESS</span></h2>
            <p className="section-intro">
              Purpose-built AI deployments for regulated industries where data sovereignty isn't optional — it's the law.
            </p>
          </header>

          <div className="industry-grid">
            <div className="industry-card">
              <div className="industry-icon">⚖</div>
              <h3 className="industry-title">Litigation Shield</h3>
              <p className="industry-desc">Legal document analysis, contract review, and case research — all within your firm's walls. Attorney-client privilege, digitally enforced.</p>
              <span className="industry-tag">LEGAL</span>
            </div>
            <div className="industry-card">
              <div className="industry-icon">🏥</div>
              <h3 className="industry-title">Clinical Vault</h3>
              <p className="industry-desc">Summarize patient records, assist diagnostics, and process medical imaging on-site. Full HIPAA compliance without cloud exposure.</p>
              <span className="industry-tag">MEDICAL</span>
            </div>
            <div className="industry-card">
              <div className="industry-icon">📊</div>
              <h3 className="industry-title">Trading Intelligence</h3>
              <p className="industry-desc">Real-time market analysis, risk modeling, and quantitative research running on dedicated hardware. Your alpha stays yours.</p>
              <span className="industry-tag">FINANCE</span>
            </div>
            <div className="industry-card">
              <div className="industry-icon">🔬</div>
              <h3 className="industry-title">IP Fortress</h3>
              <p className="industry-desc">Protect trade secrets, R&D data, and proprietary designs. AI-assisted engineering that never phones home.</p>
              <span className="industry-tag">ENGINEERING</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ABOUT SECTION
          ═══════════════════════════════════════════ */}
      <section className="about" id="about">
        <div className="about-bg-lines"></div>
        <div className="section-container">
          <div className="about-grid">
            <div className="about-content">
              <header className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                <span className="section-tag">// IDENTITY</span>
                <h2 className="section-title">WHO WE <span className="title-accent">ARE</span></h2>
              </header>
              <p className="about-text">
                NEXAGEN is not just a technology provider; we are the architects of the new digital frontier. Born in the neon-lit shadows of the decentralized web, we build systems that endure.
              </p>
              <p className="about-text">
                We believe in <span className="text-accent">open architecture, unrestricted data flow, and hardware sovereignty</span>. Our systems currently power everything from underground research facilities to global banking networks.
              </p>
              <p className="about-manifesto">
                "Your data is your competitive advantage — stop handing it to the cloud. We deploy private AI on your hardware, encrypted end-to-end with WireGuard VPN."
              </p>
            </div>

            <div className="about-features">
              <div className="feature-item">
                <span className="mod-icon">[+]</span> ZERO_DAY_RESPONSE
              </div>
              <div className="feature-item">
                <span className="mod-icon">[+]</span> DECENTRALIZED_NODES
              </div>
              <div className="feature-item">
                <span className="mod-icon">[+]</span> HARDWARE_AGNOSTIC
              </div>
              <div className="feature-item">
                <span className="mod-icon">[+]</span> END_TO_END_ENCRYPTED
              </div>
              <div className="feature-item">
                <span className="mod-icon">[+]</span> OPEN_SOURCE_CORE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CONTACT / DEPLOY SECTION
          ═══════════════════════════════════════════ */}
      <section className="deploy-section" id="contact">
        <div className="section-container">
          <header className="section-header">
            <span className="section-tag">// TRANSMISSION</span>
            <h2 className="section-title">DEPLOY YOUR <span className="title-accent">VAULT</span></h2>
            <p className="section-intro">
              Ready to take control of your AI infrastructure? Send a transmission and we'll architect your sovereign deployment.
            </p>
          </header>

          <form className="deploy-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">NAME_</label>
                <input type="text" className="form-input" placeholder="your_name" />
              </div>
              <div className="form-group">
                <label className="form-label">EMAIL_</label>
                <input type="email" className="form-input" placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">SERVICES_REQUIRED_</label>
              <div className="form-checkboxes">
                <label className="form-checkbox"><input type="checkbox" /> Chat AI</label>
                <label className="form-checkbox"><input type="checkbox" /> RAG</label>
                <label className="form-checkbox"><input type="checkbox" /> Image Gen</label>
                <label className="form-checkbox"><input type="checkbox" /> Video Gen</label>
                <label className="form-checkbox"><input type="checkbox" /> VPN Gateway</label>
                <label className="form-checkbox"><input type="checkbox" /> Custom</label>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">MESSAGE_</label>
              <textarea className="form-input form-textarea" placeholder="describe_your_requirements..." rows={4}></textarea>
            </div>
            <button type="submit" className="form-submit">[ SEND TRANSMISSION ]</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div>
              <h3 className="footer-logo">[NEXAGEN]</h3>
              <p className="footer-tagline">Your data is your competitive advantage — stop handing it to the cloud.</p>
            </div>
            <div>
              <h4 className="footer-heading">PROTOCOLS</h4>
              <ul className="footer-links">
                <li><a href="#">Security</a></li>
                <li><a href="#">Architecture</a></li>
                <li><a href="#">API Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">COMM.LINKS</h4>
              <ul className="footer-social">
                <li><a href="#" className="social-link">TW</a></li>
                <li><a href="#" className="social-link">DC</a></li>
                <li><a href="#" className="social-link">GH</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-line"></div>
            <p className="footer-copy">© 2077 <span className="copy-accent">NEXAGEN</span> Systems. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
