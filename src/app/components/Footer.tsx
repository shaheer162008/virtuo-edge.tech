import React from 'react';
import { HiOutlineMail } from 'react-icons/hi';
import { FiPhone } from 'react-icons/fi';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { socialLinks, contactInfo } from '@/lib/socials';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const getIconComponent = (iconName: string) => {
    switch(iconName) {
      case 'linkedin':
        return <FaLinkedinIn />;
      case 'instagram':
        return <FaInstagram />;
      case 'facebook':
        return <FaFacebookF />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-[#0f1419] border-t border-[#135ACD]/20 text-white py-10 md:py-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <img src="/virtuo-edge-logo.png" alt="Virtuo Edge" className="h-10 w-10" />
            <img src="/virtuo-edge-text.png" alt="Virtuo Edge" className="h-8 w-auto" />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a
              href={contactInfo.phoneLink}
              className="flex items-center gap-2 text-gray-300 hover:text-[#135ACD] transition-colors"
            >
              <FiPhone className="text-xl" />
              <span>{contactInfo.phone}</span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-gray-600"></div>
            <a
              href={contactInfo.emailLink}
              className="flex items-center gap-2 text-gray-300 hover:text-[#135ACD] transition-colors"
            >
              <HiOutlineMail className="text-xl" />
              <span>{contactInfo.email}</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#135ACD] transition-colors duration-300 text-xl"
                aria-label={link.label}
              >
                {getIconComponent(link.icon)}
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-4xl h-[1px] bg-gray-800"></div>

          {/* Copyright */}
          <div className="text-gray-400 text-sm text-center">
            <p>© {currentYear} Virtuo Edge. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;