import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Services", id: "services" },
    { name: "Why Us", id: "why-us" },
    { name: "Contact", id: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Brand Title */}
          <button
            onClick={() => handleLinkClick("home")}
            className="group flex items-center space-x-3 text-left cursor-pointer focus:outline-none"
            id="nav-logo-btn"
          >
            <img
              src="https://i.ibb.co/nq6SDZvj/702191309-18582941155048058-6348309870601199342-n.jpg"
              alt="MRAP Logo"
              referrerPolicy="no-referrer"
              className="h-10 w-10 object-cover rounded-full border border-neutral-200 shadow-sm transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex flex-col items-start">
              <span className={`font-serif text-2xl font-bold tracking-widest transition-colors duration-300 ${
                isScrolled ? "text-neutral-900 group-hover:text-luxury-gold" : "text-white group-hover:text-luxury-gold"
              }`}>
                MRAP<span className="text-luxury-gold font-sans font-light">-</span>KHI
              </span>
              <span className={`text-[9.5px] uppercase tracking-[0.3em] font-sans font-semibold transition-colors duration-300 ${
                isScrolled ? "text-neutral-500" : "text-neutral-300"
              }`}>
                Moeez Rahim & Partners
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`text-sm tracking-wider uppercase font-sans font-semibold transition-all duration-300 cursor-pointer relative py-1 focus:outline-none ${
                  activeSection === item.id
                    ? "text-luxury-gold"
                    : isScrolled
                      ? "text-neutral-600 hover:text-neutral-900"
                      : "text-white/80 hover:text-white"
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-gold"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Luxury Action Call To Action Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => handleLinkClick("contact")}
              className={`flex items-center space-x-2 border px-5 py-2.5 rounded-none font-sans font-semibold tracking-wider text-xs uppercase transition-all duration-500 cursor-pointer focus:outline-none ${
                isScrolled
                  ? "border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-white"
                  : "border-white/30 text-white bg-white/5 hover:bg-white hover:text-neutral-950 hover:border-white"
              }`}
              id="desktop-contact-cta"
            >
              <span>Request Briefing</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Icon Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 hover:text-luxury-gold focus:outline-none transition-colors ${
              isScrolled ? "text-neutral-900" : "text-white"
            }`}
            id="mobile-menu-toggle-btn"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu Navigation with Framer Motion style transitions */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-white/98 backdrop-blur-lg flex flex-col justify-center px-12 lg:hidden"
            id="mobile-nav-panel"
          >
            <div className="flex flex-col space-y-6 text-left my-auto">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-2xl font-serif tracking-wide text-left py-2 font-medium cursor-pointer focus:outline-none ${
                    activeSection === item.id ? "text-luxury-gold" : "text-neutral-800"
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  <span className="text-sm font-sans font-light text-luxury-gold mr-4">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.name}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-6 border-t border-neutral-100 flex flex-col space-y-4"
              >
                <a
                  href="https://wa.me/923312800929?text=Hello%20MRAP%20-%20Moeez%20Rahim%20%26%20Partners.%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-neutral-600 hover:text-luxury-gold"
                  id="mobile-whatsapp-call"
                >
                  <Phone className="w-4 h-4 text-luxury-gold" />
                  <span className="font-sans text-sm tracking-wider font-medium">+92 331 2800929</span>
                </a>
                <button
                  onClick={() => handleLinkClick("contact")}
                  className="w-full text-center bg-neutral-900 text-white py-4.5 rounded-none font-sans font-semibold text-sm tracking-wider uppercase hover:bg-luxury-gold transition-colors duration-300"
                  id="mobile-nav-cta-btn"
                >
                  Book Private Consultation
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
