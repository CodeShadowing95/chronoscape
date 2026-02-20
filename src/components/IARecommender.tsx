import React, { useState } from 'react';

interface QuizAnswers {
  personality: string;
  risk: string;
  atmosphere: string;
}

const IARecommender: React.FC = () => {
  const [answers, setAnswers] = useState<QuizAnswers>({
    personality: '',
    risk: '',
    atmosphere: '',
  });
  const [result, setResult] = useState<{
    destination: string;
    explanation: string;
    icon: string;
    color: string;
  } | null>(null);

  const handleAnalysis = () => {
    // Mock AI logic
    let destination = '';
    let explanation = '';
    let icon = '';
    let color = '';

    // Simple logic based on answers
    if (answers.personality === 'Adventurous' || answers.risk === 'High') {
      destination = 'Cretaceous Period';
      explanation = 'Your adventurous spirit and high risk tolerance make you perfect for the ultimate prehistoric safari. Face the most magnificent creatures ever to walk the Earth!';
      icon = '🦕';
      color = 'from-green-500 to-yellow-600';
    } else if (answers.atmosphere === 'Artistic' || answers.personality === 'Romantic') {
      destination = 'Florence 1504';
      explanation = 'Your appreciation for beauty and culture suggests you\'ll thrive in Renaissance Florence, surrounded by the greatest artistic minds in history.';
      icon = '🎨';
      color = 'from-red-800 to-amber-600';
    } else {
      destination = 'Paris 1889';
      explanation = 'Your balanced approach and curiosity align perfectly with the Belle Époque. Experience innovation, culture, and the marvel of the Eiffel Tower!';
      icon = '🗼';
      color = 'from-yellow-600 to-red-700';
    }

    setResult({ destination, explanation, icon, color });
  };

  const exploreDestination = () => {
    const id = result?.destination.includes('Cretaceous') ? 'cretaceous' 
      : result?.destination.includes('Florence') ? 'florence' 
      : 'paris';
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
      <h3 className="text-3xl font-bold text-white mb-2">AI Destination Recommender</h3>
      <p className="text-gray-300 mb-6">Let our AI analyze your preferences and find your perfect era</p>

      {!result ? (
        <div className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-3">You are mostly:</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['Adventurous', 'Curious', 'Romantic', 'Historian'].map((option) => (
                <button
                  key={option}
                  onClick={() => setAnswers({ ...answers, personality: option })}
                  className={`px-4 py-3 rounded-lg transition-all ${
                    answers.personality === option
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-3">Risk tolerance:</label>
            <div className="grid grid-cols-3 gap-3">
              {['Low', 'Medium', 'High'].map((option) => (
                <button
                  key={option}
                  onClick={() => setAnswers({ ...answers, risk: option })}
                  className={`px-4 py-3 rounded-lg transition-all ${
                    answers.risk === option
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-3">Preferred atmosphere:</label>
            <div className="grid grid-cols-3 gap-3">
              {['Urban', 'Nature', 'Artistic'].map((option) => (
                <button
                  key={option}
                  onClick={() => setAnswers({ ...answers, atmosphere: option })}
                  className={`px-4 py-3 rounded-lg transition-all ${
                    answers.atmosphere === option
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAnalysis}
            disabled={!answers.personality || !answers.risk || !answers.atmosphere}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
          >
            Run AI Analysis
          </button>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl p-6 border border-purple-500/50">
          <div className="text-center mb-4">
            <div className="text-6xl mb-4">{result.icon}</div>
            <h4 className="text-2xl font-bold text-white mb-2">Recommended Destination:</h4>
            <div className={`inline-block px-6 py-3 rounded-full bg-gradient-to-r ${result.color} text-white font-bold text-xl mb-4`}>
              {result.destination}
            </div>
          </div>
          <p className="text-gray-300 text-lg mb-6 text-center">{result.explanation}</p>
          <div className="flex gap-4">
            <button
              onClick={exploreDestination}
              className={`flex-1 bg-gradient-to-r ${result.color} text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-all`}
            >
              Explore this era
            </button>
            <button
              onClick={() => setResult(null)}
              className="flex-1 bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all"
            >
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IARecommender;
