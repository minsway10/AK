import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Globe, 
  MessageSquare, 
  Send, 
  PhoneCall, 
  Zap, 
  ShieldCheck, 
  Sparkles, 
  HeartHandshake 
} from 'lucide-react';
import ParticlesPage from '../components/ParticlesPage';
import './WhoAreWe.css';
import './ContactUs.css';

// Custom WhatsApp SVG icon
const WhatsAppIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [validated, setValidated] = useState(false);
  const [status, setStatus] = useState(null); // 'success' or 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    // Process submission simulation
    setStatus('success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setValidated(false);
  };

  const infoDetails = [
    {
      title: 'Our Office Address',
      desc: 'Flat no: C-3/F-2 (First floor), Siva Vel Apartment, No.2, Alagappa Nagar, Zamin Pallavaram, Chennai - 600 117.',
      icon: MapPin
    },
    {
      title: 'Phone Number',
      desc: '+91 96008 21990',
      icon: Phone
    },
    {
      title: 'Email Address',
      desc: 'hr@minswaysolutions.com',
      icon: Mail
    },
    {
      title: 'Business Hours',
      desc: 'Monday - Saturday: 9:00 AM - 6:00 PM (Sunday: Closed)',
      icon: Clock
    }
  ];

  const whyChooseUs = [
    {
      title: 'Fast Response',
      desc: 'We value your time. Our consultants respond to all inquiries within 24 business hours.',
      icon: Zap
    },
    {
      title: 'Professional Support',
      desc: 'Get direct advice and support from experienced technical consultants.',
      icon: ShieldCheck
    },
    {
      title: 'Expert Team',
      desc: 'Collaborate with software architects who understand product architecture and UI trends.',
      icon: Sparkles
    },
    {
      title: 'Reliable Service',
      desc: 'Over a decade of software engineering excellence makes us a partner you can trust.',
      icon: HeartHandshake
    }
  ];

  return (
    <div className="contact-us-page bg-light" style={{ minHeight: '80vh' }}>
      {/* Hero Section */}
      <ParticlesPage 
        title="Contact Us"
        breadcrumbParent="ABOUT US"
        breadcrumbCurrent="CONTACT US"
      />

      {/* Quick Actions Row */}
      <Container className="pt-5 mt-4">
        <Row className="g-4 justify-content-center">
          <Col lg={4} md={6}>
            <motion.a 
              href="tel:+919600821990" 
              className="quick-contact-card phone-action"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="quick-icon-container shadow-sm">
                <PhoneCall size={22} />
              </div>
              <h4 className="quick-title">Call Us</h4>
              <p className="text-muted mb-0">+91 96008 21990</p>
              <small className="text-primary fw-semibold mt-2 d-block">Click to dial directly</small>
            </motion.a>
          </Col>
          <Col lg={4} md={6}>
            <motion.a 
              href="mailto:hr@minswaysolutions.com" 
              className="quick-contact-card email-action"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="quick-icon-container shadow-sm">
                <Mail size={22} />
              </div>
              <h4 className="quick-title">Email Us</h4>
              <p className="text-muted mb-0">hr@minswaysolutions.com</p>
              <small className="text-danger fw-semibold mt-2 d-block">Click to draft mail</small>
            </motion.a>
          </Col>
          <Col lg={4} md={6}>
            <motion.a 
              href="https://wa.me/919600821990" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="quick-contact-card whatsapp-action"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="quick-icon-container shadow-sm">
                <WhatsAppIcon size={22} />
              </div>
              <h4 className="quick-title">WhatsApp Us</h4>
              <p className="text-muted mb-0">Chat with support</p>
              <small className="text-success fw-semibold mt-2 d-block">Instant chat response</small>
            </motion.a>
          </Col>
        </Row>
      </Container>

      {/* Main Content: Info & Form */}
      <Container className="py-5 my-3">
        <Row className="g-5">
          {/* Contact Form Col */}
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="contact-form-container p-4 p-md-5"
            >
              <h3 className="fw-bold text-dark mb-2">Send Us a Message</h3>
              <p className="text-muted mb-4" style={{ fontSize: '0.95rem' }}>
                Fill out the form below, and our team will get in touch with you shortly.
              </p>

              {status === 'success' && (
                <Alert variant="success" dismissible onClose={() => setStatus(null)} className="mb-4">
                  Thank you! Your message has been sent successfully. We will contact you soon.
                </Alert>
              )}

              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Row className="g-4">
                  <Col md={6}>
                    <Form.Group controlId="contactName">
                      <Form.Label className="contact-input-label">Full Name</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="contact-form-input"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your full name.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="contactEmail">
                      <Form.Label className="contact-input-label">Email Address</Form.Label>
                      <Form.Control
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="johndoe@example.com"
                        className="contact-form-input"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter a valid email address.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="contactPhone">
                      <Form.Label className="contact-input-label">Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="contact-form-input"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="contactSubject">
                      <Form.Label className="contact-input-label">Subject</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Consultation"
                        className="contact-form-input"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter a subject.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="contactMessage">
                      <Form.Label className="contact-input-label">Message</Form.Label>
                      <Form.Control
                        required
                        as="textarea"
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project requirements..."
                        className="contact-form-input"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your message.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12} className="mt-4">
                    <Button type="submit" className="contact-submit-btn w-100 d-flex align-items-center justify-content-center gap-2">
                      Send Message <Send size={18} />
                    </Button>
                  </Col>
                </Row>
              </Form>
            </motion.div>
          </Col>

          {/* Contact Details Info Col */}
          <Col lg={5} className="d-flex flex-column justify-content-between">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="h-100 d-flex flex-column gap-4"
            >
              {infoDetails.map((info, idx) => {
                const IconComp = info.icon;
                return (
                  <div className="contact-info-card d-flex align-items-start gap-4" key={idx}>
                    <div className="contact-info-icon-wrapper shadow-sm">
                      <IconComp size={24} />
                    </div>
                    <div>
                      <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.05rem' }}>{info.title}</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>
                        {info.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </Col>
        </Row>
      </Container>

      {/* Why Contact Us Section */}
      <div className="py-5 bg-white border-top border-bottom">
        <Container className="py-4">
          <div className="text-center mb-5">
            <h3 className="fw-bold text-dark">Why Get In Touch?</h3>
            <div className="mx-auto mt-2 mb-3" style={{ width: '60px', height: '3px', backgroundColor: '#00d2ff' }}></div>
            <p className="text-muted mx-auto" style={{ maxWidth: '600px', fontSize: '0.95rem' }}>
              We collaborate closely with clients to deliver engineering excellence, code security, and business value.
            </p>
          </div>

          <Row className="g-4">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Col md={6} lg={3} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="h-100"
                  >
                    <div className="why-card">
                      <div className="text-primary mb-3">
                        <IconComponent size={28} style={{ color: '#09748b' }} />
                      </div>
                      <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.02rem' }}>{item.title}</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '0.88rem', lineHeight: '1.5' }}>
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </div>

      {/* Google Map Section */}
      <Container className="py-5 my-4">
        <div className="text-center mb-5">
          <h3 className="fw-bold text-dark">Locate Our Office</h3>
          <div className="mx-auto mt-2 mb-3" style={{ width: '60px', height: '3px', backgroundColor: '#00d2ff' }}></div>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px', fontSize: '0.95rem' }}>
            Visit us at our primary engineering center in Chennai, Tamil Nadu.
          </p>
        </div>

        <motion.div 
          className="map-wrapper"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.6657934443917!2d80.1702951!3d12.961230199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f69ee73507d%3A0xe54e69b50e7b4e85!2sSiva%20Vel%20Apartment!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            className="map-iframe"
            allowFullScreen=""
            loading="lazy"
            title="Minsway Solutions Location"
          ></iframe>
        </motion.div>
      </Container>
    </div>
  );
};

export default ContactUs;
