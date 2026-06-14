import React, { useEffect, useRef } from 'react';
import { Wheat } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.reveal');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="bg-surface py-16 md:py-24">
      <div ref={sectionRef} className="max-w-3xl mx-auto px-4 md:px-8 text-center">
        {/* Icon */}
        <div className="reveal inline-flex items-center justify-center mb-6">
          <Wheat className="w-12 h-12 text-secondary" strokeWidth={1.5} />
        </div>

        {/* Overline */}
        <p className="reveal text-sm uppercase tracking-wider text-text-muted mb-4 font-tamil">
          {siteContent.about.overline}
        </p>

        {/* Heading */}
        <h2 className="reveal font-display text-4xl md:text-5xl font-bold text-primary mb-6 tracking-tight font-tamil">
          {siteContent.about.heading}
        </h2>

        {/* Body Paragraphs */}
        <div className="space-y-6">
          {siteContent.about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="reveal text-base md:text-lg text-text leading-relaxed font-tamil"
              style={{ animationDelay: `${(index + 3) * 100}ms` }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
