import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "I offer comprehensive UI/UX design, web development, and full-stack solutions. This includes wireframing, prototyping, user interface design, frontend and backend development, database design, and complete application deployment."
    },
    {
      question: "How does the design process work?",
      answer: "My design process follows a user-centered approach: 1) Discovery and research, 2) Wireframing and prototyping, 3) Design and iteration, 4) Development and testing, 5) Launch and optimization. Each phase includes client feedback and collaboration."
    },
    {
      question: "How long does a project usually take?",
      answer: "Project timelines vary based on complexity. Simple websites typically take 2-4 weeks, while complex applications can take 2-6 months. I provide detailed timelines during our initial consultation and keep you updated throughout the process."
    },
    {
      question: "What do I need to provide before starting a project?",
      answer: "I'll need your project requirements, brand guidelines (if any), content, images, and any existing assets. I'll also need access to your domain and hosting accounts for deployment. Don't worry if you don't have everything - I can help guide you through the process."
    },
    {
      question: "Do you offer revisions?",
      answer: "Yes! I include 2-3 rounds of revisions in my standard packages. Additional revisions can be accommodated for an extra fee. My goal is to ensure you're completely satisfied with the final product."
    },
    {
      question: "How do I get started?",
      answer: "Getting started is easy! Simply reach out through the contact form below, and I'll schedule a free consultation call to discuss your project needs, timeline, and budget. From there, we can create a detailed proposal and timeline."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Here are answers to some of the most common questions I receive as a freelance designer and developer. If you don't see your question here, feel free to reach out—I'm happy to help!
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left focus:outline-none focus:ring-2 focus:ring-lightBlue-500 focus:ring-inset"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    <svg
                      className={`w-6 h-6 text-lightBlue-600 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Don't hesitate to reach out! I'm here to help answer any questions you might have about your project.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-primary text-lg px-8 py-4"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
