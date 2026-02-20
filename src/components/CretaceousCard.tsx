import React from 'react';

const CretaceousCard: React.FC = () => {
  const scrollToAI = () => {
    const element = document.getElementById('ai-experience');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="cretaceous" className="bg-gradient-to-br from-green-900/30 to-yellow-900/30 backdrop-blur-sm rounded-2xl p-8 border border-green-500/30 hover:border-green-500/60 transition-all">
      <div className="text-6xl mb-4">🦕</div>
      
      <h3 className="text-4xl font-bold text-white mb-3">
        Cretaceous – Age of Dinosaurs
      </h3>
      
      <div className="h-1 w-20 bg-gradient-to-r from-green-500 to-yellow-600 rounded-full mb-6"></div>
      
      <p className="text-gray-300 text-lg mb-4 leading-relaxed">
        Journey back 145 million years to witness Earth in its most primal glory. 
        Observe magnificent dinosaurs in their natural habitat from the safety of our 
        temporal observation pods. Trek through lush prehistoric jungles where giant 
        ferns tower overhead and witness the dramatic diversity of Mesozoic life.
      </p>
      
      <div className="bg-black/30 rounded-xl p-6 mb-6">
        <h4 className="text-xl font-semibold text-green-400 mb-3">Experiences Include:</h4>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✦</span>
            <span>Safe dinosaur observation safari with expert paleontology guides</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✦</span>
            <span>Explore the prehistoric jungle and discover ancient plant life</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✦</span>
            <span>Learn about Earth's evolution and continental drift</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✦</span>
            <span>Witness the incredible biodiversity of the Mesozoic era</span>
          </li>
        </ul>
      </div>
      
      <button
        onClick={scrollToAI}
        className="w-full bg-gradient-to-r from-green-500 to-yellow-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-green-600 hover:to-yellow-700 transition-all transform hover:scale-105 shadow-lg"
      >
        Plan an AI-powered trip to the Cretaceous
      </button>
    </div>
  );
};

export default CretaceousCard;
