import { Link } from 'react-router-dom';

function Contact() {
  return (
    <section className="section">
      <div className="section-header">
        <h2>Contact <span>Us</span></h2>
        <p>Have questions about packages, group bookings, or custom itineraries? Reach out!</p>
      </div>

      <div className="info-card">
        <div className="contact-grid">
          <div className="contact-box">
            <h4>📍 Office Location</h4>
            <p>FC Road, Shivajinagar, Pune, Maharashtra 411004</p>
          </div>
          <div className="contact-box">
            <h4>📧 Email Support</h4>
            <p>hello@wandervibe.in</p>
          </div>
          <div className="contact-box">
            <h4>📞 Phone / WhatsApp</h4>
            <p>+91 98765 43210 (Mon–Sat, 9 AM – 7 PM)</p>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/inquiry" className="submit-inquiry-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
            ✈️ Fill Travel Inquiry Form
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Contact;