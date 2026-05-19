import profileImage from '../assets/img/jyoti.jpg.jpeg';
import { portfolioData } from '../data';

function About({ aboutImageRef, imageBorderRef }) {
  const { personal, skills } = portfolioData;

  return (
    <section id="about" className="section" data-aos="fade-up">
      <div className="container">
        <div className="section-title">
          <span className="num">01.</span> About Me
        </div>

        <div className="row align-items-center gy-4">
          <div className="col-lg-4">
            <div className="about-image" data-aos="fade-right" ref={aboutImageRef}>
              <img src={profileImage} alt="Jyoti Judal" />
              <div className="image-frame" ref={imageBorderRef} />
            </div>
          </div>

          <div className="col-lg-8">
            <div className="about-copy">
              <h3 style={{ fontFamily: "'Syne', sans-serif", color: 'var(--text)', fontSize: '22px', marginBottom: '18px' }}>
                {personal.aboutSubtitle}
              </h3>

              {personal.aboutHighlights && personal.aboutHighlights.map((highlight, idx) => (
                <p key={idx} style={{ color: 'var(--muted)', lineHeight: '1.85', marginBottom: '12px' }}>
                  <span style={{ color: 'var(--teal)', marginRight: '8px' }}>❄</span>
                  {highlight}
                </p>
              ))}

              {/* Personal Details Grid */}
              <div className="about-details" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px 24px', marginTop: '24px', marginBottom: '24px' }}>
                <div style={{ color: 'var(--muted)', fontSize: '14px' }}>
                  <strong style={{ color: 'var(--text-soft)' }}>Email:</strong>{' '}
                  <a href={`mailto:${personal.details.email}`} style={{ color: 'var(--teal)' }}>{personal.details.email}</a>
                </div>
                <div style={{ color: 'var(--muted)', fontSize: '14px' }}>
                  <strong style={{ color: 'var(--text-soft)' }}>Degree:</strong> {personal.details.degree}
                </div>
                <div style={{ color: 'var(--muted)', fontSize: '14px' }}>
                  <strong style={{ color: 'var(--text-soft)' }}>Github:</strong>{' '}
                  <a href={personal.details.github} target="_blank" rel="noreferrer" style={{ color: 'var(--teal)' }}>Github Profile</a>
                </div>
                <div style={{ color: 'var(--muted)', fontSize: '14px' }}>
                  <strong style={{ color: 'var(--text-soft)' }}>City:</strong> {personal.details.city}
                </div>
              </div>


            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
