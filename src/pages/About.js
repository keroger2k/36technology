import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import config from '../content/config.json';

function About() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <h1>About {config.business.name}</h1>
          <p>{config.business.tagline}</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <h2>{config.about.title}</h2>
          {config.about.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="experience-highlights">
        <div className="container">
          <h2>Experience Highlights</h2>
          <div className="highlights-grid">
            <div className="highlight-card">
              <h3>20+ Years</h3>
              <p>Network engineering experience across enterprise and defense environments</p>
            </div>
            <div className="highlight-card">
              <h3>Enterprise-Scale</h3>
              <p>Led data center modernizations and multi-million dollar infrastructure projects</p>
            </div>
            <div className="highlight-card">
              <h3>Security-Focused</h3>
              <p>Deep expertise in cybersecurity, compliance (STIGs, RMF, FedRAMP), and Zero Trust</p>
            </div>
            <div className="highlight-card">
              <h3>Cloud & Automation</h3>
              <p>AWS certified with extensive experience in infrastructure as code and automation</p>
            </div>
          </div>
        </div>
      </section>

      <section className="location-section">
        <div className="container">
          <h2>Serving {config.business.location}</h2>
          <p>Providing professional IT services to small businesses and residential customers in the Bloomington-Normal area and surrounding communities.</p>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Let's Work Together</h2>
          <p>Ready to bring enterprise-grade IT solutions to your business?</p>
          <Link to="/contact" className="btn btn-primary">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}

export default About;