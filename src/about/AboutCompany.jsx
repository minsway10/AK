import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Cpu, Award, HeartHandshake, Rocket, Smartphone, Cloud, Globe, Brain, Users } from 'lucide-react';
import ParticlesPage from '../components/ParticlesPage';
import aboutBgImage from '../assets/image/about.webp';
import './WhoAreWe.css';

const AboutCompany = () => {
  const [activeValueIndex, setActiveValueIndex] = useState(0);

  const values = [
    {
      title: 'Integrity',
      desc: 'We believe in absolute transparency, absolute quality, and holding ourselves to the highest ethical standard.',
      icon: ShieldCheck
    },
    {
      title: 'Innovation',
      desc: 'We embrace curiosity and build next-generation software technologies to stay ahead of the digital curve.',
      icon: Cpu
    },
    {
      title: 'Excellence',
      desc: 'We are committed to delivering clean code, premium designs, and high-performance software architectures.',
      icon: Award
    },
    {
      title: 'Teamwork',
      desc: 'We believe collaboration is the foundation of lasting success. By supporting one another, we deliver our best work.',
      icon: Users
    },
    {
      title: 'Client Success',
      desc: 'Our clients are at the center of everything we do. We align our goals directly with your business growth.',
      icon: HeartHandshake
    }
  ];

  const milestones = [
    {
      year: '2016',
      title: 'Company Foundation',
      desc: 'Minsway Solutions was founded in Chennai with a small team of passionate developers, focusing on bespoke website development.',
      icon: Rocket,
      color: '#e91e63',
      dotTop: '50%',
      cardTop: '1%'
    },
    {
      year: '2018',
      title: 'Mobile Applications',
      desc: 'Launched our mobile app division to design and deploy iOS, Android, and Flutter/React Native solutions.',
      icon: Smartphone,
      color: '#00a8cc',
      dotTop: '80%',
      cardTop: '21%'
    },
    {
      year: '2020',
      title: 'Cloud & Enterprise',
      desc: 'Expanded capability into enterprise consulting, cloud orchestration (AWS/GCP), and digital marketing.',
      icon: Cloud,
      color: '#2baf2b',
      dotTop: '20%',
      cardTop: '-26%'
    },
    {
      year: '2023',
      title: 'Global Outreach',
      desc: 'Delivered 150+ client projects and expanded partnerships with corporations globally.',
      icon: Globe,
      color: '#9c27b0',
      dotTop: '50%',
      cardTop: '53%'
    },
    {
      year: 'Present',
      title: 'AI & Next-Gen Tech',
      desc: 'Developing cutting-edge AI integrations, web automation, and modern software architectures.',
      icon: Brain,
      color: '#ff9800',
      dotTop: '80%',
      cardTop: '32%'
    }
  ];

  return (
    <div className="about-company-page bg-light" style={{ minHeight: '80vh' }}>
      {/* Hero Section */}
      <ParticlesPage 
        title="About Our Company"
        breadcrumbParent="ABOUT US"
        breadcrumbCurrent="ABOUT COMPANY"
      />

      <Container className="py-5 my-4">

        {/* Company Intro & Mission/Vision */}
        <Row className="align-items-center mb-5 pb-3">
          <Col lg={6} className="mb-4 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="fw-bold text-dark mb-4">Empowering Digital Transformation</h3>
              <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                At Minsway Solutions, we engineer digital solutions that empower businesses to operate with maximum efficiency and expand their market presence. Over the years, we have served as a trusted partner to startups, mid-market businesses, and major corporations, guiding their tech strategies.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                By combining cutting-edge frontend libraries, secure cloud integrations, and robust agile methodologies, our teams ensure that every platform we launch is optimized for scale, accessibility, and high performance.
              </p>
            </motion.div>
          </Col>

          <Col lg={6} className="ps-lg-5">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Row className="g-4">
                <Col md={12}>
                  <Card className="border-0 shadow-sm p-4 rounded-4" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f0f8ff 100%)' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div className="p-3 rounded-circle bg-primary-subtle text-primary">
                        <Target size={24} />
                      </div>
                      <div>
                        <h4 className="fw-bold text-dark mb-2">Our Mission</h4>
                        <p className="text-muted mb-0" style={{ fontSize: '0.95rem' }}>
                          To work more on creativity, quality delivery, solutions for the critical business issues, strategic growth for the customers and expand the markets globally in the next two years.
                        </p>
                      </div>
                    </div>
                  </Card>
                </Col>

                <Col md={12}>
                  <Card className="border-0 shadow-sm p-4 rounded-4" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #e6f7ff 100%)' }}>
                    <div className="d-flex align-items-start gap-3">
                      <div className="p-3 rounded-circle bg-info-subtle text-info">
                        <Eye size={24} />
                      </div>
                      <div>
                        <h4 className="fw-bold text-dark mb-2">Our Vision</h4>
                        <p className="text-muted mb-0" style={{ fontSize: '0.95rem' }}>
                          To be the most simple and sincere software development company that can provide quality solutions globally to all types of functions in a business and offer novative software products.
                        </p>
                      </div>
                    </div>
                  </Card>
                </Col>
              </Row>
            </motion.div>
          </Col>
        </Row>

        {/* Core Values Section */}
        {(() => {
          const ActiveIcon = values[activeValueIndex].icon;
          return (
            <div className="py-5 mb-5 interactive-values-section text-white" style={{ backgroundImage: `url(${aboutBgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className="glass-overlay">
                <Row className="align-items-center">
                  <Col lg={6} className="mb-5 mb-lg-0">
                    <div className="pe-lg-4">
                      <div className="values-section-subtitle">Our Core Values</div>
                      <h3 className="values-section-title">These values guide our journey every day.</h3>
                      
                      {/* Active core value detail */}
                      <motion.div
                        key={activeValueIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="active-value-box"
                      >
                        <div className="active-value-icon-circle">
                          <ActiveIcon size={30} />
                        </div>
                        <h4 className="active-value-title">{values[activeValueIndex].title}</h4>
                        <p className="active-value-desc">{values[activeValueIndex].desc}</p>
                      </motion.div>
                    </div>
                  </Col>

                  <Col lg={6}>
                    <div className="values-selector-list">
                      {values.map((val, idx) => (
                        <div
                          key={idx}
                          className={`value-selector-item ${idx === activeValueIndex ? 'active' : ''}`}
                          onClick={() => setActiveValueIndex(idx)}
                        >
                          <div className="selector-number-circle">
                            {String(idx + 1).padStart(2, '0')}
                          </div>
                          <div className="selector-title-text">{val.title}</div>
                        </div>
                      ))}
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          );
        })()}

        {/* Company Journey Timeline */}
        <div className="py-5 bg-white rounded-4 shadow-sm px-4 px-md-5 mb-5 overflow-hidden">
          <div className="text-center mb-5" style={{ paddingTop: '48px', paddingBottom: '160px' }}>
            <h3 className="fw-bold text-dark">Our Company Journey</h3>
            <p className="text-muted mx-auto" style={{ maxWidth: '600px', fontSize: '0.95rem' }}>
              A brief look at the milestones that have defined our growth and success over the years.
            </p>
          </div>

          <div className="infographic-timeline-wrapper">
            {/* Wavy Line SVG (desktop only) */}
            <div className="timeline-svg-container d-none d-lg-block">
              <svg width="100%" height="500" viewBox="0 0 1000 500" preserveAspectRatio="none">
                <path
                  d="M -50,250 C 0,250 50,250 100,250 C 180,250 220,400 300,400 C 380,400 420,100 500,100 C 580,100 620,250 700,250 C 780,250 820,400 900,400 C 950,400 1000,400 1050,400"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Timeline Steps */}
            <div className="infographic-steps-container">
              {milestones.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="infographic-step-item"
                    style={{
                      '--dot-top': item.dotTop,
                      '--card-top': item.cardTop,
                      '--theme-color': item.color
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Dot on the track */}
                    <div className="infographic-track-dot shadow-sm"></div>

                    {/* Card details */}
                    <div className="infographic-card">
                      <div className="infographic-icon-wrapper shadow-sm">
                        <IconComponent size={22} />
                      </div>
                      <div className="infographic-content">
                        <div className="infographic-year">{item.year}</div>
                        <h5 className="infographic-title">{item.title}</h5>
                        <p className="infographic-desc">{item.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutCompany;
