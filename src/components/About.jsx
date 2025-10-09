import React, { useState, useEffect } from 'react';

const About = () => {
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

    const element = document.getElementById('about');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);
  const stats = [
    { number: "3+", label: "Years of Experience" },
    { number: "25+", label: "Completed Projects" },
    { number: "15+", label: "Happy Clients" },
    { number: "5+", label: "Design Tools Mastered" }
  ];

  const skills = [
    "UI/UX Design", "Figma", "Adobe XD", "Sketch", 
    "Prototyping", "User Research", "Wireframing", "Visual Design",
    "Interaction Design", "Design Systems", "Usability Testing", "Brand Identity"
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-spiral-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About me
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I'm Vigneshwaran, a UI/UX Designer with a strong focus on user-centric design, interaction thinking, and visual clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Introduction */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                My Story
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                With over 3 years of experience in the digital design space, I've had the privilege of working with startups and established companies to create meaningful digital experiences.
              </p>
              <p className="text-gray-600 leading-relaxed">
                My approach combines design expertise with creative vision, ensuring that every project not only looks great but also provides exceptional user experiences through thoughtful design.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-lightBlue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-lightBlue-600">📞</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Call Today</p>
                    <p className="text-gray-900 font-semibold">+91 86676 81040</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-lightBlue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-lightBlue-600">✉️</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900 font-semibold">er.vigneshwaran56@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats and Skills */}
          <div className="space-y-8">
            {/* Statistics */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 ${isVisible ? 'animate-stat-counter' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-lightBlue-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Skills & Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-lightBlue-100 text-lightBlue-800 rounded-full text-sm font-medium hover:bg-lightBlue-200 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <button
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-primary text-lg px-8 py-4"
              >
                Let's Collaborate
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
