import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section1Props {
  heading: string;
  content: string;
  images: string[];
  links: { text: string; href: string }[];
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section1: React.FC<Section1Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience,
}) => {
  return (
    <section id={id} className="py-12 px-6 bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold text-brand-1 mb-4">{heading}</h2>
            <p className="text-brand-2 text-lg">{content}</p>
            <div className="mt-6">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mr-2 mb-2"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div key={index} className="card bg-brand-3 shadow-lg">
                <figure className="px-4 pt-4">
                  <img src={image} alt={`Attorney ${index + 1}`} className="rounded-xl" />
                </figure>
                <div className="card-body items-center text-center">
                  <h2 className="card-title text-brand-1">Attorney {index + 1}</h2>
                  <p className="text-brand-2">Practice Area</p>
                  <div className="card-actions">
                    <a href="#" className="btn btn-primary">
                      Contact
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;