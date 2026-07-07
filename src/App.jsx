import { Route, Routes } from 'react-router-dom';
import './App.css';
import AppNavbar from './components/AppNavbar';
import Footer from './components/Footer';
import {
  Certifications,
  ClientLogos,
  ExpertiseServices,
  HeroCarousel,
  HoverAccordionSection,
  IndustriesCarousel,
  MobileApplications,
  OurProcess,
  Services,
  Testimonials,
  WebApplications
} from './components/MainComponents';
import MobileApplicationsPage from './components/MobileApplicationsPage';
import SocialMediaPostersPage from './components/SocialMediaPostersPage';
import WebApplicationsPage from './components/WebApplicationsPage';
import ParticlesPage from './components/ParticlesPage';
import CapabilitiesPage from './components/CapabilitiesPage';
import WhoAreWe from './about/WhoAreWe';
import AboutCompany from './about/AboutCompany';
import OurClients from './about/OurClients';
import OurTeam from './about/OurTeam';
import ContactUs from './about/ContactUs';

function Home() {
  return (
    <main>
      <HeroCarousel />
      <Services />
      <IndustriesCarousel />
      <WebApplications />
      <OurProcess />
      <ExpertiseServices />
      <Certifications />
      <MobileApplications />
      <HoverAccordionSection />
      <Testimonials />
      <ClientLogos />
    </main>
  );
}

function App() {
  return (
    <div className="App" style={{ backgroundColor: '#fdfdfdff' }}>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/web-applications" element={<WebApplicationsPage />} />
        <Route path="/mobile-applications" element={<MobileApplicationsPage />} />
        <Route path="/social-posters" element={<SocialMediaPostersPage />} />
        <Route path="/particles-effect" element={<ParticlesPage />} />
        <Route path="/capabilities/web-design-development" element={<CapabilitiesPage />} />
        <Route path="/about-us" element={<WhoAreWe />} />
        <Route path="/about-company" element={<AboutCompany />} />
        <Route path="/our-clients" element={<OurClients />} />
        <Route path="/leadership" element={<OurTeam />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
