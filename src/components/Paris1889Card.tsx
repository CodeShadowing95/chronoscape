import React from 'react';

const Paris1889Card: React.FC = () => {
  const scrollToAI = () => {
    const element = document.getElementById('ai-experience');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="paris" className="bg-gradient-to-br from-yellow-900/30 to-red-900/30 backdrop-blur-sm rounded-2xl p-8 border border-yellow-500/30 hover:border-yellow-500/60 transition-all">
      <div className="text-6xl mb-4">🗼</div>
      
      <h3 className="text-4xl font-bold text-white mb-3">
        Paris 1889 – World's Fair & Eiffel Tower
      </h3>
      
      <div className="h-1 w-20 bg-gradient-to-r from-yellow-600 to-red-700 rounded-full mb-6"></div>
      
      <p className="text-gray-300 text-lg mb-4 leading-relaxed">
        Step into the City of Light during the most spectacular World's Fair ever held. 
        Marvel at the newly unveiled Eiffel Tower, the tallest structure on Earth. 
        Stroll through illuminated exhibitions showcasing humanity's greatest achievements, 
        then relax in elegant Belle Époque cafés where artists and intellectuals gather.
      </p>
      
      <div className="bg-black/30 rounded-xl p-6 mb-6">
        <h4 className="text-xl font-semibold text-yellow-400 mb-3">Experiences Include:</h4>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start">
            <span className="text-yellow-500 mr-2">✦</span>
            <span>Visit the 1889 World's Fair and its revolutionary exhibits</span>
          </li>
          <li className="flex items-start">
            <span className="text-yellow-500 mr-2">✦</span>
            <span>Discover the brand-new Eiffel Tower and ascend to its summit</span>
          </li>
          <li className="flex items-start">
            <span className="text-yellow-500 mr-2">✦</span>
            <span>Wander through Parisian cafés, salons, and artistic gatherings</span>
          </li>
          <li className="flex items-start">
            <span className="text-yellow-500 mr-2">✦</span>
            <span>Experience the electric lights illuminating the city for the first time</span>
          </li>
        </ul>
      </div>
      
      <button
        onClick={scrollToAI}
        className="w-full bg-gradient-to-r from-yellow-600 to-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg"
      >
        Plan an AI-powered trip to Paris 1889
      </button>
    </div>
  );
};

export default Paris1889Card;
