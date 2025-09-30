import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';
import config from '../content/config.json';

function Services() {
  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive IT solutions tailored for small businesses and residential customers</p>
        </div>
      </section>

      <section className="services-detail">
        <div className="container">
          {config.services.map((service, index) => (
            <div key={index} className="service-section">
              <h2>{service.category}</h2>
              <ul className="service-list">
                {service.items.map((item, idx) => {
                  const [title, description] = item.split(' - ');
                  return (
                    <li key={idx}>
                      <strong>{title}</strong>
                      {description && <span> - {description}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="service-models">
        <div className="container">
          <h2>Service Options</h2>
          <div className="service-models-grid">
            <div className="service-model-card">
              <h3>{config.serviceOptions.managedServices.title}</h3>
              <p>{config.serviceOptions.managedServices.description}</p>
              <ul>
                {config.serviceOptions.managedServices.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="service-model-card">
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
          <h2>Need a Custom Solution?</h2>
          <p>Every business has unique IT needs. Let's discuss how we can help yours.</p>
          <Link to="/contact" className="btn btn-primary">Get a Free Consultation</Link>
        </div>
      </section>
    </div>
  );
}

export default Services;