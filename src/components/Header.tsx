import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useUI } from '../context/UIContext';
import { Menu, X } from 'lucide-react';
import OnboardingModal from './OnboardingModal';

const Header: React.FC = () => {
  const location = useLocation();
  const { isHeaderHidden } = useUI();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [onboardingType, setOnboardingType] = useState<'login' | 'signup' | null>(null);
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Sobre', path: '/about' },
    { name: 'Notícias', path: '/noticias' },
    { name: 'Contactos', path: '/contactos' }
  ];

  const shouldHideHeader = isHeaderHidden;

  return (
    <>
      <header className={`fixed top-[15px] md:top-[20px] left-1/2 -translate-x-1/2 w-[92%] max-w-[1200px] h-14 md:h-20 rounded-[50px] shadow-[0_8px_32px_rgba(0,0,0,0.1)] z-[100] flex items-center justify-between px-6 md:px-10 glass-header ${shouldHideHeader ? 'header-hidden' : ''}`}>
        {/* Logo */}
        <Link to="/" className="text-xl md:text-2xl font-bold text-[#000000] tracking-tighter hover:opacity-80 transition-opacity">
          MBA EXECUTIVO
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-10" aria-label="Navegação Principal">
          {navLinks.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              aria-current={location.pathname === item.path ? 'page' : undefined}
              className={`text-[15px] lg:text-[17px] relative ${location.pathname === item.path ? 'font-bold' : 'font-semibold'} text-[#000000] hover:text-[#5de0e6] transition-colors tracking-wide group`}
            >
              {item.name}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="header-active"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#5de0e6]"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Action Buttons - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setOnboardingType('signup')}
            className="px-6 py-2.5 text-[13px] font-bold text-white bg-[#5de0e6] rounded-full shadow-[0_4px_15px_rgba(93,224,230,0.3)] hover:scale-105 hover:shadow-[0_0_20px_rgba(93,224,230,0.5)] transition-all"
          >
            Pedido de Brochura
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden w-10 h-10 flex items-center justify-center text-black"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] md:hidden bg-white/90 backdrop-blur-2xl pt-32 px-8 flex flex-col gap-8"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-2xl font-bold ${location.pathname === item.path ? 'text-[#5de0e6]' : 'text-black'}`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="h-px bg-black/5 w-full" />
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => { setIsMenuOpen(false); setOnboardingType('signup'); }}
                className="w-full py-4 text-lg font-bold text-white bg-[#5de0e6] rounded-2xl shadow-lg shadow-[#5de0e6]/20"
              >
                Pedido de Brochura
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Onboarding Modals */}
      <OnboardingModal 
        type={onboardingType || 'login'}
        isOpen={onboardingType !== null}
        onClose={() => setOnboardingType(null)}
      />
    </>
  );
};

export default Header;
