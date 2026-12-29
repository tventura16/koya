import React from 'react';
import { FaYoutube, FaEnvelope, FaTiktok, FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_LINK = 'https://wa.me/59163460134';
const EMAIL = 'benturaduque2017@gmail.com';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 mt-0">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-stone-800">
          <div>
            <p className="text-stone-100 font-semibold mb-2">Hacienda La Koya</p>
            <p className="text-sm">Un lugar mágico en el corazón de Bolivia.</p>
          </div>
          <div>
            <div className="flex gap-2 text-xl -ml-3 md:ml-0">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-11 h-11 inline-flex items-center justify-center hover:text-stone-100 transition-colors" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="https://www.tiktok.com/@quesero68" target="_blank" rel="noopener noreferrer" className="w-11 h-11 inline-flex items-center justify-center hover:text-stone-100 transition-colors" aria-label="TikTok">
                <FaTiktok />
              </a>
              <a href="https://www.youtube.com/channel/UC08v_sQqE93hU_xYfoLBb_A" target="_blank" rel="noopener noreferrer" className="w-11 h-11 inline-flex items-center justify-center hover:text-stone-100 transition-colors" aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href={`mailto:${EMAIL}`} className="w-11 h-11 inline-flex items-center justify-center hover:text-stone-100 transition-colors" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-stone-400 mt-8">
          © {new Date().getFullYear()} Hacienda La Koya · Bolivia
        </p>
      </div>
    </footer>
  );
};

export default Footer;
