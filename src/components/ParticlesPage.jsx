import React, { useEffect } from 'react';
import './ParticlesPage.css';

const ParticlesPage = ({ 
  title = "About Our Company",
  breadcrumbParent = "ABOUT US",
  breadcrumbCurrent = "ABOUT COMPANY",
  description
}) => {
  useEffect(() => {
    let isMounted = true;
    let animationFrameId;
    let particlesScript, statsScript;

    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = () => resolve(script);
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    const init = async () => {
      try {
        particlesScript = await loadScript('https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js');
        if (!isMounted) return;
        
        if (window.particlesJS) {
          window.particlesJS("particles-js", {
            "particles": {
              "number": { "value": 50, "density": { "enable": true, "value_area": 800 } },
              "color": { "value": "#ffffff" },
              "shape": {
                "type": "circle",
                "stroke": { "width": 0, "color": "#000000" },
                "polygon": { "nb_sides": 5 },
                "image": { "src": "img/github.svg", "width": 100, "height": 100 }
              },
              "opacity": { "value": 1, "random": false, "anim": { "enable": false, "speed": 1, "opacity_min": 0.1, "sync": false } },
              "size": { "value": 4, "random": true, "anim": { "enable": false, "speed": 40, "size_min": 0.1, "sync": false } },
              "line_linked": { "enable": true, "distance": 150, "color": "#ffffff", "opacity": 1, "width": 1.5 },
              "move": { "enable": true, "speed": 6, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false, "attract": { "enable": false, "rotateX": 600, "rotateY": 1200 } }
            },
            "interactivity": {
              "detect_on": "canvas",
              "events": {
                "onhover": { "enable": true, "mode": "repulse" },
                "onclick": { "enable": true, "mode": "push" },
                "resize": true
              },
              "modes": {
                "grab": { "distance": 400, "line_linked": { "opacity": 1 } },
                "bubble": { "distance": 400, "size": 40, "duration": 2, "opacity": 8, "speed": 3 },
                "repulse": { "distance": 200, "duration": 0.4 },
                "push": { "particles_nb": 4 },
                "remove": { "particles_nb": 2 }
              }
            },
            "retina_detect": true
          });
        }

        statsScript = await loadScript('https://threejs.org/examples/js/libs/stats.min.js');
        if (!isMounted) return;

        if (window.Stats) {
          let stats = new window.Stats();
          stats.setMode(0);
          stats.domElement.style.position = 'absolute';
          stats.domElement.style.left = '0px';
          stats.domElement.style.top = '0px';
          
          const container = document.querySelector('.particles-page-container');
          if (container) {
             container.appendChild(stats.domElement);
          }

          let count_particles = document.querySelector('.js-count-particles');
          let update = function() {
            stats.begin();
            stats.end();
            if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS.particles && window.pJSDom[0].pJS.particles.array) {
              if (count_particles) {
                 count_particles.innerText = window.pJSDom[0].pJS.particles.array.length;
              }
            }
            animationFrameId = requestAnimationFrame(update);
          };
          animationFrameId = requestAnimationFrame(update);
        }
      } catch (err) {
        console.error("Error loading particles or stats script:", err);
      }
    };

    init();

    return () => {
      isMounted = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (particlesScript && document.body.contains(particlesScript)) {
         document.body.removeChild(particlesScript);
      }
      if (statsScript && document.body.contains(statsScript)) {
         document.body.removeChild(statsScript);
      }
      
      const statsElements = document.querySelectorAll('#stats');
      statsElements.forEach(el => el.remove());
      
      if (window.pJSDom && window.pJSDom.length > 0) {
        if (window.pJSDom[0].pJS && window.pJSDom[0].pJS.fn && window.pJSDom[0].pJS.fn.vendors) {
           window.pJSDom[0].pJS.fn.vendors.destroypJS();
        }
        window.pJSDom = [];
      }
    };
  }, []);

  return (
    <div className="particles-page-container">
      <div id="particles-js"></div>
      
      <div className="particles-content-overlay">
        <div className="breadcrumb-badge">
          HOME {breadcrumbParent && <><span className="arrow">&rarr;</span> {breadcrumbParent}</>} <span className="arrow">&rarr;</span> {breadcrumbCurrent}
        </div>
        <h1 className="particles-heading">{title}</h1>
        {description && (
          <p className="lead text-white-50 mx-auto mt-3" style={{ maxWidth: '800px', fontSize: '1.2rem', color: 'rgb(255 255 255) !important' }}>
            {description}
          </p>
        )}
      </div>

     
    </div>
  );
};

export default ParticlesPage;
