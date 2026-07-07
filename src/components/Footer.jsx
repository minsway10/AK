import { Container, Row, Col } from 'react-bootstrap';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <Container>
        <Row className="mb-4">
          <Col md={4} className="mb-4 mb-md-0">
            <h4 className="fw-bold mb-3">Minsway Solutions</h4>
            <p className="text-white-50">
              Your trusted partner in digital transformation. We provide innovative solutions to help businesses thrive in the modern digital landscape.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-white-50 hover-white" title="Email"><Mail size={20} /></a>
              <a href="#" className="text-white-50 hover-white" title="Phone"><Phone size={20} /></a>
              <a href="#" className="text-white-50 hover-white" title="Location"><MapPin size={20} /></a>
              <a href="#" className="text-white-50 hover-white" title="Website"><Globe size={20} /></a>
            </div>
          </Col>
          <Col md={2} className="mb-4 mb-md-0">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#home" className="text-white-50 text-decoration-none hover-white">Home</a></li>
              <li className="mb-2"><a href="#about" className="text-white-50 text-decoration-none hover-white">About Us</a></li>
              <li className="mb-2"><a href="#services" className="text-white-50 text-decoration-none hover-white">Services</a></li>
              <li className="mb-2"><a href="#industry" className="text-white-50 text-decoration-none hover-white">Industry</a></li>
              <li className="mb-2"><a href="#contact" className="text-white-50 text-decoration-none hover-white">Contact Us</a></li>
            </ul>
          </Col>
          <Col md={3} className="mb-4 mb-md-0">
            <h5 className="mb-3">Services</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none hover-white">Website Development</a></li>
              <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none hover-white">Mobile App Development</a></li>
              <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none hover-white">Digital Marketing</a></li>
              <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none hover-white">Cloud Hosting</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h5 className="mb-3">Contact Info</h5>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2"><MapPin size={16} className="me-2 d-inline" /> Flat no: C-3/F-2 (First floor),
Siva Vel Apartment,
No.2, Alagappa Nagar,
Zamin Pallavaram, Chennai- 600 117.</li>
              <li className="mb-2"><Mail size={16} className="me-2 d-inline" /> hr@minswaysolutions.com</li>
              <li className="mb-2"><Phone size={16} className="me-2 d-inline" /> +91 96008 21990</li>
            </ul>
          </Col>
        </Row>
        <hr className="border-secondary" />
        <Row>
          <Col className="text-center text-white-50 pt-3">
            <small>&copy; {new Date().getFullYear()} Minsway Solutions. All rights reserved.</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
