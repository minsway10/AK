import { CheckCircle2, Diamond, Globe, Laptop, Settings, Smartphone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import './CapabilitiesPage.css';
import ParticlesPage from './ParticlesPage';

const tabData = [
  { id: 'web-design', label: 'Web Designing', icon: <Diamond size={18} /> },
  { id: 'web-development', label: 'Web Development', icon: <Laptop size={18} /> },
  { id: 'web-application', label: 'Web Application', icon: <Globe size={18} /> },
  { id: 'cms-development', label: 'CMS Web Development', icon: <Settings size={18} /> },
  { id: 'web-maintenance', label: 'Web Maintenance', icon: <Diamond size={18} /> },
  { id: 'ui-ux', label: 'UI / UX Designs', icon: <Smartphone size={18} /> },
  { id: 'landing-page', label: 'Landing Page Design', icon: <Laptop size={18} /> },
];

const contentData = {
  'web-design': {
    heroImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1000&q=80',
    title: 'Web Designing',
    paragraphs: [
      "Websites have become the faces of businesses. Web designing services play a vital role in ensuring your business is enriched with an excellent website. It is the digital era where Internet presence has a tremendous impact on any business. People browse, find, and choose businesses online.",
      "It is only natural that having excellent online visibility is crucial to achieving business success today. Businesses must have an attractively designed and meticulously maintained website. Web designers help organizations by providing a custom website design that enables increasing brand awareness."
    ],
    features: {
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      title: 'We Need Professional Web Designing',
      description: "Looks great, but let's explore different approaches to creating a stunning and user-friendly website. We ensure a smooth experience with modern design trends and best practices for increased brand visibility.",
      points: [
        'Custom-tailored web designs',
        'Fully responsive websites',
        'Efficient and user-friendly interfaces'
      ]
    }
  },
  'web-development': {
    heroImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
    title: 'Website Redesigning',
    paragraphs: [
      "Are you looking for reliable and efficient website redesigning service providers? Our company is a top-ranked website redesigning company that helps to improve your bottom line. Our skilled website designers ensure that your site gets increased traffic while garnering more leads.",
      "There's no question about the significance of website redesigning services in the contemporary world. It is evident that people get visually drawn to beautiful and attractive websites. Reason why you, as a business owner, need to hire the best website redesigning company."
    ],
    features: {
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
      title: 'What Makes us Stand Apart?',
      description: "Looks great, but let's explore different approaches to creating a stunning and user-friendly website. We ensure a smooth experience with modern design trends and best practices for increased brand visibility.",
      points: [
        'Customized website redesign',
        'Responsive website design',
        'CMS Integration',
        'Cohesive branding',
        'Website redesign that strengthens your brand'
      ],
      imageRight: true
    }
  },
  'web-application': {
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    title: 'Web Application Development',
    paragraphs: [
      "Building robust, scalable, and secure web applications tailored to your unique business needs. We leverage the latest technologies to deliver applications that drive efficiency and growth."
    ],
    features: {
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80',
      title: 'Enterprise-Grade Solutions',
      description: "We build applications that scale with your business.",
      points: [
        'Scalable architecture',
        'High-performance backend',
        'Seamless API integrations'
      ]
    }
  }
};

const CapabilitiesPage = () => {
  const location = useLocation();
  const hash = location.hash.replace('#', '');
  const initialTab = hash && tabData.some(t => t.id === hash) ? hash : tabData[0].id;

  const [activeTab, setActiveTab] = useState(initialTab);

  // Update tab if the URL hash changes (e.g. from navbar click)
  useEffect(() => {
    if (hash && tabData.some(t => t.id === hash)) {
      setActiveTab(hash);
    }
  }, [hash]);

  // Fallback to web-design content for tabs without specific data yet
  const activeContent = contentData[activeTab] || contentData['web-design'];

  return (
    <>
      <ParticlesPage
        title="Web Design & Development"
        breadcrumbParent="CAPABILITIES"
        breadcrumbCurrent="WEB DESIGN & DEVELOPMENT"
      />
      <div className="capabilities-page py-5 bg-white">
        <Container>
          {/* Top Horizontal Tabs */}
          <div className="capabilities-tabs-container mb-5">
            <div className="d-flex flex-wrap justify-content-center gap-3">
              {tabData.map((tab) => (
                <button
                  key={tab.id}
                  className={`capability-pill-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="pill-icon">{tab.icon}</span>
                  <span className="pill-label">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div key={activeTab} className="capabilities-content-area animation-fade-up">
            <Row className="align-items-center mb-5">
              <Col lg={6} className="mb-4 mb-lg-0 order-lg-2">
                <div className="hero-image-wrapper rounded-4 overflow-hidden shadow-lg position-relative">
                  <img
                    src={activeContent.heroImage}
                    alt={activeContent.title}
                    className="img-fluid w-100"
                    style={{ objectFit: 'cover', minHeight: '400px', maxHeight: '500px' }}
                  />
                  <div className="image-overlay"></div>
                </div>
              </Col>
              <Col lg={6} className="order-lg-1">
                <div className="content-text-wrapper pe-lg-4">
                  <h2 className="display-6 fw-bold text-dark mb-4">{activeContent.title}</h2>
                  {activeContent.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-secondary lh-lg mb-4 fs-6">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Col>
            </Row>

            <hr className="my-5 border-light opacity-50" />

            <div className="features-section pb-4">
              <Row className={`align-items-center ${activeContent.features.imageRight ? 'flex-row-reverse' : ''}`}>
                <Col md={5} className="mb-4 mb-md-0">
                  <div className="feature-image-wrapper rounded-4 overflow-hidden shadow">
                    <img
                      src={activeContent.features.image}
                      alt="Features"
                      className="img-fluid w-100 object-fit-cover"
                      style={{ maxHeight: '500px' }}
                    />
                  </div>
                </Col>
                <Col md={7} className={activeContent.features.imageRight ? 'pe-md-5' : 'ps-md-5'}>
                  <h3 className="feature-title fw-bold mb-4 text-dark fs-2">
                    {activeContent.features.title}
                  </h3>
                  <p className="text-secondary lh-lg mb-4 fs-6">
                    {activeContent.features.description}
                  </p>
                  <div className="feature-list-grid mt-4">
                    {activeContent.features.points.map((point, idx) => (
                      <div key={idx} className="feature-list-item d-flex align-items-center gap-3 p-3 bg-white border rounded-3 mb-3 shadow-sm hover-lift">
                        <div className="icon-box bg-dark text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                          <CheckCircle2 size={20} />
                        </div>
                        <span className="text-dark fw-medium fs-6">{point}</span>
                      </div>
                    ))}
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default CapabilitiesPage;
