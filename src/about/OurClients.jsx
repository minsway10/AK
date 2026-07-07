import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Building, Globe, Zap, Cpu, Activity, ShoppingBag } from 'lucide-react';
import ParticlesPage from '../components/ParticlesPage';
import './WhoAreWe.css';

const OurClients = () => {
  const stats = [
    { number: '150+', label: 'Projects Completed', desc: 'Enterprise and custom web/mobile solutions.' },
    { number: '98%', label: 'Satisfied Clients', desc: 'Driven by our agile and quality-first commitment.' },
    { number: '10+', label: 'Years Experience', desc: 'Navigating evolving software technologies.' },
    { number: '50+', label: 'Global Clients', desc: 'Serving brands across USA, Europe, and Asia.' }
  ];

  const clients = [
    { name: 'FinSphere', icon: Building, color: '#0d6efd' },
    { name: 'HealthGrid', icon: Activity, color: '#198754' },
    { name: 'AeroTech', icon: Cpu, color: '#0dcaf0' },
    { name: 'LogiCorp', icon: Globe, color: '#fd7e14' },
    { name: 'RetailFlow', icon: ShoppingBag, color: '#d63384' },
    { name: 'EduSmart', icon: Zap, color: '#6f42c1' }
  ];

  const testimonials = [
    {
      quote: "Minsway Solutions has been instrumental in scaling our online transaction system. Their engineering capability and attention to security details are top-tier.",
      author: "Marcus Aurelius",
      role: "VP Engineering, FinSphere"
    },
    {
      quote: "They delivered our patient monitoring application ahead of schedule. The team was extremely responsive and adjusted quickly to our complex HIPAA compliance constraints.",
      author: "Dr. Sophia Loren",
      role: "Director of Product, HealthGrid"
    },
    {
      quote: "Their team redesign and digital marketing strategy doubled our lead capture conversions within six months. They are truly strategic partners rather than just developers.",
      author: "Leo Brooks",
      role: "Founder, AeroTech"
    }
  ];

  return (
    <div className="our-clients-page bg-light" style={{ minHeight: '80vh' }}>
      {/* Hero Section */}
      <ParticlesPage 
        title="Our Clients & Impact"
        breadcrumbParent="ABOUT US"
        breadcrumbCurrent="OUR CLIENTS"
      />

      <Container className="py-5 my-4">

        {/* Statistics Counters */}
        <Row className="g-4 mb-5 pb-3">
          {stats.map((stat, index) => (
            <Col md={6} lg={3} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="h-100"
              >
                <div className="stat-card text-center h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="stat-number">{stat.number}</div>
                    <h5 className="fw-bold text-dark mb-2">{stat.label}</h5>
                  </div>
                  <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>

        {/* Client Showcase Logo Grid */}
        <div className="bg-white rounded-4 shadow-sm p-4 p-md-5 mb-5">
          <div className="text-center mb-5">
            <h3 className="fw-bold text-dark">Who We Have Helped</h3>
            <p className="text-muted mx-auto" style={{ maxWidth: '600px', fontSize: '0.95rem' }}>
              We collaborate with forward-thinking organizations across financial services, healthcare, logistics, and education.
            </p>
          </div>

          <Row className="g-4 justify-content-center">
            {clients.map((client, index) => {
              const IconComp = client.icon;
              return (
                <Col xs={6} md={4} lg={2} key={index}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <div className="client-logo-card">
                      <div className="d-flex flex-column align-items-center gap-1">
                        <IconComp size={24} className="client-logo-img mb-1" style={{ color: client.color }} />
                        <span className="client-logo-img fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.8rem', letterSpacing: '2px' }}>
                          {client.name}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        </div>

        {/* Testimonials Section */}
        <div className="py-4">
          <div className="text-center mb-5">
            <h3 className="fw-bold text-dark">Client Testimonials</h3>
            <p className="text-muted mx-auto" style={{ maxWidth: '600px', fontSize: '0.95rem' }}>
              Hear what our client partners say about our expertise, communication, and custom software delivery.
            </p>
          </div>

          <Row className="g-4">
            {testimonials.map((test, index) => (
              <Col lg={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="h-100"
                >
                  <Card className="border-0 shadow-sm rounded-4 h-100 p-4" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
                    <div className="text-primary-subtle position-absolute" style={{ top: '20px', right: '20px', opacity: 0.4 }}>
                      <Quote size={40} style={{ color: '#00d2ff' }} />
                    </div>
                    <Card.Body className="p-0 d-flex flex-column justify-content-between h-100">
                      <Card.Text className="text-muted mb-4" style={{ fontStyle: 'italic', fontSize: '0.95rem', lineHeight: '1.6' }}>
                        "{test.quote}"
                      </Card.Text>
                      <div className="d-flex align-items-center gap-2 mt-auto">
                        <div className="p-1 rounded bg-light">
                          <Sparkles size={16} style={{ color: '#09748b' }} />
                        </div>
                        <div>
                          <h6 className="fw-bold text-dark mb-0" style={{ fontSize: '0.95rem' }}>{test.author}</h6>
                          <small className="text-muted" style={{ fontSize: '0.8rem' }}>{test.role}</small>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default OurClients;
