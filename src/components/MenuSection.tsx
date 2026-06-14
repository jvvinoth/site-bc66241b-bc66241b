import React, { useState, useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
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
  }, [activeCategory]);

  const filteredItems =
    activeCategory === 'all'
      ? siteContent.menu.items
      : siteContent.menu.items.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-background py-16 md:py-24">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="reveal font-display text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight font-tamil">
            {siteContent.menu.heading}
          </h2>
          <p className="reveal text-lg text-text-muted font-tamil max-w-2xl mx-auto">
            {siteContent.menu.subheading}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="reveal flex flex-wrap justify-center gap-3 mb-12">
          {siteContent.menu.categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 font-tamil ${
                activeCategory === category.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-surface text-text hover:bg-border'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="reveal group bg-surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.nameTamil}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-text/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-text mb-2 font-tamil">
                  {item.nameTamil}
                </h3>
                {item.description && (
                  <p className="text-sm text-text-muted">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
