import React from 'react';
import IARecommender from './IARecommender';
import TimeGuideChat from './TimeGuideChat';
import ItineraryGenerator from './ItineraryGenerator';

const AIExperience: React.FC = () => {
  return (
    <section id="ai-experience" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-white mb-4">
          AI-Powered Experience
        </h2>
        <p className="text-xl text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          Let our advanced AI help you plan the perfect journey through time
        </p>

        <div className="max-w-6xl mx-auto space-y-8">
          <IARecommender />
          <div className="grid lg:grid-cols-2 gap-8">
            <TimeGuideChat />
            <ItineraryGenerator />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIExperience;
