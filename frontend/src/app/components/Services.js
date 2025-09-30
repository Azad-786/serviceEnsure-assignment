import React from "react";
import "../styles/Services.css";

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Services</h2>
        <p>
          At CloudPro Hosting Solutions, we provide reliable and scalable cloud hosting services designed to power your business growth with cutting-edge technology and unparalleled support.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="services-grid">
          <div className="row g-4">
            <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="100">
              <div className="featured-service-card">
                <div className="service-badge">Most Popular</div>
                <div className="service-icon-large">
                  <i className="bi bi-cloud-arrow-up"></i>
                </div>
                <h3>Managed Cloud Hosting</h3>
                <p>
                  Effortlessly host your applications with our fully managed cloud hosting solution, ensuring maximum uptime, robust security, and seamless scalability.
                </p>
                <div className="feature-highlights">
                  <div className="highlight-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>24/7 Expert Support</span>
                  </div>
                  <div className="highlight-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Automatic Backups & Updates</span>
                  </div>
                  <div className="highlight-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Flexible Scaling Options</span>
                  </div>
                </div>
                <a style={{ cursor: "pointer" }} className="btn-primary">
                  Get Started Free
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
                  <div className="service-card">
                    <div className="service-icon">
                      <i className="bi bi-shield-lock-fill"></i>
                    </div>
                    <h4>Advanced Security</h4>
                    <p>
                      Protect your data with enterprise-grade firewalls, DDoS protection, and continuous monitoring to keep your business safe and compliant.
                    </p>
                    <a href="service-details.html" className="service-link">
                      <span>Learn More</span>
                      <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>
                <div className="col-md-6" data-aos="fade-up" data-aos-delay="250">
                  <div className="service-card">
                    <div className="service-icon">
                      <i className="bi bi-speedometer2"></i>
                    </div>
                    <h4>Performance Optimization</h4>
                    <p>
                      Leverage real-time analytics and caching solutions to ensure your applications run faster and deliver excellent user experiences.
                    </p>
                    <a href="service-details.html" className="service-link">
                      <span>Learn More</span>
                      <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>
                <div className="col-md-6" data-aos="fade-up" data-aos-delay="300">
                  <div className="service-card">
                    <div className="service-icon">
                      <i className="bi bi-people-fill"></i>
                    </div>
                    <h4>Collaborative Tools</h4>
                    <p>
                      Enhance team productivity with cloud-based collaboration tools designed for seamless communication and project management.
                    </p>
                    <a href="service-details.html" className="service-link">
                      <span>Learn More</span>
                      <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
