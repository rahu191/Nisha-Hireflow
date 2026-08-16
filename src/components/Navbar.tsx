import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['about', 'what-i-build', 'workflow', 'why-ai', 'projects', 'experience', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#222] shadow-lg py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#"
          id="nav-logo"
          className="group flex items-center gap-3 text-white font-medium tracking-tight text-lg"
        >
          <div className="w-3 h-3 bg-[#00f2ff] rounded-full shadow-[0_0_10px_#00f2ff] group-hover:scale-125 transition-transform" />
          <span className="font-semibold text-lg tracking-wider text-white">
            NISHA KATRE
          </span>
          <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/20">
            AI Automation
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#111]/80 border border-[#222] px-4 py-1.5 rounded-full backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <button
                key={item.name}
                id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => scrollToSection(item.href)}
                className={`px-3.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1e1e1e] text-[#00f2ff] shadow-[0_0_10px_rgba(0,242,255,0.15)] border border-[#00f2ff]/20'
                    : 'text-zinc-400 hover:text-[#00f2ff]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            id="nav-cta-button"
            onClick={() => scrollToSection('#contact')}
            className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#00f2ff] hover:text-black hover:shadow-[0_0_15px_#00f2ff] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>LET'S TALK</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open Navigation Menu"
            className="p-2 rounded-xl text-zinc-300 bg-[#151515] border border-[#222] hover:text-[#00f2ff]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden mt-3 px-5 pt-4 pb-6 bg-[#0c0c0c]/98 backdrop-blur-xl border-b border-[#222] shadow-2xl"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-[#00f2ff] hover:bg-[#151515] rounded-xl transition-colors"
              >
                {item.name}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-[#222]">
              <button
                onClick={() => scrollToSection('#contact')}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00f2ff] text-black hover:shadow-[0_0_15px_#00f2ff] transition-all"
              >
                <span>LET'S TALK</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

