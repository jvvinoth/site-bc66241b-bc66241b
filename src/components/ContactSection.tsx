import React, { useEffect, useRef } from 'react';
import { MapPin, Clock, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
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

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${siteContent.contact.whatsapp.phone.replace(/[^0-9]/g, '')}`,
      '_blank'
    );
  };

  return (
    <section id="contact" className="bg-background py-16 md:py-24">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="reveal font-display text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight font-tamil">
            {siteContent.contact.heading}
          </h2>
          <p className="reveal text-lg text-text-muted font-tamil">
            {siteContent.contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column - Location & Hours */}
          <div className="space-y-8">
            {/* Location */}
            <div className="reveal bg-surface p-8 rounded-3xl shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-text mb-2 font-tamil">
                    {siteContent.contact.location.title}
                  </h3>
                  <p className="text-base text-text-muted font-tamil">
                    {siteContent.contact.location.address}
                  </p>
                  <p className="text-base text-text-muted font-tamil">
                    {siteContent.contact.location.city}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="reveal bg-surface p-8 rounded-3xl shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-text mb-2 font-tamil">
                    {siteContent.contact.hours.title}
                  </h3>
                  <p className="text-base text-text-muted mb-1 font-tamil">
                    {siteContent.contact.hours.weekdays}
                  </p>
                  <p className="text-base text-text-muted font-tamil">
                    {siteContent.contact.hours.sunday}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - WhatsApp CTA */}
          <div className="reveal">
            <div className="bg-gradient-to-br from-accent to-accent-dark p-8 md:p-12 rounded-3xl shadow-xl h-full flex flex-col justify-center text-white">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-6">
                <MessageCircle className="w-8 h-8" />
              </div>
              
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-4 font-tamil">
                {siteContent.contact.whatsapp.heading}
              </h3>
              
              <p className="text-lg mb-8 opacity-95 font-tamil">
                {siteContent.contact.whatsapp.description}
              </p>
              
              <button
                onClick={handleWhatsAppClick}
                className="bg-white text-accent px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-tamil inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                {siteContent.contact.whatsapp.buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
