import React, { useEffect, useRef } from 'react';
import { Sunrise, Sprout, Heart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  sunrise: Sunrise,
  sprout: Sprout,
  heart: Heart,
};

export const WhyUsSection: React.FC = () => {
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
    <section id="why-us" className="bg-surface py-16 md:py-24">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="reveal font-display text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight font-tamil">
            {siteContent.whyUs.heading}
          </h2>
          <p className="reveal text-lg text-text-muted font-tamil">
            {siteContent.whyUs.subheading}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {siteContent.whyUs.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="reveal text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                  <IconComponent className="w-10 h-10 text-primary" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-bold text-text mb-4 font-tamil">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed font-tamil">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
