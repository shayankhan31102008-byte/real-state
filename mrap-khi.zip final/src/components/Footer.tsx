import { ArrowUp, Instagram, MessageCircle, Mail, MapPin } from "lucide-react";

interface FooterProps {
  onNavClick: (id: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FCFBFA] text-neutral-900 pt-20 pb-10 overflow-hidden border-t border-neutral-200/60 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Upper Master Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-neutral-200 select-none">
          
          {/* Brand Presentation Column (col-span-12 on Mobile / col-span-5 on Desktop) */}
          <div className="lg:col-span-5 flex flex-col justify-between items-start">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="https://i.ibb.co/nq6SDZvj/702191309-18582941155048058-6348309870601199342-n.jpg"
                  alt="MRAP Logo"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 object-cover rounded-full border border-neutral-200 shadow-sm"
                />
                <div>
                  <span className="font-serif text-3xl font-bold tracking-widest text-[#111111] block">
                    MRAP<span className="text-luxury-gold font-sans font-light">-</span>KHI
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.35em] text-neutral-500 font-sans font-bold block mt-0.5">
                    Moeez Rahim & Partners
                  </span>
                </div>
              </div>
              <p className="font-sans text-neutral-600 text-xs md:text-sm leading-relaxed mt-6 max-w-sm">
                Luxury Architectural Design, Bespoke Interior Engineering and High-Strength Heavy Civil Solid Turnkey Construction Solutions. Redefining landmarks across Karachi, Pakistan.
              </p>
            </div>

            {/* Premium Social Vector links */}
            <div className="flex space-x-4 mt-8">
              <a
                href="https://www.instagram.com/mrap.khi?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-50 p-3 border border-neutral-150 hover:border-luxury-gold/50 hover:bg-white text-neutral-600 hover:text-luxury-gold transition-all duration-300"
                id="footer-insta"
                aria-label="Follow on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/923312800929?text=Hello%20MRAP%20-%20Moeez%20Rahim%20%26%20Partners.%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-50 p-3 border border-neutral-150 hover:border-luxury-gold/50 hover:bg-white text-neutral-600 hover:text-luxury-gold transition-all duration-300"
                id="footer-wa"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links Column */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-luxury-gold font-sans font-bold mb-6">
              Navigation Coordinates
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Home Portfolio", id: "home" },
                { name: "Our History (About)", id: "about" },
                { name: "Completed Creations (Projects)", id: "projects" },
                { name: "Practice Services", id: "services" },
                { name: "Coordinate Briefing", id: "contact" }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavClick(item.id)}
                    className="font-sans text-neutral-500 hover:text-neutral-900 text-xs md:text-sm transition-colors duration-300 cursor-pointer focus:outline-none"
                    id={`footer-nav-${item.id}`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Firm Information Coordinate Details */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-luxury-gold font-sans font-bold mb-6">
              Official Headquarters
            </h4>

            <div className="flex items-start space-x-3.5">
              <MapPin className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" />
              <span className="font-sans text-neutral-600 text-xs md:text-sm leading-relaxed">
                Clifton, Karachi, Pakistan.
              </span>
            </div>

            <div className="flex items-start space-x-3.5 pt-1">
              <Mail className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" />
              <a href="mailto:brief@mrap-khi.com" className="font-sans text-neutral-600 hover:text-neutral-900 text-xs md:text-sm leading-relaxed transition-colors">
                brief@mrap-khi.com
              </a>
            </div>

            {/* Brief Legal Quote */}
            <div className="pt-6 border-t border-neutral-200 mt-4">
              <span className="text-[10px] text-neutral-400 font-mono tracking-wide block uppercase">
                SOCIETY AUDITS: KBCA · DHA · CBC APPROVED
              </span>
            </div>
          </div>

        </div>

        {/* Lower Row: Copyright, Back to top */}
        <div className="pt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="font-sans text-[11px] text-neutral-400 text-center sm:text-left tracking-wide">
            © {new Date().getFullYear()} **MRAP-KHI** (Moeez Rahim & Partners). All Rights Reserved. Architectural blueprints, images, and content are protected under luxury design standards.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 bg-neutral-50 border border-neutral-150 hover:border-luxury-gold hover:bg-neutral-900 text-neutral-600 hover:text-white px-4 py-2.5 transition-all duration-300 text-xs uppercase tracking-wider font-semibold cursor-pointer focus:outline-none"
            id="footer-back-to-top"
          >
            <span>Retreat to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
