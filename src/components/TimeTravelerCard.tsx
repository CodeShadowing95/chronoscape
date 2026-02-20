import React, { useState } from 'react';

const TimeTravelerCard: React.FC = () => {
  const [name, setName] = useState('');
  const [favoriteEra, setFavoriteEra] = useState('');
  const [card, setCard] = useState<{
    name: string;
    era: string;
    profile: string;
    badge: string;
    color: string;
  } | null>(null);

  const profiles: Record<string, { description: string; badge: string; color: string }> = {
    'Paris 1889': {
      description: 'A refined explorer of innovation and progress, drawn to the elegance of the Belle Époque and the marvels of human achievement.',
      badge: '🗼',
      color: 'from-yellow-600 to-red-700',
    },
    Cretaceous: {
      description: 'A fearless adventurer with an unquenchable curiosity for Earth\'s ancient mysteries and the raw power of primeval nature.',
      badge: '🦕',
      color: 'from-green-500 to-yellow-600',
    },
    'Florence 1504': {
      description: 'An enlightened soul who seeks beauty, wisdom, and the timeless inspiration found in the Renaissance\'s artistic revolution.',
      badge: '🎨',
      color: 'from-red-800 to-amber-600',
    },
  };

  const handleGenerate = () => {
    if (name && favoriteEra) {
      const profile = profiles[favoriteEra];
      setCard({
        name,
        era: favoriteEra,
        profile: profile.description,
        badge: profile.badge,
        color: profile.color,
      });
    }
  };

  return (
    <section id="traveler-card" className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-white mb-4">
            Time Traveler Card
          </h2>
          <p className="text-xl text-center text-gray-300 mb-12">
            Create your official time traveler identification card
          </p>

          {!card ? (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-3">
                    Your Name / Nickname:
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your time traveler name..."
                    className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/20 focus:outline-none focus:border-purple-500 placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-3">
                    Favorite Era:
                  </label>
                  <select
                    value={favoriteEra}
                    onChange={(e) => setFavoriteEra(e.target.value)}
                    className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/20 focus:outline-none focus:border-purple-500"
                  >
                    <option value="" className="bg-purple-900">Select your favorite era...</option>
                    <option value="Paris 1889" className="bg-purple-900">Paris 1889</option>
                    <option value="Cretaceous" className="bg-purple-900">Cretaceous</option>
                    <option value="Florence 1504" className="bg-purple-900">Florence 1504</option>
                  </select>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!name || !favoriteEra}
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                >
                  Generate my time traveler card
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className={`bg-gradient-to-br ${card.color} rounded-2xl p-8 shadow-2xl border-4 border-white/30 transform hover:scale-105 transition-all`}>
                <div className="bg-black/30 rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-white/70 text-sm uppercase tracking-wide">ChronoScape Agency</p>
                      <p className="text-white/70 text-xs">Official Time Traveler</p>
                    </div>
                    <div className="text-6xl">{card.badge}</div>
                  </div>
                  
                  <div className="border-t border-white/20 pt-4">
                    <h3 className="text-3xl font-bold text-white mb-2">{card.name}</h3>
                    <p className="text-white/90 font-semibold">Preferred Era: {card.era}</p>
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-4">
                  <h4 className="text-white font-semibold mb-2">Time Traveler Profile:</h4>
                  <p className="text-white/90 text-sm">{card.profile}</p>
                </div>

                <div className="mt-4 flex items-center justify-between text-white/70 text-xs">
                  <span>Valid across all timelines</span>
                  <span>ID: #{Math.floor(Math.random() * 1000000)}</span>
                </div>
              </div>

              <button
                onClick={() => setCard(null)}
                className="w-full bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all"
              >
                Create another card
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TimeTravelerCard;
