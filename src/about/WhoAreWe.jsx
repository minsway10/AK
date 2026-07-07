import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Building2, Users, Handshake, ArrowRight } from 'lucide-react';
import ParticlesPage from '../components/ParticlesPage';
import './WhoAreWe.css';

const WhoAreWe = () => {
  const cardsData = [
    {
      title: 'About Company',
      icon: Building2,
      desc: 'Discover our mission, vision, core values, and our inspiring journey of growth, innovation, and client success.',
      link: '/about-company'
    },
    {
      title: 'Our Team',
      icon: Users,
      desc: 'Meet the brilliant minds and passionate experts who work together to create outstanding digital solutions.',
      link: '/leadership'
    },
    {
      title: 'Our Clients',
      icon: Handshake,
      desc: 'Explore our client success stories, industry statistics, and direct testimonials of our collaborative achievements.',
      link: '/our-clients'
    }
  ];

  return (
    <div className="whoarewe-page bg-light" style={{ minHeight: '80vh' }}>
      {/* Hero Section */}
      <ParticlesPage 
        title="Who We Are"
        breadcrumbParent=""
        breadcrumbCurrent="ABOUT US"
      />

      {/* Main Content Sections Cards */}
      <Container className="py-5 my-4">
        <Row className="g-4 justify-content-center">
          {cardsData.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Col lg={4} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="h-100"
                >
                  <Card className="whoarewe-card h-100 p-4 d-flex flex-column text-center align-items-center justify-content-between">
                    <Card.Body className="d-flex flex-column align-items-center p-0">
                      <div className="whoarewe-icon-wrapper">
                        <IconComponent size={32} />
                      </div>
                      <Card.Title className="fw-bold fs-4 mb-3 text-dark">
                        {item.title}
                      </Card.Title>
                      <Card.Text className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                        {item.desc}
                      </Card.Text>
                    </Card.Body>
                    <div className="w-100 mt-auto">
                      <Button
                        href={item.link}
                        variant="outline-primary"
                        className="w-100 rounded-pill py-2 fw-semibold d-flex align-items-center justify-content-center gap-2"
                        style={{
                          borderColor: '#09748b',
                          color: '#09748b',
                          transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#09748b';
                          e.currentTarget.style.color = '#ffffff';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = '#09748b';
                        }}
                      >
                        Learn More <ArrowRight size={16} />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
};

export default WhoAreWe;
