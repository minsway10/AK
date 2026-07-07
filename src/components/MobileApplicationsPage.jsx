import { Col, Container, Row } from 'react-bootstrap';
import './MobileApplicationsPage.css';
import ParticlesPage from './ParticlesPage';

const projectsData = [
  {
    id: 1,
    title: 'Amogamart App',
    imageUrl: 'https://minswaysolutions.com/images/img/a1.webp',
    link: '#'
  },
  {
    id: 2,
    title: 'Meduora App',
    imageUrl: 'https://minswaysolutions.com/images/img/a2.webp',
    link: '#'
  },
  {
    id: 3,
    title: 'RAK App',
    imageUrl: 'https://minswaysolutions.com/images/img/a3.webp',
    link: '#'
  },
  {
    id: 4,
    title: 'TMA App',
    imageUrl: 'https://minswaysolutions.com/images/img/a4.webp',
    link: '#'
  },
  {
    id: 5,
    title: 'M2C Mart App',
    imageUrl: 'https://minswaysolutions.com/images/img/a5.webp',
    link: '#'
  },
  {
    id: 6,
    title: 'Vee Build App',
    imageUrl: 'https://minswaysolutions.com/images/img/a6.webp',
    link: '#'
  }
];

const MobileApplicationsPage = () => {
  return (
    <>
      <ParticlesPage 
        title="Mobile Applications" 
        breadcrumbParent="PROJECTS" 
        breadcrumbCurrent="MOBILE APPLICATIONS" 
      />
      <div className="mobile-applications-page py-5">
        <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: '#1b386b' }}>Mobile Applications</h2>
          <div className="mx-auto mt-2" style={{ width: '60px', height: '3px', backgroundColor: '#1b386b' }}></div>
        </div>

        <Row className="g-4">
          {projectsData.map((project) => (
            <Col lg={4} md={6} key={project.id}>
              <a href={project.link} className="text-decoration-none">
                <div className="mobile-project-card shadow-sm rounded">
                  <div className="mobile-image-container">
                    <img src={project.imageUrl} alt={project.title} className="mobile-app-img" />
                  </div>
                  <div className="mobile-project-info p-3 text-center">
                    <h5 className="mb-0 fw-normal text-white">{project.title}</h5>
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

export default MobileApplicationsPage;
