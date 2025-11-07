import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: any[];
  navigation: {
    html: string;
    links: Array<{
      text: string;
      href: string;
    }>;
  }[];
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-brand-1 text-brand-2 shadow-lg">
      <div className="navbar container mx-auto py-4 px-6">
        <div className="navbar-start">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            {siteName}
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal space-x-4">
            {navigation[0].links.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-md transition-colors ${
                      isActive
                        ? 'bg-brand-3 text-brand-1'
                        : 'hover:bg-brand-3 hover:text-brand-1'
                    }`
                  }
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end space-x-4">
          <a
            href={`tel:${contactInfo.phone}`}
            className="hidden lg:inline-flex items-center space-x-2 text-brand-2 hover:text-brand-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25z"
              />
            </svg>
            <span>{contactInfo.phone}</span>
          </a>
          <Link
            to="/contact-us"
            className="btn btn-primary rounded-md px-6 py-3 transition-colors hover:bg-brand-3 hover:text-brand-1"
          >
            Free Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;