import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-6 border-t border-white/5 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          <div className="animate-shine">
            <div className="h-24 flex items-center">
              <img 
                src="https://picsum.photos/seed/mba-pea-logo/400/200" 
                alt="MBA Executivo PEA - Porto Executive Academy" 
                className="h-full object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <nav className="flex flex-wrap gap-8">
            <Link to="/" className="text-xs font-medium tracking-widest uppercase hover:text-[#5de0e6] transition-colors text-white">HOME</Link>
            <Link to="/about" className="text-xs font-medium tracking-widest uppercase hover:text-[#5de0e6] transition-colors text-white">QUEM SOMOS</Link>
            <Link to="/contactos" className="text-xs font-medium tracking-widest uppercase hover:text-[#5de0e6] transition-colors text-white">CONTATO</Link>
          </nav>
          
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-white">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-white">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 pt-12 border-t border-white/5">
          <div className="space-y-4 text-sm text-gray-500">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#5de0e6]" />
              info@mbaexectutivo.com
            </div>
            <a 
              href="https://www.google.com/maps/place/PEA+-+Porto+Executive+Academy/@41.1897126,-8.5984516,17z/data=!3m1!4b1!4m6!3m5!1s0xd2465113b8b3745:0x35cb2cbc59bec0ad!8m2!3d41.1897126!4d-8.5984516!16s%2Fg%2F11hrb2752t?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:text-white transition-colors group"
            >
              <MapPin className="w-4 h-4 text-[#5de0e6] mt-1" />
              <span className="group-hover:underline">
                R. Jaime Lopes Amorim, 4465-004 São Mamede de Infesta.
              </span>
            </a>
          </div>
          
          <div className="flex flex-col md:items-end justify-end text-[10px] text-gray-600 uppercase tracking-widest">
            <p>© 2026 | MBA Executivo - Todos os direitos reservados</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
