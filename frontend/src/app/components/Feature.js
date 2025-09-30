import React from "react";
import Image from "next/image";
import "../styles/Feature.css";

export default function FeaturesSection() {
  const features = [
    {
      icon: "bi bi-cpu",
      title: "AI-Powered Automation",
      description:
        "Leverage intelligent AI-driven automation to optimize workflows, reduce manual errors, and accelerate your business processes seamlessly.",
      tags: ["Smart", "Automated"],
      delay: 100,
    },
    {
      icon: "bi bi-cloud-check",
      title: "Seamless Cloud Integration",
      description:
        "Easily connect and scale your applications with our reliable, secure, and flexible cloud integration solutions built for modern enterprises.",
      tags: ["Scalable", "Reliable"],
      delay: 200,
    },
    {
      icon: "bi bi-people",
      title: "Enhanced Team Collaboration",
      description:
        "Empower your teams with real-time collaboration tools that foster communication, boost productivity, and support remote working environments.",
      tags: ["Collaborative", "Efficient"],
      delay: 300,
    },
  ];

  return (
    <>
      <section id="features" className="features section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Powerful Features to Elevate Your Business</h2>
          <p>
            Discover innovative solutions designed to streamline operations,
            improve security, and drive growth. Our features are tailored to
            meet the unique needs of your business, ensuring optimal
            performance and scalability.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-center">
            <div
              className="col-lg-6 mb-5 mb-lg-0"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <div className="features-content">
                <h2>Advanced Technology Meets User-Friendly Design</h2>
                <p className="lead">
                  Our platform combines cutting-edge technology with an intuitive
                  interface, making it simple to manage your cloud infrastructure
                  while unlocking powerful capabilities that help your business
                  thrive in a competitive market.
                </p>
              </div>
            </div>

            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
              <div className="features-image">
                <Image
                  src="/assets/img/features/features-4.webp"
                  alt="Feature Illustration"
                  width={600}
                  height={400}
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features-2" className="features-2 section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="features-list row gy-4">
            {features.map((feature, index) => (
              <div className="col-md-4" key={index}>
                <div
                  className="feature-item"
                  data-aos="fade-up"
                  data-aos-delay={feature.delay}
                >
                  <div className="feature-icon">
                    <i className={feature.icon}></i>
                  </div>
                  <div className="feature-content">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                    <div className="feature-tags">
                      {feature.tags.map((tag, i) => (
                        <span key={i}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cta-section" data-aos="fade-up" data-aos-delay="500">
            <a href="#" className="btn-primary">
              Get Started Today
            </a>
            <a href="#" className="btn-secondary">
              View Demo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
