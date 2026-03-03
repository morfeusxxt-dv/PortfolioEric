import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentScreen: string;
  setScreen: (screen: string) => void;
}

export default function Navbar({ currentScreen, setScreen }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navLinks = [
    { name: 'Home', screen: 'home' },
    { name: 'About', screen: 'home', hash: '#about' },
    { name: 'Gallery', screen: 'gallery' },
    { name: 'Services', screen: 'home', hash: '#services' },
    { name: 'Contact', screen: 'contact' },
  ];

  const handleNavClick = (link: any) => {
    setScreen(link.screen);
    setIsMenuOpen(false);
    
    // Scroll to top for all navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Handle hash navigation after a small delay to ensure screen is set
    if (link.hash) {
      setTimeout(() => {
        const el = document.querySelector(link.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled || currentScreen !== 'home'
          ? 'bg-white/90 dark:bg-black/90 backdrop-blur-md py-4 shadow-sm border-b border-black/5 dark:border-white/5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <button onClick={() => handleNavClick({ screen: 'home' })} className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-slate-100 dark:bg-zinc-800 flex items-center justify-center font-display font-bold text-lg border border-black/5 dark:border-white/10 group-hover:border-primary transition-colors">
              EC
            </div>
            <span className="font-display text-xl tracking-widest uppercase hidden sm:block">
              Eric Correa
            </span>
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link)}
              className={`transition-colors relative group ${
                currentScreen === link.screen && !link.hash ? 'text-primary' : 'hover:text-primary'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-px bg-primary transition-all ${
                currentScreen === link.screen && !link.hash ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button
            onClick={() => handleNavClick({ screen: 'contact' })}
            className="hidden sm:block bg-primary text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all"
          >
            Inquire
          </button>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-zinc-950 border-b border-black/5 dark:border-white/10 md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link)}
                  className="text-sm font-semibold uppercase tracking-widest hover:text-primary text-left"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => handleNavClick({ screen: 'contact' })}
                className="bg-primary text-black px-6 py-3 text-center text-xs font-bold uppercase tracking-widest"
              >
                Inquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
