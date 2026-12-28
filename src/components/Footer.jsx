import React from 'react';
import { FaYoutube, FaEnvelope, FaTiktok, FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_LINK = 'https://wa.me/59163460134';
const EMAIL = 'benturaduque2017@gmail.com';

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-12 mt-0">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-zinc-800">
          <div>
            <p className="text-zinc-100 font-semibold mb-2">Hacienda La Koya</p>
            <p className="text-sm">Un lugar mágico en el corazón de Bolivia.</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-400 mb-4">Secciones</p>
            <ul className="text-sm">
              <li><a href="#inicio" className="inline-flex items-center min-h-11 hover:text-zinc-100 transition-colors">Inicio</a></li>
              <li><a href="#historia" className="inline-flex items-center min-h-11 hover:text-zinc-100 transition-colors">Historia</a></li>
              <li><a href="#gastronomia" className="inline-flex items-center min-h-11 hover:text-zinc-100 transition-colors">Gastronomía</a></li>
              <li><a href="#ubicacion" className="inline-flex items-center min-h-11 hover:text-zinc-100 transition-colors">Ubicación</a></li>
              <li><a href="#videos" className="inline-flex items-center min-h-11 hover:text-zinc-100 transition-colors">Videos</a></li>
              <li><a href="#galeria" className="inline-flex items-center min-h-11 hover:text-zinc-100 transition-colors">Galería</a></li>
              <li><a href="#faq" className="inline-flex items-center min-h-11 hover:text-zinc-100 transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-400 mb-4">Contacto</p>
            <div className="flex space-x-2 text-xl">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-11 h-11 inline-flex items-center justify-center hover:text-zinc-100 transition-colors" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="https://www.tiktok.com/@quesero68" target="_blank" rel="noopener noreferrer" className="w-11 h-11 inline-flex items-center justify-center hover:text-zinc-100 transition-colors" aria-label="TikTok">
                <FaTiktok />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="w-11 h-11 inline-flex items-center justify-center hover:text-zinc-100 transition-colors" aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href={`mailto:${EMAIL}`} className="w-11 h-11 inline-flex items-center justify-center hover:text-zinc-100 transition-colors" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-zinc-400 mt-8">
          © {new Date().getFullYear()} Hacienda La Koya · Bolivia
        </p>
      </div>
    </footer>
  );
};

export default Footer;
