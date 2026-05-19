function Hero({ typedRef, email }) {
  return (
    <section id="home" className="hero">
      <div className="hero-copy" data-aos="fade-up">
        <span className="hero-eyebrow">Hi, my name is</span>
        <h1>Jyoti Judal.</h1>
        <h2>
          I'm a <span className="typed-role" ref={typedRef} /> <span className="typed-cursor" aria-hidden="true" />
        </h2>
        <p className="hero-description">
          Passionate B.Tech Computer Engineering student at Silver Oak University, Ahmedabad. Active IEEE SOU SB member and
          Creative Core Committee Chairperson building immersive, responsive digital experiences with a modern portfolio aesthetic.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href={email} className="btn btn-secondary">Say Hello</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
