import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import Typed from 'typed.js';
import { portfolioData } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import './index.css';

function App() {
  const typedRef = useRef(null);
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const canvasRef = useRef(null);
  const aboutImageRef = useRef(null);
  const imageBorderRef = useRef(null);
  const [activeTab, setActiveTab] = useState('education');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out',
      once: true,
      offset: 80,
    });
  }, []);

  useEffect(() => {
    if (loading) return;
    if (typedRef.current) {
      const typed = new Typed(typedRef.current, {
        strings: portfolioData.personal.roles.map(role => `${role}.`),
        typeSpeed: 80,
        backSpeed: 40,
        backDelay: 1800,
        loop: true,
        showCursor: false
      });

      return () => {
        typed.destroy();
      };
    }
  }, [loading]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId;

    const onMouseMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (cursor) {
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ring) {
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    const onScroll = () => {
      const navbar = document.getElementById('navbar');
      if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll);
    animateRing();
    onScroll();

    const interactiveElements = Array.from(document.querySelectorAll('a, button, .tilt-card, .btn'));
    const listeners = interactiveElements.map((el) => {
      const onEnter = () => {
        if (ring) {
          ring.style.width = '60px';
          ring.style.height = '60px';
          ring.style.opacity = '0.75';
          ring.style.borderColor = 'rgba(100,255,218,0.8)';
        }
        if (cursor) {
          cursor.style.opacity = '0';
        }
      };
      const onLeave = () => {
        if (ring) {
          ring.style.width = '40px';
          ring.style.height = '40px';
          ring.style.opacity = '0.55';
          ring.style.borderColor = 'rgba(100,255,218,0.6)';
        }
        if (cursor) {
          cursor.style.opacity = '1';
        }
      };
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
      return { el, onEnter, onLeave };
    });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
      listeners.forEach(({ el, onEnter, onLeave }) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = [];
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 70; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 0.5,
        alpha: Math.random() * 0.35 + 0.1
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100,255,218,${particle.alpha})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(100,255,218,${0.1 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
            const bars = entry.target.querySelectorAll('.skill-bar-fill');
            bars.forEach((bar) => {
              const width = bar.getAttribute('data-width');
              if (width) bar.style.width = width;
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const imgCard = aboutImageRef.current;
    const imgBorder = imageBorderRef.current;
    if (!imgCard || !imgBorder) return undefined;

    const handleMove = (event) => {
      const rect = imgCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      imgCard.style.transform = `perspective(700px) rotateX(${y * 15}deg) rotateY(${x * 15}deg)`;
      imgBorder.style.transform = `translate(${x * 18}px, ${y * 18}px)`;
    };

    const handleLeave = () => {
      imgCard.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg)';
      imgBorder.style.transform = 'translate(0, 0)';
    };

    imgCard.addEventListener('mousemove', handleMove);
    imgCard.addEventListener('mouseleave', handleLeave);

    return () => {
      imgCard.removeEventListener('mousemove', handleMove);
      imgCard.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('.tilt-card'));
    const listeners = cards.map((card) => {
      const handleMove = (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateX(${y * 10}deg) rotateY(${x * 10}deg)`;
      };
      const handleLeave = () => {
        card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)';
      };
      card.addEventListener('mousemove', handleMove);
      card.addEventListener('mouseleave', handleLeave);
      return { card, handleMove, handleLeave };
    });
    return () => {
      listeners.forEach(({ card, handleMove, handleLeave }) => {
        card.removeEventListener('mousemove', handleMove);
        card.removeEventListener('mouseleave', handleLeave);
      });
    };
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="app page-enter">
      <canvas id="particles" ref={canvasRef} />
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div id="cursor" ref={cursorRef} />
      <div id="cursor-ring" ref={ringRef} />

      <Navbar />
      <Hero typedRef={typedRef} email={portfolioData.contact.email} />

      <main>
        <About aboutImageRef={aboutImageRef} imageBorderRef={imageBorderRef} />
        <Skills />
        <Services services={portfolioData.services} />
        <Resume
          education={portfolioData.education}
          certifications={portfolioData.certifications}
          involvement={portfolioData.involvement}
          projects={portfolioData.projects}
          resumeData={portfolioData.resume}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <Contact contact={portfolioData.contact} />
      </main>

      <footer className="footer reveal">
        <p>Designed & Built by <span>Jyoti Judal</span></p>
      </footer>
    </div>
  );
}

export default App;
