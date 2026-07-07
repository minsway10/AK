import { Award, Briefcase, Building, ChevronDown, ChevronRight, Cloud, Cpu, Globe, HeartHandshake, Image, Laptop, Map, Megaphone, Monitor, ShoppingCart, Smartphone, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';
import { Col, Container, Nav, Navbar, NavDropdown, Row } from 'react-bootstrap';

const capabilitiesData = [
  {
    id: 'web-design',
    title: 'Web Design & Development',
    icon: <Laptop size={18} />,
    items: [
      { label: 'Web Design/ Re-Design', href: '/capabilities/web-design-development#web-design' },
      { label: 'Web Development', href: '/capabilities/web-design-development#web-development' },
      { label: 'Web Applications', href: '/capabilities/web-design-development#web-application' },
      { label: 'CMS Web Development', href: '/capabilities/web-design-development#cms-development' },
      { label: 'Web Maintenance', href: '/capabilities/web-design-development#web-maintenance' },
      { label: 'UI/UX Design', href: '/capabilities/web-design-development#ui-ux' },
      { label: 'Landing Page design', href: '/capabilities/web-design-development#landing-page' },
    ]
  },
  {
    id: 'web-hosting',
    title: 'Web Hosting',
    icon: <Cloud size={18} />,
    items: [
      { label: 'Shared Hosting', href: '#shared-hosting' },
      { label: 'Cloud Hosting', href: '#cloud-hosting' },
      { label: 'Dedicated Hosting', href: '#dedicated-hosting' },
      { label: 'VPS Hosting', href: '#vps-hosting' },
    ]
  },
  {
    id: 'ecommerce',
    title: 'ECommerce Website',
    icon: <ShoppingCart size={18} />,
    items: [
      { label: 'Enterprise ECommerce development', href: '#enterprise-ecommerce' },
      { label: 'Startup Web development', href: '#startup-ecommerce' },
      { label: 'Magento Development', href: '#magento' },
      { label: 'WooCommerce Development', href: '#woocommerce' },
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: <Megaphone size={18} />,
    items: [
      { label: 'Search Engine Optimization', href: '#seo' },
      { label: 'Search Engine Marketing', href: '#sem' },
      { label: 'Social Media Marketing', href: '#smm' },
    ]
  },
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    icon: <Smartphone size={18} />,
    items: [
      { label: 'Android app development', href: '#android-app' },
      { label: 'iOS App Development', href: '#ios-app' },
    ]
  },
  {
    id: 'domain',
    title: 'Domain Registration',
    icon: <Globe size={18} />,
    items: [
      { label: 'New Domain Name Registration', href: '#new-domain' },
      { label: 'Domain Transfer', href: '#domain-transfer' },
    ]
  }
];

const industryData = [
  {
    id: 'industries',
    title: 'Industries',
    icon: <Briefcase size={18} />,
    items: [
      { label: 'Network Marketing', href: '#network-marketing' },
      { label: 'E-commerce', href: '#e-commerce' },
      { label: 'Classified', href: '#classified' },
      { label: 'Construction', href: '#construction' },
      { label: 'Grocery', href: '#grocery' },
      { label: 'Vegetable', href: '#vegetable' },
      { label: 'Social Service', href: '#social-service' },
      { label: 'OTT Platform', href: '#ott-platform' },
    ]
  },
  {
    id: 'field',
    title: 'Field',
    icon: <Map size={18} />,
    items: [
      { label: 'Travel Industry', href: '#travel-industry' },
      { label: 'Food Delivery', href: '#food-delivery' },
      { label: 'Water Industry', href: '#water-industry' },
      { label: 'Level Concept', href: '#level-concept' },
      { label: 'Education', href: '#education' },
      { label: 'Real Estate', href: '#real-estate' },
      { label: 'Daily Thandal', href: '#daily-thandal' },
    ]
  },
  {
    id: 'digital-workflow',
    title: 'Digital Workflow Solutions',
    icon: <Cpu size={18} />,
    items: [
      { label: 'Workflow Automation', href: '#workflow-automation' },
      { label: 'Custom ERP Solutions', href: '#erp-solutions' },
      { label: 'Process Optimization', href: '#process-optimization' },
    ]
  }
];

const AppNavbar = () => {
  const [showCapabilities, setShowCapabilities] = useState(false);
  const [activeCategory, setActiveCategory] = useState(capabilitiesData[0]);

  const [showIndustry, setShowIndustry] = useState(false);
  const [activeIndustryCategory, setActiveIndustryCategory] = useState(industryData[0]);

  const [showWhoWeAre, setShowWhoWeAre] = useState(false);
  const [showProjects, setShowProjects] = useState(false);

  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm py-0">
      <Container>
        <Navbar.Brand href="/#home" className="p-0">
          <img
            src="https://minswaysolutions.com/new-index-images/mins-way.jpg"
            height="80"
            className="d-inline-block align-top"
            alt="Minsway Solutions Logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="fw-semibold align-items-lg-center">
            <Nav.Link href="/#home" className="mx-2 px-2 text-dark nav-link-hover">Home</Nav.Link>

            <NavDropdown
              title={<span className="d-flex align-items-center">Capabilities <ChevronDown size={14} className="ms-1" /></span>}
              id="capabilities-mega-menu"
              className="mx-2 px-2 text-dark mega-menu-dropdown"
              show={showCapabilities}
              onMouseEnter={() => window.innerWidth >= 992 && setShowCapabilities(true)}
              onMouseLeave={() => window.innerWidth >= 992 && setShowCapabilities(false)}
              onToggle={(isOpen) => setShowCapabilities(isOpen)}
            >
              <Container className="mega-menu-container border-0 rounded-4 bg-transparent p-0 overflow-hidden">
                <Row className="g-0 m-0 w-100">
                  {/* Left Column - Categories */}
                  <Col md={5} className="bg-light p-3 border-end">
                    {capabilitiesData.map(category => (
                      <div
                        key={category.id}
                        className={`menu-category-item p-3 mb-1 rounded-3 d-flex align-items-center justify-content-between ${activeCategory.id === category.id ? 'active' : ''}`}
                        onMouseEnter={() => window.innerWidth >= 992 && setActiveCategory(category)}
                        onClick={() => setActiveCategory(category)}
                        style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                      >
                        <div className="d-flex align-items-center gap-3">
                          <span className={activeCategory.id === category.id ? 'text-primary' : 'text-secondary'}>
                            {category.icon}
                          </span>
                          <span className={`fw-semibold ${activeCategory.id === category.id ? 'text-primary' : 'text-dark'}`} style={{ fontSize: '0.95rem' }}>
                            {category.title}
                          </span>
                        </div>
                        {activeCategory.id === category.id && (
                          <ChevronRight size={16} className="text-primary" />
                        )}
                      </div>
                    ))}
                  </Col>

                  {/* Right Column - Sub Links */}
                  <Col md={7} className="p-4 d-flex flex-column position-relative mega-menu-right-glass" style={{ minHeight: '380px' }}>
                    <div className="mb-4 pb-3 border-bottom">
                      <h5 className="text-primary fw-bold mb-1 d-flex align-items-center gap-2">
                        {activeCategory.icon} {activeCategory.title}
                      </h5>
                      <span className="text-muted small">Explore our comprehensive solutions</span>
                    </div>

                    <div className="d-flex flex-column flex-wrap gap-2" style={{ maxHeight: '250px' }}>
                      {activeCategory.items.map((item, idx) => (
                        <NavDropdown.Item
                          key={idx}
                          href={item.href}
                          className="py-2 px-3 rounded-2 fw-medium sub-link-item w-auto"
                          style={{ fontSize: '0.95rem' }}
                        >
                          {item.label}
                        </NavDropdown.Item>
                      ))}
                    </div>
                  </Col>
                </Row>
              </Container>
            </NavDropdown>

            <NavDropdown
              title={<span className="d-flex align-items-center">Industry <ChevronDown size={14} className="ms-1" /></span>}
              id="industry-mega-menu"
              className="mx-2 px-2 text-dark mega-menu-dropdown"
              show={showIndustry}
              onMouseEnter={() => window.innerWidth >= 992 && setShowIndustry(true)}
              onMouseLeave={() => window.innerWidth >= 992 && setShowIndustry(false)}
              onToggle={(isOpen) => setShowIndustry(isOpen)}
            >
              <Container className="mega-menu-container border-0 rounded-4 bg-transparent p-0 overflow-hidden">
                <Row className="g-0 m-0 w-100">
                  {/* Left Column - Categories */}
                  <Col md={5} className="bg-light p-3 border-end">
                    {industryData.map(category => (
                      <div
                        key={category.id}
                        className={`menu-category-item p-3 mb-1 rounded-3 d-flex align-items-center justify-content-between ${activeIndustryCategory.id === category.id ? 'active' : ''}`}
                        onMouseEnter={() => window.innerWidth >= 992 && setActiveIndustryCategory(category)}
                        onClick={() => setActiveIndustryCategory(category)}
                        style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                      >
                        <div className="d-flex align-items-center gap-3">
                          <span className={activeIndustryCategory.id === category.id ? 'text-primary' : 'text-secondary'}>
                            {category.icon}
                          </span>
                          <span className={`fw-semibold ${activeIndustryCategory.id === category.id ? 'text-primary' : 'text-dark'}`} style={{ fontSize: '0.95rem' }}>
                            {category.title}
                          </span>
                        </div>
                        {activeIndustryCategory.id === category.id && (
                          <ChevronRight size={16} className="text-primary" />
                        )}
                      </div>
                    ))}
                  </Col>

                  {/* Right Column - Sub Links */}
                  <Col md={7} className="p-4 d-flex flex-column position-relative mega-menu-right-glass" style={{ minHeight: '380px' }}>
                    <div className="mb-4 pb-3 border-bottom">
                      <h5 className="text-primary fw-bold mb-1 d-flex align-items-center gap-2">
                        {activeIndustryCategory.icon} {activeIndustryCategory.title}
                      </h5>
                      <span className="text-muted small">Explore our industry-specific solutions</span>
                    </div>

                    <div className="d-flex flex-column flex-wrap gap-2" style={{ maxHeight: '250px' }}>
                      {activeIndustryCategory.items.map((item, idx) => (
                        <NavDropdown.Item
                          key={idx}
                          href={item.href}
                          className="py-2 px-3 rounded-2 fw-medium sub-link-item w-auto"
                          style={{ fontSize: '0.95rem' }}
                        >
                          {item.label}
                        </NavDropdown.Item>
                      ))}
                    </div>
                  </Col>
                </Row>
              </Container>
            </NavDropdown>
            <NavDropdown
              title={<span className="d-flex align-items-center">Who We Are <ChevronDown size={14} className="ms-1" /></span>}
              id="who-we-are-dropdown"
              className="mx-2 px-2 text-dark simple-hover-dropdown"
              show={showWhoWeAre}
              onMouseEnter={() => window.innerWidth >= 992 && setShowWhoWeAre(true)}
              onMouseLeave={() => window.innerWidth >= 992 && setShowWhoWeAre(false)}
              onToggle={(isOpen) => setShowWhoWeAre(isOpen)}
            >
              <div className="p-2 border-0 rounded-3 bg-transparent">
                <NavDropdown.Item href="/about-us" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Users size={16} /></div> About Us
                </NavDropdown.Item>
                <NavDropdown.Item href="/about-company" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Building size={16} /></div> About Company
                </NavDropdown.Item>
                <NavDropdown.Item href="/#team" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Users size={16} /></div> Team Management
                </NavDropdown.Item>
                <NavDropdown.Item href="/#advancement" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><TrendingUp size={16} /></div> Our Advancement
                </NavDropdown.Item>
                <NavDropdown.Item href="/leadership" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Award size={16} /></div> Leadership
                </NavDropdown.Item>
                <NavDropdown.Item href="/our-clients" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><HeartHandshake size={16} /></div> Our Clients
                </NavDropdown.Item>
              </div>
            </NavDropdown>

            <NavDropdown
              title={<span className="d-flex align-items-center">Projects <ChevronDown size={14} className="ms-1" /></span>}
              id="projects-dropdown"
              className="mx-2 px-2 text-dark simple-hover-dropdown"
              show={showProjects}
              onMouseEnter={() => window.innerWidth >= 992 && setShowProjects(true)}
              onMouseLeave={() => window.innerWidth >= 992 && setShowProjects(false)}
              onToggle={(isOpen) => setShowProjects(isOpen)}
            >
              <div className="p-2 border-0 rounded-3 bg-transparent">
                <NavDropdown.Item href="/web-applications" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Monitor size={16} /></div> Web Applications
                </NavDropdown.Item>
                <NavDropdown.Item href="/mobile-applications" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Smartphone size={16} /></div> Mobile Applications
                </NavDropdown.Item>
                <NavDropdown.Item href="/social-posters" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Image size={16} /></div> Social Media posters
                </NavDropdown.Item>
                {/* <NavDropdown.Item href="/particles-effect" className="py-2 px-3 rounded-2 fw-medium sub-link-item">
                  <div className="simple-menu-icon"><Activity size={16} /></div> Particles Effect
                </NavDropdown.Item> */}
              </div>
            </NavDropdown>
            <Nav.Link href="/#certification" className="mx-2 px-2 text-dark nav-link-hover">Certification</Nav.Link>
            <Nav.Link href="/#blogs" className="mx-2 px-2 text-dark nav-link-hover">Blogs</Nav.Link>
            <Nav.Link href="/contact-us" className="mx-2 px-2 text-dark nav-link-hover">Contact Us</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
