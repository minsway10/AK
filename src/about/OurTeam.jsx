import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import ParticlesPage from '../components/ParticlesPage';
import './WhoAreWe.css';

const MaleAvatar = () => (
  <div className="w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
    <div className="d-flex align-items-center justify-content-center rounded-circle shadow-sm" style={{ width: '130px', height: '130px', backgroundColor: '#bae6fd' }}>
      <svg viewBox="0 0 24 24" width="75" height="75" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>
  </div>
);

const FemaleAvatar = () => (
  <div className="w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)' }}>
    <div className="d-flex align-items-center justify-content-center rounded-circle shadow-sm" style={{ width: '130px', height: '130px', backgroundColor: '#99f6e4' }}>
      <svg viewBox="0 0 24 24" width="75" height="75" fill="none" stroke="#0d9488" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>
  </div>
);

const OurTeam = () => {
  const team = [
    {
      name: 'Kathiresan',
      designation: 'Founder & CEO',
      bio: 'Kathiresan has 15+ years of software industry experience. He leads the company strategy and oversees enterprise client relationships.',
      image: '',
      gender: 'male'
    },
    {
      name: 'Sathish Kumar',
      designation: 'Manager',
      bio: 'Sathish Kumar is a dedicated manager responsible for leading teams, coordinating projects, and ensuring smooth business operations while maintaining high standards of quality and client satisfaction.',
      image: '',
      gender: 'male'
    },
    {
      name: 'Priya Sharma',
      designation: 'Lead UX/UI Architect',
      bio: 'Priya turns complex user flows into beautiful, accessible, and intuitive UI designs. She champions clean design and modern aesthetics.',
      image: '',
      gender: 'female'
    },
    {
      name: 'Anjali Nair',
      designation: 'Head of Digital Strategy',
      bio: 'Anjali manages our digital marketing and brand strategy teams, helping client platforms rank high, convert traffic, and scale rapidly.',
      image: '',
      gender: 'female'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } }
  };

  return (
    <div className="our-team-page bg-light" style={{ minHeight: '80vh' }}>
      {/* Hero Section */}
      <ParticlesPage 
        title="Our Brilliant Team"
        breadcrumbParent="ABOUT US"
        breadcrumbCurrent="OUR TEAM"
      />

      <Container className="py-5 my-4">

        {/* Team Introduction text */}
        <Row className="justify-content-center mb-5">
          <Col lg={10}>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="team-intro-card text-center p-4 p-md-5 rounded-4 shadow-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(240, 249, 255, 0.6))',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                backdropFilter: 'blur(10px)'
              }}
            >
              {/* <div className="d-inline-flex align-items-center gap-2 mb-3 px-3 py-1 rounded-pill bg-white shadow-sm border text-primary fw-bold" style={{ fontSize: '0.78rem', letterSpacing: '1px' }}>
                <span className="d-inline-block rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#00d2ff' }}></span>
                OUR PHILOSOPHY
              </div> */}
              <p className="lead text-dark fw-medium mx-auto mb-0" style={{ maxWidth: '850px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                "The secret to our success is a combination of innovation, drive, and curiosity to look beyond generic establishments. More than two decades of consistent performance has enabled us to claim our rightful place, and this is just the beginning."
              </p>
            </motion.div>
          </Col>
        </Row>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <Row className="g-4">
            {team.map((member, index) => (
              <Col lg={3} md={6} key={index}>
                <motion.div variants={itemVariants} className="h-100">
                  <Card className="team-card h-100">
                    <div className="team-avatar-container d-flex align-items-center justify-content-center" style={{ height: '280px', overflow: 'hidden' }}>
                      {member.image ? (
                        <Card.Img
                          variant="top"
                          src={member.image}
                          className="team-avatar-img"
                          alt={member.name}
                        />
                      ) : member.gender === 'female' ? (
                        <FemaleAvatar />
                      ) : (
                        <MaleAvatar />
                      )}
                    </div>
                    <Card.Body className="p-4 d-flex flex-column justify-content-between">
                      <div>
                        <h4 className="team-member-name">{member.name}</h4>
                        <span className="team-designation-badge">
                          {member.designation}
                        </span>
                        <p className="team-member-bio">
                          {member.bio}
                        </p>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default OurTeam;
