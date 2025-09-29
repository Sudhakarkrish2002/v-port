import React, { useState, useEffect } from 'react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          // Reset when section goes out of view to re-trigger animations
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('services');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      id: 1,
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful user experiences that engage and delight users.",
      features: [
        "Wireframing and prototyping",
        "User Interface design for web and mobile apps",
        "Usability testing and user feedback analysis",
        "Interaction design and micro-animations"
      ],
      icon: "01"
    },
    {
      id: 2,
      title: "Brand Identity Design",
      description: "Creating cohesive brand identities that tell your story and connect with your audience.",
      features: [
        "Logo design and brand guidelines",
        "Visual identity systems",
        "Brand strategy and positioning",
        "Marketing collateral design"
      ],
      icon: "02"
    },
    {
      id: 3,
      title: "Design Consultation",
      description: "Strategic design guidance to help you make informed decisions about your digital presence.",
      features: [
        "Design strategy and planning",
        "User experience audits",
        "Design system creation",
        "Team training and workshops"
      ],
      icon: "03"
    }
  ];

  return (
    <section id="services" className="py-24 bg-primary-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-primary-900 font-display tracking-tight mb-6">
            What I can do
          </h2>
          <p className="text-xl text-primary-600 max-w-2xl mx-auto leading-relaxed font-light">
            As a digital designer, I craft experiences that connect deeply and spark creativity through thoughtful design.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 hover-lift border border-primary-100 transform hover:scale-105 ${
                isVisible ? 'animate-card-flip' : 'opacity-0'
              }`}
              style={{ 
                animationDelay: `${index * 400}ms`
              }}
            >
              {/* Service Number with Wave Ripple */}
              <div className="mb-6 relative">
                <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg font-display animate-number-count">
                  {service.icon}
                </div>
                <div className="absolute inset-0 w-12 h-12 rounded-2xl border-2 border-accent-400 animate-wave-ripple opacity-0 group-hover:opacity-100"></div>
              </div>

              {/* Service Title */}
              <h3 className="text-2xl font-bold text-primary-900 mb-4 font-display">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-primary-600 mb-8 leading-relaxed font-light">
                {service.description}
              </p>

              {/* Service Features */}
              <ul className="space-y-4">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start group/item">
                    <div className="flex-shrink-0 w-1.5 h-1.5 bg-accent-500 rounded-full mt-2.5 mr-4 group-hover/item:scale-150 transition-transform duration-300"></div>
                    <span className="text-primary-700 text-sm leading-relaxed font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="w-full h-0.5 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-lg text-primary-600 mb-8 font-light">
            Ready to bring your ideas to life?
          </p>
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="btn-primary group relative overflow-hidden"
          >
            <span className="relative z-10">Let's Work Together</span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-accent-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
