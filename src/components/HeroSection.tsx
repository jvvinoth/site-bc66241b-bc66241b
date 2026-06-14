import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) observer.observe(contentRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  const handleCtaClick = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative bg-background py-20 md:py-32 min-h-screen flex items-center">
      {/* Decorative gradient blob */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Column - Content */}
          <div ref={contentRef} className="col-span-1 lg:col-span-3 reveal">
            {/* Badge */}
            <div className="inline-block bg-success/10 text-success px-4 py-2 rounded-full text-sm mb-6 font-tamil">
              {siteContent.hero.badge}
            </div>

            {/* Heading */}
            <h1 className="font-display text-5xl md:text-7xl font-bold text-text mb-6 tracking-tight leading-tight">
              <span className="font-tamil block">{siteContent.hero.headline}</span>
              <span className="font-tamil text-primary block mt-2">
                {siteContent.hero.headlineEmphasis}
              </span>
            </h1>

            {/* Subtext */}
            <p className="font-tamil text-lg md:text-xl text-text-muted max-w-xl mb-8 leading-relaxed">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Button */}
            <button
              onClick={handleCtaClick}
              className="bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold shadow-md hover:shadow-xl hover:bg-accent-dark transition-all duration-300 transform hover:-translate-y-1 font-tamil"
            >
              {siteContent.hero.ctaText}
            </button>

            {/* Trust Line */}
            <p className="text-sm text-text-muted mt-6 font-tamil">
              {siteContent.hero.trustLine}
            </p>
          </div>

          {/* Right Column - Image */}
          <div ref={imageRef} className="col-span-1 lg:col-span-2 reveal reveal-delay">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-[3/4] transform hover:scale-[1.02] transition-transform duration-400">
              <img
                src={siteContent.hero.heroImage}
                alt="பேக்கரி சிறப்பு கேக்"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
