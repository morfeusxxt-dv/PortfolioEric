import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedFilms from './components/FeaturedFilms';
import PhotographyGallery from './components/PhotographyGallery';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioShowcase from './components/PortfolioShowcase';
import ContactForm from './components/ContactForm';
import About from './components/About';
import ProgressBar from './components/ProgressBar';

export default function App() {
  const [screen, setScreen] = useState('home');

  return (
    <div className="min-h-screen selection:bg-primary selection:text-black">
      <ProgressBar />
      <Navbar currentScreen={screen} setScreen={setScreen} />
      <main>
        {screen === 'home' && (
          <>
            <Hero />
            <About />
            <FeaturedFilms />
            <PhotographyGallery />
            <Services />
            <Contact />
          </>
        )}
        {screen === 'gallery' && <PortfolioShowcase />}
        {screen === 'contact' && <ContactForm />}
      </main>
      <Footer />
    </div>
  );
}
