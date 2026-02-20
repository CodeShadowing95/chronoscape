import React, { useState } from 'react';

const AboutAgency: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const team = [
    {
      role: 'Chief Temporal Navigator',
      name: 'Dr. Elena Chronos',
      description: 'Pioneer in temporal mechanics with 20+ years of experience navigating the timestream.',
      icon: '⏱️',
    },
    {
      role: 'Lead Time Guide',
      name: 'Marcus Tempus',
      description: 'Expert historian and cultural liaison, fluent in 47 historical languages and customs.',
      icon: '🎓',
    },
    {
      role: 'Safety & Paradox Prevention',
      name: 'Dr. Sarah Timeline',
      description: 'Ensures every journey maintains temporal integrity and traveler safety.',
      icon: '🛡️',
    },
    {
      role: 'AI & Personalization Director',
      name: 'Alex Nexus',
      description: 'Develops cutting-edge AI to create perfectly tailored temporal experiences.',
      icon: '🤖',
    },
  ];

  const faqs = [
    {
      question: 'Is time travel safe?',
      answer: 'Absolutely! Our temporal technology has been tested across millions of journeys. We use quantum stabilization fields to ensure your complete safety, and our paradox prevention systems guarantee no interference with historical events.',
    },
    {
      question: 'Can I change history?',
      answer: 'No. Our temporal containment protocols ensure you experience history as an observer only. You can interact with the environment through our safe-view technology, but you cannot alter any historical events or timelines.',
    },
    {
      question: 'How does AI help in my journey?',
      answer: 'Our advanced AI analyzes your preferences, interests, and personality to create a perfectly customized itinerary. It recommends destinations, plans activities, and even provides real-time guidance during your journey through our virtual time guides.',
    },
    {
      question: 'What should I bring on a time journey?',
      answer: 'Nothing! We provide all necessary equipment including period-appropriate clothing (for observation), temporal stabilizers, and universal translators. Just bring your curiosity and sense of adventure!',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-white mb-4">
          About ChronoScape
        </h2>
        <p className="text-xl text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          Your trusted partner in temporal exploration since 2025
        </p>

        {/* Mission Statement */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              At ChronoScape, we believe that history should be experienced, not just read about. 
              Our mission is to make time travel accessible, safe, and profoundly transformative 
              for every traveler who walks through our temporal gates.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Combining cutting-edge temporal technology with AI-powered personalization, we create 
              journeys that educate, inspire, and forever change how you see the past—and the future.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-8">Meet Our Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105"
              >
                <div className="text-5xl mb-4 text-center">{member.icon}</div>
                <h4 className="text-purple-400 font-semibold text-sm mb-2 text-center uppercase tracking-wide">
                  {member.role}
                </h4>
                <h5 className="text-xl font-bold text-white mb-3 text-center">{member.name}</h5>
                <p className="text-gray-300 text-sm text-center">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-8">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-all"
                >
                  <span className="text-white font-semibold text-lg">{faq.question}</span>
                  <span className="text-purple-400 text-2xl">
                    {openFAQ === index ? '−' : '+'}
                  </span>
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAgency;
