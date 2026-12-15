import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="section">
      <p className="small-heading">LET'S CONNECT</p>
      <h2>
        Contact <span>Me</span>
      </h2>

      <div className="contact-card">
        <h3>Have a project or opportunity?</h3>
        <p>
          Feel free to contact me. I would love to connect,
          collaborate and explore new opportunities.
        </p>

        <p className="contact-email">
          <Mail size={16} />
          pallabiprasad80@gmail.com
        </p>

        <div className="contact-button-wrap">
          <a
            href="mailto:pallabiprasad80@gmail.com"
            className="contact-button"
          >
            Send Email
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
