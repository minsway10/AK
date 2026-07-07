import fs from 'fs';
const file = 'd:/minsreact/my-app/src/components/MainComponents.jsx';
const content = fs.readFileSync(file, 'utf8');
const lines = content.split('\n');

const oldComponent = `// --- WebApplications.jsx ---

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
};`;

lines.splice(1366, 96, oldComponent);
fs.writeFileSync(file, lines.join('\n'));
console.log('Reverted WebApplications component');
