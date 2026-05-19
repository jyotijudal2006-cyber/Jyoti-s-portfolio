function Services({ services }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="num">02.</span> What I Do
        </div>

        <div className="row gy-4">
          {services.map((service) => (
            <div key={service.title} className="col-lg-4 col-md-6">
              <article className="service-card tilt-card" data-aos="fade-up">
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;