import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Image, Button, Form, Carousel, Card } from 'react-bootstrap';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Send, Layout, ShoppingCart, PenTool, Smartphone, Megaphone, ArrowRight, ArrowUpRight, Users, Network, Code, Rocket, ChevronRight, Quote, Star, Laptop } from 'lucide-react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import './Certifications.css';
import './ExpertiseServices.css';
import './HoverAccordion.css';
import './OurProcess.css';

import ban1 from '../assets/image/ban-1.webp';
import ban2 from '../assets/image/ban-2.webp';
import ban3 from '../assets/image/ban-3.webp';
import websiteImg from '../assets/image/img/website.webp';
import mobileImg from '../assets/image/img/mobile.webp';
import digitalMarketingImg from '../assets/image/img/digitalmarketing.webp';
import cloudImg from '../assets/image/img/cloud.webp';
import aiImg from '../assets/image/img/ai.webp';
import ecommerceImg from '../assets/image/img/ecommerse.webp';
import brandingImg from '../assets/image/img/branding.webp';
import certificatesImg from '../assets/image/img/certificate.webp';

// --- AboutUs.jsx ---

const AboutUs = () => {
  return (
    <section id="about" className="py-5">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              fluid
              rounded
              className="shadow-lg"
              alt="About Us Team"
            />
          </Col>
          <Col lg={6} className="ps-lg-5">
            <h6 className="text-primary fw-bold text-uppercase mb-2">About Us</h6>
            <h2 className="display-5 fw-bold mb-4">Empowering Your Digital Journey</h2>
            <p className="lead text-muted mb-4">
              We are a team of passionate developers, designers, and strategists dedicated to delivering innovative technology solutions that drive business growth.
            </p>
            <p className="text-muted mb-4">
              With years of experience across various industries, we understand the unique challenges our clients face. Our approach combines cutting-edge technology with strategic thinking to create custom web, mobile, and digital marketing solutions that yield measurable results.
            </p>
            <Button variant="primary" size="lg" className="rounded-pill px-4">
              Learn More About Us
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};



// --- Certifications.jsx ---

const certificationsData = [
  {
    id: 1,
    name: 'AWS Certified',
    subtitle: 'Cloud Expertise & Solutions',
    image: 'https://minswaysolutions.com/images-new/certifications/aws.png',
  },
  {
    id: 2,
    name: 'ISACA Certified',
    subtitle: 'Information Security & Auditing',
    image: 'https://minswaysolutions.com/images-new/certifications/Isaca.png',
  },
  {
    id: 3,
    name: 'Oracle Certified',
    subtitle: 'Database Management & Architecture',
    image: 'https://minswaysolutions.com/images-new/certifications/Oracle.png',
  },
  {
    id: 4,
    name: 'Microsoft Certified',
    subtitle: 'Enterprise Solutions & Integration',
    image: 'https://minswaysolutions.com/images-new/certifications/microsoft.png',
  }
];

const Certifications = () => {
  return (
    <section className="certifications-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-3" style={{ color: '#104c8a' }}>Our Global Certifications</h2>
          <div className="mx-auto bg-primary mb-5" style={{ width: '80px', height: '3px' }}></div>
        </div>
        
        <Row className="g-4">
          {certificationsData.map((cert) => (
            <Col key={cert.id} md={6} lg={3}>
              <div className="flip-card-container">
                <div className="flip-card-inner">
                  {/* Front Side - Shows the logo */}
                  <div className="flip-card-front">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="cert-img-front"
                    />
                  </div>
                  {/* Back Side - Shows the text */}
                  <div className="flip-card-back">
                    <h3 className="cert-back-title">{cert.name}</h3>
                    <p className="cert-back-subtitle">{cert.subtitle}</p>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};



// --- ClientLogos.jsx ---

const clients = [
  { id: 1, name: 'Southern Decors', image: 'https://minswaysolutions.com/new-index-images/southerndecors.png' },
  { id: 2, name: 'ASD', image: 'https://minswaysolutions.com/new-index-images/asd.png' },
  { id: 3, name: 'ASD 2', image: 'https://minswaysolutions.com/new-index-images/asd.png' },
  { id: 4, name: 'Vel Tech', image: 'https://minswaysolutions.com/new-index-images/veltech.png' },
  { id: 5, name: 'Thayar Dairy', image: 'https://minswaysolutions.com/new-index-images/thayardairy.png' },
  { id: 6, name: 'Elshaddai', image: 'https://minswaysolutions.com/new-index-images/elshaddai.png' }
];

const ClientLogos = () => {
  // Duplicate for seamless infinite scrolling
  const duplicatedClients = [...clients, ...clients];

  return (
    <section style={{ padding: '60px 0', backgroundColor: '#ffffff', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9', overflow: 'hidden' }}>
      <Container>
        <Row className="justify-content-center mb-4">
          <Col lg={12} className="text-center">
             <h6 style={{ color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '2px' }}>
                Trusted by Innovative Companies Worldwide
             </h6>
          </Col>
        </Row>
        
        <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
          {/* Gradient masks for smooth fade effect at edges */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '100px', background: 'linear-gradient(to right, #ffffff, transparent)', zIndex: 2 }}></div>
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '100px', background: 'linear-gradient(to left, #ffffff, transparent)', zIndex: 2 }}></div>
          
          <motion.div
            style={{ display: 'flex', width: 'max-content', gap: '80px', padding: '20px 0' }}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          >
            {duplicatedClients.map((client, index) => (
              <div 
                key={`${client.id}-${index}`} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '180px',
                  filter: 'grayscale(100%) opacity(0.7)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'grayscale(0%) opacity(1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'grayscale(100%) opacity(0.7)';
                }}
              >
                <img 
                  src={client.image} 
                  alt={client.name} 
                  style={{ maxWidth: '100%', maxHeight: '70px', objectFit: 'contain' }} 
                />
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};



// --- Contact.jsx ---

const Contact = () => {
  return (
    <section id="contact" className="py-5 position-relative">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="glass-panel p-5 rounded-4 position-relative z-2 shadow-lg">
              <div className="text-center mb-5">
                <h6 className="text-glow-blue text-uppercase fw-bold mb-2" style={{ color: '#00e5ff', letterSpacing: '2px' }}>
                  Initiate Sequence
                </h6>
                <h2 className="display-6 fw-bold text-white">Contact Command</h2>
              </div>

              <Form>
                <Row className="g-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="IDENTIFICATION (NAME)"
                        className="glow-input py-3 rounded-1 bg-transparent text-white border-secondary"
                        style={{ letterSpacing: '1px' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Control
                        type="email"
                        placeholder="TRANSMISSION ID (EMAIL)"
                        className="glow-input py-3 rounded-1 bg-transparent text-white border-secondary"
                        style={{ letterSpacing: '1px' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        placeholder="ENTER DIRECTIVE (MESSAGE)..."
                        className="glow-input py-3 rounded-1 bg-transparent text-white border-secondary"
                        style={{ letterSpacing: '1px' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12} className="text-center mt-5">
                    <Button className="cyber-btn rounded-pill px-5 py-3 fw-bold d-inline-flex align-items-center gap-2 text-uppercase w-100 justify-content-center" style={{ letterSpacing: '2px', maxWidth: '300px' }}>
                      Transmit Data <Send size={18} />
                    </Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};



// --- ExpertiseServices.jsx ---

const servicesData = [

  {
    id: 'ecommerce',
    tabTitle: 'Ecommerce\nDevelopment',
    icon: ShoppingCart,
    bgGradient: 'linear-gradient(135deg, #026d94 0%, #013f56 100%)',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
    midDesc: 'Our dedicated team of web Designers in Chennai excels in web design, web development, e-commerce websites, logo design, custom development, SEO, and SMM, ensuring top-notch services.',
    title: 'Ecommerce Development\nin Chennai',
    pills: ['Wordpress', 'Shopify', 'Woo commerce'],
    pillsColor: '#4bb8f9',
    desc1: "Our field of expertise is offering complete e-commerce website in Chennai that are customized to your company's specific requirements. To compete in the ever-changing world of online retail, you need to have a strong foundation and plan in place.",
    desc2: "Empowering e-commerce success with tailored strategies and support for startups and established brands alike."
  },
  {
    id: 'mobile-app',
    tabTitle: 'Mobile\nApplication',
    icon: Smartphone,
    bgGradient: 'linear-gradient(135deg, #4b1b86 0%, #2f0b5c 100%)',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    midDesc: 'Our expert team of mobile app developers excels in building robust, scalable, and intuitive mobile applications for Android and iOS platforms to help you reach a wider audience.',
    title: 'Mobile Application\nDevelopment in Chennai',
    pills: ['iOS App', 'Android App', 'Flutter', 'React Native'],
    pillsColor: '#4bb8f9',
    desc1: "We build high-performing, secure, and user-friendly mobile applications tailored to your business needs, offering seamless experiences across all devices.",
    desc2: "From concept to deployment, our team of skilled developers ensures your app stands out in the crowded marketplace with cutting-edge technology and innovative design."
  },
  {
    id: 'web-design',
    tabTitle: 'Web Design &\nDevelopment',
    icon: Layout,
    // bgGradient: 'linear-gradient(135deg, #5cb85c 0%, #4ca034 100%)',
    bgGradient: 'linear-gradient(135deg, #026d94 0%, #013f56 100%)',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
    midDesc: 'Our dedicated team of web Designers in Chennai excels in web design, web development, e-commerce websites, logo design, custom development, SEO, and SMM, ensuring top-notch services.',
    title: 'Web Design & Development\nin Chennai',
    pills: ['Startups', 'Corporate', 'Redesign', 'Custom'],
    pillsColor: '#4bb8f9',
    desc1: "We're experts at providing custom web design and web development services in Chennai that are made according to the needs and objectives of each client.",
    desc2: "Together, our skilled team of strategists, Web developers in Chennai, and Web designers in Chennai conceptualizes, designs, and launches unique websites that are not only aesthetically pleasing but also offer outstanding functionality and performance."
  },
  {
    id: 'digital-marketing',
    tabTitle: 'Digital\nMarketing',
    icon: Megaphone,
    bgGradient: 'linear-gradient(135deg, #2783d7 0%, #1664ab 100%)',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80',
    midDesc: 'Our dedicated team of web Designers in Chennai excels in web design, web development, e-commerce websites, logo design, custom development, SEO, and SMM, ensuring top-notch services.',
    title: 'Digital Marketing in\nChennai',
    pills: ['SEO', 'Google Ad words', 'Social Media'],
    pillsColor: '#4bb8f9',
    desc1: "We're not just about delivering services, we're about crafting digital experiences that resonate with your audience and drive tangible results for your business.",
    desc2: ""
  }
];

const ExpertiseServices = () => {
  const [activeTab, setActiveTab] = useState(servicesData[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((currentTab) => {
        const currentIndex = servicesData.findIndex(tab => tab.id === currentTab.id);
        const nextIndex = (currentIndex + 1) % servicesData.length;
        return servicesData[nextIndex];
      });
    }, 4000); // Auto-rotate every 4 seconds

    return () => clearInterval(interval);
  }, [activeTab]);

  return (
    <section
      className="expertise-services py-5 text-white"
      style={{
        background: activeTab.bgGradient,
        transition: 'background 0.5s ease-in-out',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <Container fluid className="py-4 px-lg-5">
        <Row className="gy-5">
          {/* Left Sidebar */}
          <Col lg={3} className="pe-lg-4">
            <h5 className="fw-bold mb-4 ps-3 text-uppercase" style={{ fontSize: '1.3rem' }}>EXPERTISE SERVICES</h5>
            <div className="d-flex flex-column gap-2">
              {servicesData.map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeTab.id === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab)}
                    className={`btn text-start text-white border-0 py-3 px-3 d-flex align-items-center gap-3 rounded-4 transition-all expertise-tab-btn ${isActive ? 'active-tab shadow-sm' : ''
                      }`}
                    style={{ fontWeight: isActive ? '700' : '500', fontSize: '1.05rem' }}
                  >
                    <div className="tab-icon-wrapper p-2 rounded-3 d-flex align-items-center justify-content-center">
                      <IconComponent size={24} />
                    </div>
                    <span style={{ whiteSpace: 'pre-line', lineHeight: '1.2' }}>{tab.tabTitle}</span>
                  </button>
                );
              })}
            </div>
          </Col>

          {/* Middle Content */}
          <Col lg={5} className="d-flex flex-column align-items-center justify-content-center px-lg-4">
            <div className="text-center w-100 position-relative mb-4 expertise-img-wrapper" style={{ height: '300px' }}>
              <div
                className="position-absolute w-100 h-100 rounded-circle opacity-25 expertise-glow"
                style={{ backgroundColor: 'white', transform: 'scale(0.8)', filter: 'blur(40px)' }}
              ></div>
              <img
                src={activeTab.image}
                alt={activeTab.title}
                className="img-fluid rounded-4 shadow-lg position-relative z-1 object-fit-cover"
                style={{ width: '100%', height: '100%', maxHeight: '300px', objectPosition: 'center' }}
              />
            </div>

            <div className="bg-dark bg-opacity-25 rounded-4 p-4 text-center border border-white border-opacity-10 shadow-sm w-100">
              <p className="mb-0 fs-6" style={{ color: 'rgba(255,255,255,0.9)' }}>
                {activeTab.midDesc}
              </p>
            </div>
          </Col>

          {/* Right Content */}
          <Col lg={4} className="d-flex flex-column justify-content-center ps-lg-4">
            <h2 className="fw-bold mb-4" style={{ whiteSpace: 'pre-line', lineHeight: '1.2', fontSize: '1.5rem' }}>
              {activeTab.title}
            </h2>

            <div className="d-flex flex-wrap gap-2 mb-4">
              {activeTab.pills.map((pill, idx) => (
                <span
                  key={idx}
                  className="badge py-2 px-3 fw-normal"
                  style={{ backgroundColor: activeTab.pillsColor, fontSize: '0.9rem' }}
                >
                  {pill}
                </span>
              ))}
            </div>

            <p className="mb-4 text-white" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
              {activeTab.desc1}
            </p>

            {activeTab.desc2 && (
              <p className="mb-4 text-white" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                {activeTab.desc2}
              </p>
            )}

            <div className="mt-2">
              <Button
                variant="success"
                size="lg"
                className="rounded-pill d-inline-flex align-items-center gap-3 px-4 py-2 border-0 shadow expertise-btn"
                style={{ backgroundColor: '#2eac3b' }}
              >
                <span className="fw-semibold text-white">Uncover Our Expertise</span>
                <span className="bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px' }}>
                  <ArrowRight size={18} color="#2eac3b" />
                </span>
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};



// --- HeroCarousel.jsx ---

const HeroCarousel = () => {
  return (
    <Carousel fade className="hero-carousel">
      <Carousel.Item interval={3000}>
        <img
          className="d-block w-100"
          src={ban1}
          alt="First slide banner"
          style={{ objectFit: 'cover', minHeight: '200px' }}
        />

      </Carousel.Item>
      <Carousel.Item interval={3000}>
        <img
          className="d-block w-100"
          src={ban2}
          alt="Second slide banner"
          style={{ objectFit: 'cover', minHeight: '200px' }}
        />

      </Carousel.Item>
      <Carousel.Item interval={3000}>
        <img
          className="d-block w-100"
          src={ban3}
          alt="Third slide banner"
          style={{ objectFit: 'cover', minHeight: '200px' }}
        />

      </Carousel.Item>
    </Carousel>
  );
};



// --- HoverAccordionSection.jsx ---

const HoverAccordionSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const panels = [
    {
      num: '001.',
      badge: 'Growth Marketing',
      title: 'Digital\nMarketing',
      desc: 'Boost your online presence with powerful digital marketing strategies convert your target audience. Our data-driven approach combines SEO, paid advertising, and content marketing to drive measurable business growth.',
    },
    {
      num: '002.',
      badge: 'PPC Advertising',
      title: 'Google Ads',
      desc: 'Maximize your ROI with targeted Google Ads campaigns. We optimize bidding strategies and ad copy to ensure you reach high-intent customers exactly when they are searching for your services.',
    },
    {
      num: '003.',
      badge: 'Social Growth',
      title: 'Social Media\nManagement',
      desc: 'Build a loyal community and elevate your brand voice across all major social platforms. We handle content creation, scheduling, and community engagement.',
    },
    {
      num: '004.',
      badge: 'Paid Social',
      title: 'Meta Ads',
      desc: 'Leverage the immense user base of Facebook and Instagram. Our Meta Ads experts design high-converting funnels to retarget and capture leads effectively.',
    }
  ];

  return (
    <section className="hover-accordion-section py-0 bg-dark">
      <Container fluid className="px-0">
        <div className="accordion-container position-relative">
          {/* Background Image spanning the whole container */}
          <div className="accordion-bg"></div>

          <div className="d-flex flex-column flex-md-row w-100 h-100 position-relative z-1">
            {panels.map((panel, index) => (
              <div
                key={index}
                className={`accordion-panel d-flex flex-column justify-content-between position-relative ${hoveredIndex === index ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Default State Content */}
                <div className="panel-default p-4 p-lg-5 d-flex flex-column justify-content-between h-100">
                  <div className="fs-5 text-white fw-bold opacity-100 mt-2">{panel.num}</div>
                  <div className="mt-auto">
                    <span className="badge rounded-pill border border-light text-light px-3 py-2 mb-3 fw-normal" style={{ backgroundColor: 'transparent', fontSize: '0.8rem' }}>
                      {panel.badge}
                    </span>
                    <h2 className="text-white fw-bolder mb-4 lh-sm" style={{ whiteSpace: 'pre-line', fontSize: '2rem', letterSpacing: '-1px' }}>{panel.title}</h2>
                    <ArrowUpRight size={32} style={{ color: '#cddc39' }} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Hover Overlay Content */}
                <div className={`panel-overlay p-4 p-lg-5 d-flex flex-column ${hoveredIndex === index ? 'active' : ''}`}>
                  <span className="badge rounded-pill border border-light text-light px-3 py-2 mb-4 align-self-start fw-normal" style={{ backgroundColor: 'rgba(255,255,255,0.1)', fontSize: '0.8rem' }}>
                    {panel.badge}
                  </span>
                  <h2 className="text-white fw-bolder mb-4 lh-sm" style={{ whiteSpace: 'pre-line', fontSize: '2.5rem', letterSpacing: '-1px' }}>
                    {panel.title} <span style={{ color: '#ff5722' }}>.</span>
                  </h2>
                  <p className="text-white-50 mb-5 lh-lg" style={{ fontSize: '1rem', fontWeight: 300 }}>
                    {panel.desc}
                  </p>
                  <button className="btn rounded-pill mt-auto align-self-start text-white d-flex align-items-center justify-content-center hover-scale" style={{ backgroundColor: '#ff5722', border: 'none', width: '60px', height: '40px' }}>
                    <ArrowUpRight size={24} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};



// --- IndustriesCarousel.jsx ---

const IndustriesCarousel = () => {
  const industries = [
    { title: "Healthcare", img: "https://www.yulanto.com/home-assets/img/portfolio/health-care.webp", projects: 4 },
    { title: "Construction", img: "https://www.yulanto.com/home-assets/img/portfolio/architec.webp", projects: 12 },
    { title: "Hospitality", img: "https://www.yulanto.com/home-assets/img/portfolio/hospitality.webp", projects: 8 },
    { title: "IT/Software", img: "https://www.yulanto.com/home-assets/img/portfolio/IT.webp", projects: 6 },
    { title: "Realestate", img: "https://www.yulanto.com/home-assets/img/portfolio/Real-estate.webp", projects: 15 },
  ];

  return (
    <section id="industry" className="py-5" style={{ backgroundColor: '#0d5b80', color: 'white', overflow: 'hidden' }}>
      <Container>
        <Row className="align-items-center">
          <Col lg={5} className="mb-5 mb-lg-0 z-1">
            <h2 className="display-5 fw-bold mb-2">INDUSTRIES WE SERVE</h2>
            <h5 className="mb-4" style={{ color: '#00e5ff' }}>Startups or Corporate, We have done it all</h5>

            <p className="fs-5 fw-semibold mb-3">
              With our extensive knowledge and expertise, we have served in a wide range of industry verticals.
            </p>
            <p className="mb-5" style={{ color: 'rgb(255 255 255 / 88%)' }}>
              We have successfully delivered top-notch web design and web development services to a diverse range of clients spanning various industries. By harnessing their potential, we have empowered them to enhance their market presence and boost their revenue.
            </p>

            <Button variant="info" size="lg" className="rounded-pill fw-bold text-white shadow-sm" style={{ backgroundColor: '#40c4ff', border: 'none' }}>
              <span className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center me-2 text-info" style={{ width: '24px', height: '24px' }}>
                <ArrowUpRight size={16} />
              </span>
              Explore Our Portfolio
            </Button>
          </Col>
          <Col lg={7}>
            <Swiper
              effect={'coverflow'}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={'auto'}
              loop={true}
              speed={1000}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              coverflowEffect={{
                rotate: 15,
                stretch: 0,
                depth: 250,
                modifier: 1.5,
                slideShadows: true,
              }}
              pagination={{ clickable: true, dynamicBullets: true }}
              modules={[EffectCoverflow, Pagination, Autoplay]}
              className="industries-swiper pb-5"
            >
              {industries.map((ind, index) => (
                <SwiperSlide key={index} style={{ width: '320px', height: '450px' }}>
                  <div className="position-relative w-100 h-100 rounded-4 overflow-hidden shadow-lg" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                    <img
                      src={ind.img}
                      alt={ind.title}
                      className="w-100 h-100 object-fit-cover"
                      style={{ transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
                      onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                    <div className="position-absolute bottom-0 w-100 p-4" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)' }}>
                      <h3 className="text-white fw-bold mb-2 text-uppercase" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}>{ind.title}</h3>
                      <div className="d-flex align-items-center text-light">
                        <span className="me-2 fs-5 fw-medium">{ind.projects} Projects</span>
                        <div className="bg-info rounded-circle shadow-sm" style={{ width: '12px', height: '12px', boxShadow: '0 0 10px #00e5ff' }}></div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </Col>
        </Row>
      </Container>
    </section>
  );
};



// --- MobileApplications.jsx ---

const mobileAppsData = [
  {
    id: 1,
    title: 'Builds Kart',
    category: 'E-Commerce App',
    url: 'https://buildskart.com',
    tags: ['React Native', 'Node.js', 'Firebase'],
    subtitle: 'Comprehensive ecommerce solution for all your construction needs.',
    image: 'https://minswaysolutions.com/images/img/a1.webp',
    color: '#0284c7'
  },
  {
    id: 2,
    title: 'Mobile Development',
    category: 'Corporate App',
    url: 'https://mobile.minswaysolutions.com',
    tags: ['Flutter', 'Dart', 'Redux'],
    subtitle: 'Innovative and scalable mobile apps built for the modern marketplace.',
    image: 'https://minswaysolutions.com/new-index-images/mobile_development.jpg',
    color: '#0d9488'
  },
  {
    id: 3,
    title: 'Aqua Care',
    category: 'Utility App',
    url: 'https://aquacare.app',
    tags: ['Swift', 'iOS', 'CoreData'],
    subtitle: 'Manage and schedule your water delivery with ease and secure payment options.',
    image: 'http://minswaysolutions.com/assets/images/mobile-apps/aqua-care.jpg',
    color: '#3b82f6'
  },
  {
    id: 4,
    title: 'Custom App Solutions',
    category: 'Enterprise App',
    url: 'https://custom.minsway.com/mobile',
    tags: ['Kotlin', 'Android', 'GraphQL'],
    subtitle: 'Agile software development tailored for your unique business logic.',
    image: 'https://minswaysolutions.com/new-bn-images/mw26.jpg',
    color: '#8b5cf6'
  }
];

const TiltCard = ({ app }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map coordinate offsets to rotations (limit tilt angle to 10 deg)
  const rotateX = useTransform(y, [-150, 150], [10, -10]);
  const rotateY = useTransform(x, [-150, 150], [-10, 10]);

  const handleMouseMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate cursor coordinate offset from center
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className="h-100">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          background: '#ffffff',
          border: '1px solid rgba(15,23,42,0.06)',
          boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.05)',
          cursor: 'pointer'
        }}
        className="d-flex flex-column h-100 p-4 rounded-4"
        whileHover={{ boxShadow: '0 30px 60px -15px rgba(0,0,0,0.1)' }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {/* Simple Rounded Frame mockup with Parallax translation Z */}
        <div
          className="position-relative w-100 mb-4"
          style={{
            borderRadius: '16px',
            border: '1px solid rgba(15,23,42,0.12)',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.06)',
            overflow: 'hidden',
            backgroundColor: '#f1f5f9',
            transform: 'translateZ(30px)',
            transformStyle: "preserve-3d"
          }}
        >
          {/* Content Screenshot */}
          <div className="mobile-app-img-container" style={{ overflow: 'hidden' }}>
            <img
              src={app.image}
              alt={app.title}
              className="w-100 h-100"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        </div>

        {/* Card Metadata & Details with Parallax translation Z */}
        <div className="text-start mt-2" style={{ transform: 'translateZ(15px)' }}>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="fw-semibold text-uppercase" style={{ fontSize: '0.75rem', color: app.color, letterSpacing: '0.5px' }}>
              {app.category}
            </span>
            <Smartphone size={14} className="text-muted" />
          </div>

          <h3 className="h5 fw-bold text-dark mb-2" style={{ color: '#0f172a', letterSpacing: '-0.01em' }}>
            {app.title}
          </h3>

          <p className="text-secondary mb-3" style={{ fontSize: '0.85rem', lineHeight: '1.5', minHeight: '45px' }}>
            {app.subtitle}
          </p>

          {/* Tags */}
          <div className="d-flex flex-wrap gap-1.5 mb-3">
            {app.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded text-secondary"
                style={{
                  fontSize: '0.7rem',
                  background: '#f1f5f9',
                  border: '1px solid rgba(15,23,42,0.04)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Explore Button */}
          <Button
            variant="link"
            className="p-0 text-decoration-none d-flex align-items-center gap-1.5 fw-semibold"
            style={{ color: app.color, fontSize: '0.85rem' }}
          >
            View Project <ArrowUpRight size={14} />
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

const MobileApplications = () => {
  return (
    <section className="py-6 position-relative overflow-hidden" style={{ backgroundColor: '#f8fafc' }}>
      {/* Mesh light backgrounds */}
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(14,165,233,0.04) 0%, rgba(255,255,255,0) 70%)',
          top: '-15%',
          right: '20%',
          zIndex: 0
        }}
      ></div>
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.03) 0%, rgba(255,255,255,0) 70%)',
          bottom: '-15%',
          left: '10%',
          zIndex: 0
        }}
      ></div>

      <Container className="position-relative z-1">
        <div className="text-center mb-5">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="text-uppercase fw-bold px-3 py-1.5 rounded-pill mb-3 d-inline-block shadow-sm"
              style={{
                fontSize: '0.75rem',
                letterSpacing: '1.5px',
                color: '#0284c7',
                backgroundColor: '#e0f2fe',
                border: '1px solid rgba(186,230,253,0.5)'
              }}
            >
              Our Mobile Creations
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="display-4 fw-bold text-dark mb-2"
            style={{ color: '#0f172a', letterSpacing: '-0.03em', fontSize: '2.5rem' }}
          >
            Mobile App Portfolio
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-3 mb-4"
            style={{ width: '80px', height: '4px', backgroundColor: '#0284c7', borderRadius: '2px', transformOrigin: 'center' }}
          ></motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lead text-secondary mx-auto"
            style={{ maxWidth: '800px', fontSize: '1.05rem', lineHeight: '1.7', color: '#64748b' }}
          >
            Explore our showcase of robust mobile enterprise solutions, native apps, and high-performance cross-platform apps built for our clients.
          </motion.p>
        </div>

        {/* 3D Tilt Cards Auto Carousel */}
        <div className="mx-auto" style={{ paddingBottom: '2rem' }}>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="w-100 py-3 portfolio-swiper"
          >
            {mobileAppsData.map((app) => (
              <SwiperSlide key={app.id} style={{ height: 'auto' }}>
                <TiltCard app={app} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};



// --- OurProcess.jsx ---

const processSteps = [
  {
    id: '01',
    title: 'Discussion',
    desc: 'We map out your ideas, requirements, and vision to prepare a foolproof plan of action.',
    icon: Users,
  },
  {
    id: '02',
    title: 'Designing',
    desc: 'Our design team crafts a pixel-perfect, premium prototype that aligns with your brand concept.',
    icon: Network,
  },
  {
    id: '03',
    title: 'Development',
    desc: 'Expert developers write robust, scalable code to bring the designs to life flawlessly.',
    icon: Code,
  },
  {
    id: '04',
    title: 'Launch',
    desc: 'After rigorous testing, we deploy your project and get your business up and running.',
    icon: Rocket,
  }
];

const OurProcess = () => {
  return (
    <section className="our-process-section">
      <Container className="position-relative z-1">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold text-dark" style={{ color: '#0d47a1' }}>Our Proven Process</h2>
          <div className="mx-auto mt-2 mb-4" style={{ width: '80px', height: '3px', backgroundColor: '#00d2ff' }}></div>
          <p className="lead text-dark mx-auto" style={{ maxWidth: '900px', fontSize: '1rem', fontWeight: 500 }}>
            From initial discussion to final launch, we follow a transparent and efficient process to bring your vision to life flawlessly.
          </p>
        </div>

        <div className="process-track mt-5">
          <Row className="g-4">
            {processSteps.map((step, index) => {
              const IconComp = step.icon;
              return (
                <Col md={6} lg={3} key={index} className="position-relative">
                  <div className="process-card">
                    <div className="process-step-number">{step.id}</div>

                    <div className="process-icon-box">
                      <IconComp size={32} strokeWidth={1.5} />
                    </div>

                    <h5 className="process-title">{step.title}</h5>
                    <p className="process-desc">
                      {step.desc}
                    </p>
                  </div>

                  {/* Arrow pointing to the next step, hidden on the last step and small screens */}
                  {index < processSteps.length - 1 && (
                    <div className="process-arrow d-none d-lg-block">
                      <ChevronRight size={40} strokeWidth={1} />
                    </div>
                  )}
                </Col>
              );
            })}
          </Row>
        </div>
      </Container>
    </section>
  );
};



// --- Services.jsx ---

const Services = () => {
  const [showMore, setShowMore] = useState(false);

  const primaryServices = [
    {
      title: "Website Development",
      img: websiteImg,
    },
    {
      title: "Mobile App Development",
      img: mobileImg,
    },
    {
      title: "Digital Marketing",
      img: digitalMarketingImg,
    },
    {
      title: "Cloud Hosting",
      img: cloudImg,
    }
  ];

  const additionalServices = [
    {
      title: "AI Intelligence",
      img: aiImg,
    },
    {
      title: "Ecommerce",
      img: ecommerceImg,
    },
    {
      title: "Branding",
      img: brandingImg,
    },
    {
      title: "Certificates",
      img: certificatesImg,
    }
  ];

  const renderServiceCards = (services) => (
    services.map((service, index) => (
      <Col md={6} lg={3} key={index} className="mb-4">
        <div className="position-relative overflow-hidden rounded-4 shadow-sm hover-effect h-100" style={{ minHeight: '370px' }}>
          <img
            src={service.img}
            alt={service.title}
            className="w-100 h-100 position-absolute"
            style={{ objectFit: 'cover', top: 0, left: 0 }}
          />
          <div className="position-absolute w-100 h-100 p-4 d-flex flex-column justify-content-start align-items-center text-center"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.7) 100%)' }}>
            <h4 className="fw-bold text-white mt-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', fontSize: '18px' }}>{service.title}</h4>
          </div>
        </div>
      </Col>
    ))
  );

  return (
    <section id="services" className="py-5 bg-white">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold text-dark" style={{ color: '#0d47a1' }}>Capabilities & Solutions</h2>
          <div className="mx-auto mt-2 mb-4" style={{ width: '80px', height: '3px', backgroundColor: '#00d2ff' }}></div>
          <p className="lead text-dark mx-auto" style={{ maxWidth: '900px', fontSize: '1rem', fontWeight: 500 }}>
            We deliver a comprehensive set of Professional In demand custom software development services from dedicated developers with vast Industry-specific experience delivering high-end solutions with an agile approach.
          </p>
        </div>

        <Row className="g-4">
          {renderServiceCards(primaryServices)}
          {showMore && renderServiceCards(additionalServices)}
        </Row>

        <div className="text-center mt-5">
          <Button
            variant="primary"
            className="px-4 py-2 fw-bold rounded-1 text-uppercase text-white"
            style={{ background: 'linear-gradient(90deg, rgb(9 116 139) 0%, rgb(11 40 80) 100%)', border: 'none', letterSpacing: '1px' }}
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? 'VIEW LESS SERVICES' : 'VIEW ALL SERVICES'}
          </Button>
        </div>
      </Container>
    </section>
  );
};



// --- Testimonials.jsx ---

const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'CEO, TechInnovate',
    image: 'https://i.pravatar.cc/150?img=47',
    content: 'Minsway Solutions transformed our digital presence completely. Their attention to detail and innovative approach to web development helped us increase our online conversions by over 150% in just three months.',
    rating: 5,
  },
  {
    id: 2,
    name: 'David Chen',
    role: 'CTO, GlobalLogistics',
    image: 'https://i.pravatar.cc/150?img=11',
    content: 'Working with this team was a game-changer for our internal operations. They built a custom CRM that perfectly aligned with our complex workflow, saving our team countless hours every week.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Founder, EcoStyle',
    image: 'https://i.pravatar.cc/150?img=5',
    content: 'The e-commerce platform they developed for us is simply stunning. It\'s fast, reliable, and provides an incredible user experience. Our customers love it, and our sales have never been better.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Marcus Johnson',
    role: 'Director, HealthPlus',
    image: 'https://i.pravatar.cc/150?img=68',
    content: 'Their mobile application development team is top-notch. They took our vague ideas and turned them into a polished, intuitive app that our patients use daily. Truly exceptional service.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Sarah Jenkins',
    role: 'CEO, TechInnovate',
    image: 'https://i.pravatar.cc/150?img=47',
    content: 'Minsway Solutions transformed our digital presence completely. Their attention to detail and innovative approach to web development helped us increase our online conversions by over 150% in just three months.',
    rating: 5,
  },
  {
    id: 6,
    name: 'David Chen',
    role: 'CTO, GlobalLogistics',
    image: 'https://i.pravatar.cc/150?img=11',
    content: 'Working with this team was a game-changer for our internal operations. They built a custom CRM that perfectly aligned with our complex workflow, saving our team countless hours every week.',
    rating: 5,
  },
  {
    id: 7,
    name: 'Emily Rodriguez',
    role: 'Founder, EcoStyle',
    image: 'https://i.pravatar.cc/150?img=5',
    content: 'The e-commerce platform they developed for us is simply stunning. It\'s fast, reliable, and provides an incredible user experience. Our customers love it, and our sales have never been better.',
    rating: 5,
  },
  {
    id: 8,
    name: 'Marcus Johnson',
    role: 'Director, HealthPlus',
    image: 'https://i.pravatar.cc/150?img=68',
    content: 'Their mobile application development team is top-notch. They took our vague ideas and turned them into a polished, intuitive app that our patients use daily. Truly exceptional service.',
    rating: 5,
  }
];

const Testimonials = () => {
  return (
    <section 
      className="testimonials-section py-5" 
      style={{ 
        padding: '100px 0', 
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', 
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position: 'absolute', top: '-100px', left: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.1)', filter: 'blur(80px)' }}></div>
      <div style={{ position: 'absolute', bottom: '-100px', right: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', filter: 'blur(80px)' }}></div>

      <Container style={{ position: 'relative', zIndex: 1 }}>
        <Row className="justify-content-center mb-5">
          <Col lg={8} className="text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="text-uppercase fw-bold px-3 py-1.5 rounded-pill mb-3 d-inline-block shadow-sm"
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '1.5px',
                  color: '#0284c7',
                  backgroundColor: '#e0f2fe',
                  border: '1px solid rgba(186,230,253,0.5)'
                }}
              >
                Client Stories
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="display-4 fw-bold text-dark mb-2"
              style={{ color: '#0f172a', letterSpacing: '-0.03em', fontSize: '2.5rem' }}
            >
              Loved by Visionaries
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mx-auto mt-3 mb-4"
              style={{ width: '80px', height: '4px', backgroundColor: '#0284c7', borderRadius: '2px', transformOrigin: 'center' }}
            ></motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lead text-secondary mx-auto"
              style={{ maxWidth: '800px', fontSize: '1.05rem', lineHeight: '1.7', color: '#64748b' }}
            >
              Discover how we've helped forward-thinking companies transform their digital presence and achieve their boldest goals.
            </motion.p>
          </Col>
        </Row>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 15,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: false,
            }}
            loop={true}
            speed={1200}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="testimonials-swiper"
            style={{ paddingBottom: '60px', paddingTop: '20px' }}
          >
            {testimonialsData.map((testimonial) => (
              <SwiperSlide key={testimonial.id} style={{ width: '420px', maxWidth: '90vw', height: 'auto' }}>
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.4)',
                    borderRadius: '24px',
                    boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)',
                    padding: '40px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 30px 50px -15px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 20px 40px -15px rgba(0,0,0,0.05)';
                  }}
                >
                  <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.05, transform: 'rotate(10deg)' }}>
                    <Quote size={120} color="#0284c7" />
                  </div>

                  <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="#fbbf24" color="#fbbf24" />
                    ))}
                  </div>

                  <p style={{
                    fontSize: '1.1rem',
                    color: '#334155',
                    lineHeight: '1.8',
                    marginBottom: '30px',
                    position: 'relative',
                    zIndex: 1,
                    flex: 1
                  }}>
                    "{testimonial.content}"
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        marginRight: '16px',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                      }}
                    />
                    <div>
                      <h5 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: '#0f172a' }}>
                        {testimonial.name}
                      </h5>
                      <span style={{ fontSize: '0.9rem', color: '#0284c7', fontWeight: '500' }}>
                        {testimonial.role}
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </Container>
    </section>
  );
};



// --- WebApplications.jsx ---

const webAppsData = [
  {
    id: 1,
    title: 'Amoga Mart',
    category: 'E-Commerce Portal',
    url: 'https://amogamart.com',
    tags: ['React', 'Node.js', 'Tailwind CSS'],
    subtitle: 'Comprehensive ecommerce solution for all your retail shopping needs.',
    image: 'https://minswaysolutions.com/new-index-images/images-new/amogamart.jpeg',
    color: '#0284c7'
  },
  {
    id: 2,
    title: 'Minsway Web platform',
    category: 'Corporate Website',
    url: 'https://minswaysolutions.com',
    tags: ['Vite', 'Framer Motion', 'Vanilla CSS'],
    subtitle: 'Innovative and scalable web apps built for the modern digital marketplace.',
    image: 'https://minswaysolutions.com/new-index-images/images-new/m2.png',
    color: '#0d9488'
  },
  {
    id: 3,
    title: 'Corporate Admin Portal',
    category: 'Enterprise CRM',
    url: 'https://portal.minsway.com',
    tags: ['React', 'Chart.js', 'PostgreSQL'],
    subtitle: 'Manage and schedule your business operations and employee rosters with ease.',
    image: 'https://minswaysolutions.com/new-index-images/images-new/m3.png',
    color: '#3b82f6'
  },
  {
    id: 4,
    title: 'Custom Web Solutions',
    category: 'Web App',
    url: 'https://custom.minsway.com',
    tags: ['Next.js', 'GraphQL', 'AWS'],
    subtitle: 'Agile software development tailored specifically for your unique business logic.',
    image: 'https://minswaysolutions.com/new-index-images/images-new/m1.png',
    color: '#8b5cf6'
  },
  {
    id: 5,
    title: 'Enterprise SaaS Platform',
    category: 'SaaS Suite',
    url: 'https://saas.minsway.com',
    tags: ['React', 'Supabase', 'Material UI'],
    subtitle: 'High-performance cloud-based solutions for global enterprise clients.',
    image: 'https://minswaysolutions.com/new-index-images/images-new/m4.png',
    color: '#ec4899'
  },
  {
    id: 6,
    title: 'Digital Interfaces Hub',
    category: 'UI/UX Showroom',
    url: 'https://ux.minsway.com',
    tags: ['Figma', 'Framer', 'Three.js'],
    subtitle: 'Beautiful and responsive interactive designs that deeply engage your audience.',
    image: 'https://minswaysolutions.com/new-index-images/images-new/m5.png',
    color: '#f43f5e'
  }
];

const TiltCardWeb = ({ app }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map coordinate offsets to rotations (limit tilt angle to 10 deg)
  const rotateX = useTransform(y, [-150, 150], [10, -10]);
  const rotateY = useTransform(x, [-150, 150], [-10, 10]);

  const handleMouseMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate cursor coordinate offset from center
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className="h-100">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          background: '#ffffff',
          border: '1px solid rgba(15,23,42,0.06)',
          boxShadow: '0 15px 35px -10px rgba(0, 0, 0, 0.05)',
          cursor: 'pointer'
        }}
        className="d-flex flex-column h-100 p-4 rounded-4"
        whileHover={{ boxShadow: '0 30px 60px -15px rgba(0,0,0,0.1)' }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {/* CSS Web Browser Frame mockup with Parallax translation Z */}
        <div
          className="position-relative w-100 mb-4"
          style={{
            borderRadius: '12px',
            border: '1px solid rgba(15,23,42,0.12)',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.06)',
            overflow: 'hidden',
            backgroundColor: '#f1f5f9',
            transform: 'translateZ(30px)',
            transformStyle: "preserve-3d"
          }}
        >
          {/* Browser Bar Header */}
          <div
            className="d-flex align-items-center justify-content-between px-3"
            style={{
              height: '32px',
              backgroundColor: '#e2e8f0',
              borderBottom: '1px solid rgba(15,23,42,0.08)'
            }}
          >
            {/* Dots */}
            <div className="d-flex gap-1.5">
              <div className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#f87171' }}></div>
              <div className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#fbbf24' }}></div>
              <div className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#34d399' }}></div>
            </div>
            {/* Address bar */}
            <div
              className="rounded text-muted text-center overflow-hidden"
              style={{
                width: '65%',
                fontSize: '0.65rem',
                padding: '1px 12px',
                backgroundColor: '#fff',
                opacity: 0.8,
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {app.url}
            </div>
            {/* Placeholder spacer */}
            <div style={{ width: '28px' }}></div>
          </div>

          {/* Browser Content Screenshot */}
          <div style={{ height: '200px', overflow: 'hidden' }}>
            <img
              src={app.image}
              alt={app.title}
              className="w-100 h-100"
              style={{ objectFit: 'cover', objectPosition: 'top' }}
            />
          </div>
        </div>

        {/* Card Metadata & Details with Parallax translation Z */}
        <div className="text-start mt-2" style={{ transform: 'translateZ(15px)' }}>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="fw-semibold text-uppercase" style={{ fontSize: '0.75rem', color: app.color, letterSpacing: '0.5px' }}>
              {app.category}
            </span>
            <Laptop size={14} className="text-muted" />
          </div>

          <h3 className="h5 fw-bold text-dark mb-2" style={{ color: '#0f172a', letterSpacing: '-0.01em' }}>
            {app.title}
          </h3>

          <p className="text-secondary mb-3" style={{ fontSize: '0.85rem', lineHeight: '1.5', minHeight: '45px' }}>
            {app.subtitle}
          </p>

          {/* Tags */}
          <div className="d-flex flex-wrap gap-1.5 mb-3">
            {app.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded text-secondary"
                style={{
                  fontSize: '0.7rem',
                  background: '#f1f5f9',
                  border: '1px solid rgba(15,23,42,0.04)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Explore Button */}
          <Button
            variant="link"
            className="p-0 text-decoration-none d-flex align-items-center gap-1.5 fw-semibold"
            style={{ color: '#0284c7', fontSize: '0.85rem' }}
          >
            View Project <ArrowUpRight size={14} />
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

const WebApplications = () => {
  return (
    <section className="py-5 position-relative overflow-hidden" style={{ backgroundColor: '#f8fafc' }}>
      {/* Mesh light backgrounds */}
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(14,165,233,0.04) 0%, rgba(255,255,255,0) 70%)',
          top: '-15%',
          right: '20%',
          zIndex: 0
        }}
      ></div>
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.03) 0%, rgba(255,255,255,0) 70%)',
          bottom: '-15%',
          left: '10%',
          zIndex: 0
        }}
      ></div>

      <Container className="position-relative z-1">
        <div className="text-center mb-5">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="text-uppercase fw-bold px-3 py-1.5 rounded-pill mb-3 d-inline-block shadow-sm"
              style={{
                fontSize: '0.75rem',
                letterSpacing: '1.5px',
                color: '#0284c7',
                backgroundColor: '#e0f2fe',
                border: '1px solid rgba(186,230,253,0.5)'
              }}
            >
              Our Masterpieces
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="display-4 fw-bold text-dark mb-2"
            style={{ color: '#0f172a', letterSpacing: '-0.03em', fontSize: '2.5rem' }}
          >
            Website Portfolio
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-3 mb-4"
            style={{ width: '80px', height: '4px', backgroundColor: '#0284c7', borderRadius: '2px', transformOrigin: 'center' }}
          ></motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lead text-secondary mx-auto"
            style={{ maxWidth: '800px', fontSize: '1.05rem', lineHeight: '1.7', color: '#64748b' }}
          >
            Explore our showcase of robust enterprise solutions, web application systems, and high-performance custom portals built for our clients.
          </motion.p>
        </div>

        {/* 3D Tilt Browser Cards Auto Carousel */}
        <div className="mx-auto" style={{ paddingBottom: '0rem' }}>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="w-100 py-3 portfolio-swiper"
          >
            {webAppsData.map((app) => (
              <SwiperSlide key={app.id} style={{ height: 'auto' }}>
                <TiltCardWeb app={app} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};



export { AboutUs, Certifications, ClientLogos, Contact, ExpertiseServices, HeroCarousel, HoverAccordionSection, IndustriesCarousel, MobileApplications, OurProcess, Services, Testimonials, WebApplications };
