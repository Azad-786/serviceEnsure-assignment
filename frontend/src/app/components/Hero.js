import React from "react";
import "../styles/Hero.css"

export default function Hero() {
  return (
    <section id="hero" className="hero section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row justify-content-center">
          <div className="col-lg-8" data-aos="zoom-in" data-aos-delay="200">
            <div className="hero-content text-center">
              <div className="hero-badge" data-aos="fade-down" data-aos-delay="300">
                <i className="bi bi-cloud-fill"></i>
                <span>Trusted Cloud Hosting Experts</span>
              </div>

              <h1 className="hero-title" data-aos="fade-up" data-aos-delay="400">
                Secure & Scalable Cloud Hosting Solutions for Your Business
              </h1>

              <p className="hero-description" data-aos="fade-up" data-aos-delay="500">
                Experience fast, reliable, and cost-effective cloud hosting tailored to meet the unique needs of startups and enterprises. Boost your software performance with our cutting-edge infrastructure.
              </p>

              <div className="hero-actions" data-aos="fade-up" data-aos-delay="600">
                <a style={{cursor:"pointer"}} className="btn-primary">Get Started Now</a>
                <a style={{cursor:"pointer"}} className="btn-outline">Explore Our Plans</a>
              </div>

              <div className="hero-metrics" data-aos="fade-up" data-aos-delay="700">
                <div className="metric-item">
                  <div className="metric-icon">
                    <i className="bi bi-shield-lock-fill"></i>
                  </div>
                  <div className="metric-content">
                    <span className="metric-number">99.9%</span>
                    <span className="metric-label">Uptime Guarantee</span>
                  </div>
                </div>

                <div className="metric-item">
                  <div className="metric-icon">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <div className="metric-content">
                    <span className="metric-number">1,200+</span>
                    <span className="metric-label">Satisfied Clients</span>
                  </div>
                </div>

                <div className="metric-item">
                  <div className="metric-icon">
                    <i className="bi bi-globe"></i>
                  </div>
                  <div className="metric-content">
                    <span className="metric-number">30+</span>
                    <span className="metric-label">Countries Served</span>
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

