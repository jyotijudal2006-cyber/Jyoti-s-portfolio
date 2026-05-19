function Contact({ contact }) {
  return (
    <section id="contact" className="section contact-section" data-aos="fade-up">
      <div className="container text-center">
        <span className="section-subtitle">{contact.subheading}</span>
        <h2>{contact.heading}</h2>
        <p className="contact-copy">{contact.message}</p>
        
        <div className="contact-form-container mt-5" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
          <form name="contact" method="POST" data-netlify="true" className="email-form">
            <input type="hidden" name="form-name" value="contact" />
            <div className="form-group mb-3">
              <label htmlFor="name" className="text-light">Your Name: </label>
              <input className="form-control" type="text" name="name" id="name" required />
            </div>
            <div className="form-group mb-3">
              <label htmlFor="email" className="text-light">Your Email:</label>
              <input className="form-control" type="email" name="email" id="email" required />
            </div>
            <div className="form-group mb-4">
              <label htmlFor="message" className="text-light">Message:</label>
              <textarea className="form-control" name="message" rows="5" id="message" required></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="btn btn-primary">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
