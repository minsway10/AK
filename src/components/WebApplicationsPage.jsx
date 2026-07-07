import { useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import ParticlesPage from './ParticlesPage';
import './WebApplicationsPage.css';

const projectsData = [
  {
    id: 1,
    title: 'Ring Master',
    category: 'E-COMMERCE WEB',
    imageUrl: 'https://minswaysolutions.com/images/portofolio/ringmaster.png',
    link: '#'
  },
  {
    id: 2,
    title: 'Faizal & Company',
    category: 'E-COMMERCE WEB',
    imageUrl: 'https://minswaysolutions.com/images/portofolio/Faizal%20And%20Company%20-%20Textiles%20&%20Garments.png',
    link: '#'
  },
  {
    id: 3,
    title: 'Alex Stewart India',
    category: 'INDUSTRY',
    imageUrl: 'https://minswaysolutions.com/assets/images/al.png',
    link: '#'
  },
  {
    id: 4,
    title: 'Dr Preeti Raj',
    category: 'BUSINESS WEB',
    imageUrl: 'https://minswaysolutions.com/images/portofolio/Dr-Preeti-Raj-%E2%80%93-Functional-Nutritionist-in-Chennai-09-08-2025_11_40_AM.png',
    link: '#'
  },
  {
    id: 5,
    title: 'ACCSYS INDIA',
    category: 'ACADEMY',
    imageUrl: 'https://minswaysolutions.com/images/portofolio/HOME%20_%20ACCSYSINDIA.png',
    link: '#'
  },
  {
    id: 6,
    title: 'Aqua Care',
    category: 'BUSINESS WEB',
    imageUrl: 'https://minswaysolutions.com/assets/images/aq.png',
    link: '#'
  }
];

const categories = ['ALL', 'E-COMMERCE WEB', 'BUSINESS WEB', 'INDUSTRY', 'ACADEMY', 'TRAVEL'];

const WebApplicationsPage = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredProjects = activeCategory === 'ALL'
    ? projectsData
    : projectsData.filter(project => project.category === activeCategory);

  return (
    <>
      <ParticlesPage
        title="Web Applications"
        breadcrumbParent="PROJECTS"
        breadcrumbCurrent="WEB APPLICATIONS"
      />
      <div className="web-applications-page py-5">
        <Container>
          <div className="text-center mb-5">
            <div className="filter-buttons d-flex flex-wrap justify-content-center gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "outline-primary" : "primary"}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <Row className="g-4">
            {filteredProjects.map((project) => (
              <Col lg={4} md={6} key={project.id}>
                <a href={project.link} className="text-decoration-none">
                  <div className="project-card shadow-sm rounded">
                    <div className="image-container rounded-top">
                      <div
                        className="scrolling-image"
                        style={{ backgroundImage: `url('${project.imageUrl}')` }}
                      ></div>
                    </div>
                    <div className="project-info p-3 text-center rounded-bottom">
                      <h5 className="mb-0 fw-semibold text-white">{project.title}</h5>
                    </div>
                  </div>
                </a>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default WebApplicationsPage;
