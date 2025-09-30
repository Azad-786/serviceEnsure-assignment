import React from "react";
import "../styles/Plan.css"

export default function Plan() {
  return (
    <section id="pricing" className="pricing section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Affordable Hosting Plans</h2>
        <p>
          Choose the perfect hosting plan tailored to your business needs. Our flexible, reliable, and scalable cloud hosting solutions are designed to grow with you.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="200">
            <div className="pricing-card">
              <div className="plan-header">
                <div className="plan-icon">
                  <i className="bi bi-box"></i>
                </div>
                <h3>Starter</h3>
                <p>Ideal for individuals and small projects</p>
              </div>
              <div className="plan-pricing">
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">12</span>
                  <span className="period">/month</span>
                </div>
              </div>
              <div className="plan-features">
                <ul>
                  <li><i className="bi bi-check-circle-fill"></i> 10 GB SSD Storage</li>
                  <li><i className="bi bi-check-circle-fill"></i> 100 GB Monthly Bandwidth</li>
                  <li><i className="bi bi-check-circle-fill"></i> Free SSL Certificate</li>
                  <li className="disabled"><i className="bi bi-x-circle-fill"></i> Daily Backups</li>
                  <li className="disabled"><i className="bi bi-x-circle-fill"></i> 24/7 Priority Support</li>
                </ul>
              </div>
              <div className="plan-cta">
                <a href="#" className="btn-plan">Choose Plan</a>
              </div>
            </div>
          </div>


          <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="300">
            <div className="pricing-card popular">
              <div className="popular-tag">Most Popular</div>
              <div className="plan-header">
                <div className="plan-icon">
                  <i className="bi bi-briefcase"></i>
                </div>
                <h3>Professional</h3>
                <p>Perfect for growing businesses and startups</p>
              </div>
              <div className="plan-pricing">
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">39</span>
                  <span className="period">/month</span>
                </div>
              </div>
              <div className="plan-features">
                <ul>
                  <li><i className="bi bi-check-circle-fill"></i> 100 GB SSD Storage</li>
                  <li><i className="bi bi-check-circle-fill"></i> Unlimited Bandwidth</li>
                  <li><i className="bi bi-check-circle-fill"></i> Daily Automated Backups</li>
                  <li><i className="bi bi-check-circle-fill"></i> Free SSL & Domain</li>
                  <li className="disabled"><i className="bi bi-x-circle-fill"></i> Dedicated Support</li>
                </ul>
              </div>
              <div className="plan-cta">
                <a href="#" className="btn-plan">Choose Plan</a>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="400">
            <div className="pricing-card">
              <div className="plan-header">
                <div className="plan-icon">
                  <i className="bi bi-building"></i>
                </div>
                <h3>Enterprise</h3>
                <p>Designed for large organizations and high-demand applications</p>
              </div>
              <div className="plan-pricing">
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">79</span>
                  <span className="period">/month</span>
                </div>
              </div>
              <div className="plan-features">
                <ul>
                  <li><i className="bi bi-check-circle-fill"></i> 1 TB SSD Storage</li>
                  <li><i className="bi bi-check-circle-fill"></i> Unlimited Bandwidth</li>
                  <li><i className="bi bi-check-circle-fill"></i> Advanced Security & DDoS Protection</li>
                  <li><i className="bi bi-check-circle-fill"></i> 24/7 Dedicated Support</li>
                  <li><i className="bi bi-check-circle-fill"></i> Custom SLAs & Onboarding</li>
                </ul>
              </div>
              <div className="plan-cta">
                <a href="#" className="btn-plan">Choose Plan</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
