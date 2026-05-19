function Resume({ education, certifications, involvement, projects, resumeData, activeTab, onTabChange }) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="num">03.</span> Resume
        </div>

        {/* Resume Summary & Download */}
        {resumeData && (
          <div className="resume-header" data-aos="fade-up" data-aos-delay="40" style={{ marginBottom: '40px' }}>
            <p style={{ color: 'var(--muted)', lineHeight: '1.85', marginBottom: '20px' }}>
              {resumeData.summary}
            </p>
            <a
              href={resumeData.link}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              📄 View Resume
            </a>
          </div>
        )}

        <div className="experience-layout" data-aos="fade-up" data-aos-delay="80">
          <div className="tabs">
            <button className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`} type="button" onClick={() => onTabChange('education')}>
              Education
            </button>
            <button className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`} type="button" onClick={() => onTabChange('projects')}>
              Projects
            </button>
            <button className={`tab-btn ${activeTab === 'certification' ? 'active' : ''}`} type="button" onClick={() => onTabChange('certification')}>
              Certifications
            </button>
            <button className={`tab-btn ${activeTab === 'involvement' ? 'active' : ''}`} type="button" onClick={() => onTabChange('involvement')}>
              Experience
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'education' && (
              <div className="tab-panel">
                {education.map((item) => (
                  <div key={item.degree}>
                    <p className="exp-title">{item.degree} <span>@ {item.institution}</span></p>
                    <p className="exp-date">{item.duration}</p>
                    <ul>
                      {item.highlights.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="tab-panel">
                {projects && projects.map((proj) => (
                  <div key={proj.title} className="proj-card tilt-card" style={{ marginBottom: '20px' }}>
                    <div className="proj-header">
                      <span className="proj-folder">📁</span>
                      <div className="proj-links">
                        {proj.github && <a href={proj.github} target="_blank" rel="noreferrer">GitHub</a>}
                        {proj.live && <a href={proj.live} target="_blank" rel="noreferrer">Live</a>}
                      </div>
                    </div>
                    <h3>{proj.title}</h3>
                    <p>{proj.description}</p>
                    <div className="proj-tags">
                      {proj.tech.map((t) => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'certification' && (
              <div className="tab-panel">
                {certifications.map((cert) => (
                  <div key={cert.title} className="cert-card tilt-card">
                    <h4>{cert.icon} {cert.title}</h4>
                    <p>{cert.description}</p>
                    <a href={cert.certificateLink} target="_blank" rel="noreferrer" className="cert-link">📄 View Certificate</a>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'involvement' && (
              <div className="tab-panel">
                {involvement.map((item) => (
                  <div key={item.role}>
                    <p className="exp-title">{item.role} <span>@ {item.org}</span></p>
                    <p className="exp-date">{item.duration}</p>
                    <ul>
                      {item.responsibilities.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;