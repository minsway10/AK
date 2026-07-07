import { Col, Container, Row } from 'react-bootstrap';
import './SocialMediaPostersPage.css';
import ParticlesPage from './ParticlesPage';

const projectsData = [
  {
    id: 1,
    title: 'Bag Promotion Poster',
    imageUrl: 'https://minswaysolutions.com/images-new/poster/bag.jpg',
    link: '#'
  },
  {
    id: 2,
    title: 'Corporate Poster',
    imageUrl: 'https://minswaysolutions.com/images-new/poster/poster10.jpeg',
    link: '#'
  },
  {
    id: 3,
    title: 'Fashion Poster',
    imageUrl: 'https://minswaysolutions.com/images-new/poster/boys.jpeg',
    link: '#'
  },
  {
    id: 4,
    title: 'Medical Poster',
    imageUrl: 'https://minswaysolutions.com/images-new/poster/doctor.jpg',
    link: '#'
  },
  {
    id: 5,
    title: 'Azure Security Poster',
    imageUrl: 'https://minswaysolutions.com/images-new/poster/azure%20security.jpg',
    link: '#'
  },
  {
    id: 6,
    title: 'Village Milk Poster',
    imageUrl: 'https://minswaysolutions.com/images-new/poster/village_milk.jpg',
    link: '#'
  }
];

const SocialMediaPostersPage = () => {
  return (
    <>
      <ParticlesPage 
        title="Social Media Posters" 
        breadcrumbParent="PROJECTS" 
        breadcrumbCurrent="SOCIAL MEDIA POSTERS" 
      />
      <div className="social-posters-page py-5">
        <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: '#1b386b' }}>Social Media Posters</h2>
          <div className="mx-auto mt-2" style={{ width: '60px', height: '3px', backgroundColor: '#1b386b' }}></div>
        </div>

        <Row className="g-4">
          {projectsData.map((project) => (
            <Col lg={4} md={6} key={project.id}>
              <a href={project.link} className="text-decoration-none">
                <div className="poster-project-card shadow-sm rounded">
                  <div className="poster-image-container">
                    <img src={project.imageUrl} alt={project.title} className="poster-img" />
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

export default SocialMediaPostersPage;
