import Link from "next/link";

export default function Footer() {
  return (
    <footer id="footer" className="footer position-relative light-background">
      <div className="container">
        {/* Footer Main */}
        <div className="footer-main" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-start">
            {/* Brand Section */}
            <div className="col-lg-5">
              <div className="brand-section">
                <Link href="/" className="logo d-flex align-items-center mb-4">
                  <span className="sitename">CloudPRO</span>
                </Link>
                <p className="brand-description">
                  Reliable, scalable cloud hosting solutions designed to power your business with speed, security, and seamless performance.
                </p>

                <div className="contact-info mt-5">
                  <div className="contact-item">
                    <i className="bi bi-geo-alt"></i>
                    <span>456 Cloud Lane, Silicon Valley, CA 94043</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-telephone"></i>
                    <span>+1 (800) 123-4567</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-envelope"></i>
                    <span>support@cloudprohosting.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Navigation */}
            <div className="col-lg-7">
              <div className="footer-nav-wrapper">
                <div className="row">
                  {/* Products */}
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>Products</h6>
                      <nav className="footer-nav">
                        <Link href="#">Cloud Servers</Link>
                        <Link href="#">Managed Hosting</Link>
                        <Link href="#">Kubernetes</Link>
                        <Link href="#">CDN Services</Link>
                        <Link href="#">Backup Solutions</Link>
                      </nav>
                    </div>
                  </div>

                  {/* Solutions */}
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>Solutions</h6>
                      <nav className="footer-nav">
                        <Link href="#">Startups</Link>
                        <Link href="#">Enterprise</Link>
                        <Link href="#">E-commerce</Link>
                        <Link href="#">SaaS Platforms</Link>
                        <Link href="#">DevOps</Link>
                      </nav>
                    </div>
                  </div>

                  {/* Support */}
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>Support</h6>
                      <nav className="footer-nav">
                        <Link href="#">Documentation</Link>
                        <Link href="#">Knowledge Base</Link>
                        <Link href="#">System Status</Link>
                        <Link href="#">Contact Support</Link>
                        <Link href="#">Community Forum</Link>
                      </nav>
                    </div>
                  </div>

                  {/* Company */}
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>Company</h6>
                      <nav className="footer-nav">
                        <Link href="#">About Us</Link>
                        <Link href="#">Careers</Link>
                        <Link href="#">Blog</Link>
                        <Link href="#">Press</Link>
                        <Link href="#">Privacy Policy</Link>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Social */}
        <div className="footer-social" data-aos="fade-up" data-aos-delay="200">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="newsletter-section">
                <h5>Stay Updated</h5>
                <p>
                  Subscribe to our newsletter for the latest cloud hosting news, tips, and exclusive offers.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="social-section">
                <div className="social-links">
                  <Link
                    href="#"
                    aria-label="Twitter"
                    className="social-link"
                  >
                    <i className="bi bi-twitter"></i>
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="#"
                    aria-label="LinkedIn"
                    className="social-link"
                  >
                    <i className="bi bi-linkedin"></i>
                    <span>LinkedIn</span>
                  </Link>
                  <Link
                    href="#"
                    aria-label="GitHub"
                    className="social-link"
                  >
                    <i className="bi bi-github"></i>
                    <span>GitHub</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
