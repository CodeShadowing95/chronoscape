import React from 'react';

const Florence1504Card: React.FC = () => {
  const scrollToAI = () => {
    const element = document.getElementById('ai-experience');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="florence" className="bg-gradient-to-br from-red-900/30 to-amber-900/30 backdrop-blur-sm rounded-2xl p-8 border border-red-500/30 hover:border-red-500/60 transition-all">
      <div className="text-6xl mb-4">🎨</div>
      
      <h3 className="text-4xl font-bold text-white mb-3">
        Florence 1504 – Renaissance in Motion
      </h3>
      
      <div className="h-1 w-20 bg-gradient-to-r from-red-800 to-amber-600 rounded-full mb-6"></div>
      
      <p className="text-gray-300 text-lg mb-4 leading-relaxed">
        Immerse yourself in the heart of the Renaissance, where art, science, and philosophy 
        flourish in perfect harmony. Walk the cobblestone streets where Michelangelo sculpts 
        his masterpieces and Leonardo da Vinci sketches revolutionary inventions. Experience 
        the vibrant daily life of a city that redefined human potential.
      </p>
      
      <div className="bg-black/30 rounded-xl p-6 mb-6">
        <h4 className="text-xl font-semibold text-amber-400 mb-3">Experiences Include:</h4>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start">
            <span className="text-amber-500 mr-2">✦</span>
            <span>Visit Michelangelo's workshop during David's creation (fictional encounter)</span>
          </li>
          <li className="flex items-start">
            <span className="text-amber-500 mr-2">✦</span>
            <span>Discover Renaissance innovations in art, architecture, and science</span>
          </li>
          <li className="flex items-start">
            <span className="text-amber-500 mr-2">✦</span>
            <span>Stroll through bustling markets and magnificent piazzas</span>
          </li>
          <li className="flex items-start">
            <span className="text-amber-500 mr-2">✦</span>
            <span>Attend philosophical debates and artistic gatherings</span>
          </li>
        </ul>
      </div>
      
      <button
        onClick={scrollToAI}
        className="w-full bg-gradient-to-r from-red-800 to-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-red-900 hover:to-amber-700 transition-all transform hover:scale-105 shadow-lg"
      >
        Plan an AI-powered trip to Florence 1504
      </button>
    </div>
  );
};

export default Florence1504Card;
