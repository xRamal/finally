import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact">
      <div className="container contact-container">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <select required>
              <option value="">Select a Topic</option>
              <option value="courses">Courses</option>
              <option value="support">Support</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <textarea placeholder="Your Message" rows="5" required></textarea>
          </div>
          <button type="submit" disabled>Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;