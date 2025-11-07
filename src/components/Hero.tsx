import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeroProps {
  heading: string;
  subheading: string;
  cta: Array<{
    html: string;
    links: Array<{
      text: string;
      href: string;
    }>;
  }>;
  backgroundImage: string;
}

const Hero: React.FC<HeroProps> = ({
  heading,
  subheading,
  cta,
  backgroundImage,
}) => {
  return (
    <section className="hero min-h-screen bg-no-repeat bg-cover bg-center bg-blend-overlay bg-brand-1/80" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="hero-overlay bg-brand-1/50"></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-5 text-4xl lg:text-6xl font-bold">{heading}</h1>
          <p className="mb-5 text-xl lg:text-2xl text-brand-2">{subheading}</p>
          {cta.map((item, index) => (
            <div key={index} className="flex justify-center gap-4">
              {item.links.map((link, linkIndex) => (
                <a key={linkIndex} href={link.href} className="btn btn-primary">{link.text}</a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;