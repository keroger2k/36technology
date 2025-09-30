import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import config from '../content/config.json';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>{config.business.name}</h1>
          <h2>{config.business.tagline}</h2>
          <p className="hero-description">{config.business.description}</p>
          <div className="cta-buttons">
            <Link to="/services" className="btn btn-primary">View Services</Link>
            <Link to="/contact" className="btn btn-secondary">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="services-preview">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            {config.services.map((service, index) => (
              <div key={index} className="service-card">
                <h3>{service.category}</h3>
                <ul>
                  {service.items.slice(0, 3).map((item, idx) => (
                    <li key={idx}>{item.split(' - ')[0]}</li>
                  ))}
                </ul>
                <Link to="/services" className="service-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-types">
        <div className="container">
          <h2>How We Work</h2>
          <div className="service-types-grid">
            <div className="service-type-card">
              <h3>{config.serviceOptions.managedServices.title}</h3>
              <p>{config.serviceOptions.managedServices.description}</p>
              <ul>
                {config.serviceOptions.managedServices.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="service-type-card">
              <h3>{config.serviceOptions.projectBased.title}</h3>
              <p>{config.serviceOptions.projectBased.description}</p>
              <ul>
                {config.serviceOptions.projectBased.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to Modernize Your IT Infrastructure?</h2>
          <p>Let's discuss how enterprise-grade solutions can work for your business.</p>
          <Link to="/contact" className="btn btn-primary">Contact Us Today</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;