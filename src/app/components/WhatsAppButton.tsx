import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  const phoneNumber = "923390046730"; // Pakistan number format without +
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-40 group pointer-events-auto"
      aria-label="Contact us on WhatsApp"
      style={{
        visibility: 'visible',
      }}
    >
      {/* Glow Effect Background */}
      <div className="absolute inset-0 bg-[#25D366]/20 rounded-full blur-xl group-hover:bg-[#25D366]/40 transition-all duration-300" />
      
      {/* Button Circle */}
      <div className="relative w-16 h-16 md:w-20 md:h-20 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/60 transition-all duration-300 group-hover:scale-110 cursor-pointer">
        <FaWhatsapp className="w-8 h-8 md:w-10 md:h-10 text-white" />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full mb-4 right-0 bg-gray-900 text-white px-3 py-2 rounded-lg text-xs md:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat with us
      </div>
    </a>
  );
};

export default WhatsAppButton;
