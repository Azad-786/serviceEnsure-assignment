'use client';
import React, { useState } from "react";
import "../styles/Contact.css";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import API_BASE_URL from "../config/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.mobile && formData.mobile.length !== 10) {
    toast.error("Mobile number must be exactly 10 digits.");
    return;
  }

    try {
      const response = await fetch(`${API_BASE_URL}/services`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message);
        setFormData({ fullName: "", email: "", mobile: "", subject: "", message: "" });
      } else {
        toast.error(result.message || "Something went wrong!");
      }
    } catch (error) {
      toast.error("Network error. Please try again later.");
    }
  };

  return (
    <section id="contact" className="contact section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Get in Touch with Us</h2>
        <p>Have questions or need assistance? Our team is here to help you. Reach out and we’ll respond promptly.</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-0">

          <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="200">
            <div className="contact-info-panel">
              <div className="panel-content">
                <div className="info-header">
                  <h2>Contact Information</h2>
                  <p>We’re ready to assist you with any inquiries or support you may need.</p>
                </div>

                <div className="info-grid">
                  <div className="info-card" data-aos="slide-up" data-aos-delay="250">
                    <div className="card-icon"><i className="bi bi-house-door"></i></div>
                    <div className="card-content">
                      <h4>Office Location</h4>
                      <p>1247 Central Park West<br />New York, NY 10024</p>
                    </div>
                  </div>

                  <div className="info-card" data-aos="slide-up" data-aos-delay="300">
                    <div className="card-icon"><i className="bi bi-envelope"></i></div>
                    <div className="card-content">
                      <h4>Email Address</h4>
                      <p>support@example.com</p>
                    </div>
                  </div>

                  <div className="info-card" data-aos="slide-up" data-aos-delay="350">
                    <div className="card-icon"><i className="bi bi-telephone"></i></div>
                    <div className="card-content">
                      <h4>Phone Number</h4>
                      <p>+1 (555) 432-1098</p>
                    </div>
                  </div>

                  <div className="info-card" data-aos="slide-up" data-aos-delay="400">
                    <div className="card-icon"><i className="bi bi-clock"></i></div>
                    <div className="card-content">
                      <h4>Business Hours</h4>
                      <p>Mon - Fri: 8:00 AM - 7:00 PM<br />Weekends: By Appointment Only</p>
                    </div>
                  </div>
                </div>

                <div className="social-section" data-aos="fade-in" data-aos-delay="450">
                  <h5>Follow Us on Social Media</h5>
                  <div className="social-icons">
                    <a href="#" className="social-icon" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                    <a href="#" className="social-icon" aria-label="Twitter"><i className="bi bi-twitter"></i></a>
                    <a href="#" className="social-icon" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
                    <a href="#" className="social-icon" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6" data-aos="slide-left" data-aos-delay="300">
            <div className="contact-form-wrapper">
              <div className="form-header">
                <h3>Send Us a Message</h3>
                <div className="header-line"></div>
              </div>

              <form className="php-email-form modern-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    placeholder="Your Full Name"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-label="Full Name"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Your Email Address"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    aria-label="Email Address"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="tel"
                    name="mobile"
                    className="form-control"
                    placeholder="Your Phone Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    aria-label="Phone Number"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    className="form-control"
                    placeholder="Subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    aria-label="Subject"
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    className="form-control"
                    rows="6"
                    placeholder="Write your message here..."
                    required
                    value={formData.message}
                    onChange={handleChange}
                    aria-label="Message"
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn" aria-label="Send Message">
                  <span className="btn-text">Send Message</span>
                  <span className="btn-icon"><i className="bi bi-arrow-right"></i></span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </section>
  );
}
