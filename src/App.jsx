import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import EducationDetails from './components/EducationDetails';

// ScrollToTop component to handle scroll reset on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Extracted sections for magnification
const MainSections = ({ isMagnified = false }) => {
  return (
    <main className={isMagnified ? "pointer-events-none" : ""}>
      <Hero isMagnified={isMagnified} />
      <About isMagnified={isMagnified} />
      <Projects isMagnified={isMagnified} />
      <Skills isMagnified={isMagnified} />
      <Contact isMagnified={isMagnified} />
    </main>
  );
};

const Home = () => {
  useEffect(() => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <>
      <Navbar />
      <MainSections />
      <Footer />
    </>
  );
};


function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="bg-primary min-h-screen text-secondary">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<EducationDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


