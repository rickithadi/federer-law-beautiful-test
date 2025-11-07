import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface FooterProps {
  siteName: string;
  links: Array<{ text: string; href: string; isExternal: boolean }>;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  socialLinks: Array<{ icon: string; href: string }>;
  html: string;
}

const Footer: React.FC<FooterProps> = ({
  siteName,
  links,
  contactInfo,
  socialLinks,
  html,
}) => {
  return (
    <footer className="bg-brand-1 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">{siteName}</h3>
            <p className="text-brand-2">{html}</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="space-y-2">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.isExternal ? '_blank' : '_self'}
                  rel={link.isExternal ? 'noopener noreferrer' : undefined}
                  className="text-brand-2 hover:text-brand-3 transition-colors"
                >
                  {link.text}
                </a>
              ))}
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-2">
              <div>
                <span className="font-semibold">Phone:</span> {contactInfo.phone}
              </div>
              <div>
                <span className="font-semibold">Email:</span> {contactInfo.email}
              </div>
              <div>
                <span className="font-semibold">Address:</span> {contactInfo.address}
              </div>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-2 hover:text-brand-3 transition-colors"
                >
                  <i className={`fa fa-${link.icon}`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 text-center text-brand-2 text-sm">
          &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;