import React, { useState } from 'react';

interface Itinerary {
  morning: string;
  afternoon: string;
  evening: string;
}

const ItineraryGenerator: React.FC = () => {
  const [selectedEra, setSelectedEra] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);

  const itineraries: Record<string, Record<string, Itinerary>> = {
    'Paris 1889': {
      Family: {
        morning: 'Start with a gentle tour of the World\'s Fair grounds, visiting the Gallery of Machines and international pavilions',
        afternoon: 'Ascend the Eiffel Tower at a leisurely pace, enjoying the panoramic views and educational exhibits',
        evening: 'Stroll along the Seine, visit a traditional Belle Époque café, and watch the tower\'s new electric lights illuminate',
      },
      Adventurer: {
        morning: 'Race to the top of the Eiffel Tower via the stairs, exploring every level and mechanical marvel',
        afternoon: 'Navigate the bustling fair, seeking out experimental exhibits and technological demonstrations',
        evening: 'Join the bohemian artists in Montmartre, experiencing the vibrant nightlife of 1889 Paris',
      },
      Scholar: {
        morning: 'Deep dive into the scientific exhibits at the World\'s Fair, documenting innovations in electricity and engineering',
        afternoon: 'Study the revolutionary iron architecture of the Eiffel Tower with contemporary engineers',
        evening: 'Attend an intellectual salon discussing the future of science and industry',
      },
      Romantic: {
        morning: 'Private tour of the most beautiful pavilions at the World\'s Fair',
        afternoon: 'Intimate Eiffel Tower experience with champagne at the summit',
        evening: 'Candlelit dinner overlooking the illuminated city, followed by a Seine river cruise',
      },
    },
    Cretaceous: {
      Family: {
        morning: 'Safe observation of herbivorous dinosaurs from our shielded viewing platform, including Triceratops families',
        afternoon: 'Gentle trek through prehistoric forests with expert paleontology guides explaining the ecosystem',
        evening: 'Return to base camp for a campfire discussion about dinosaur behavior and Earth\'s ancient history',
      },
      Adventurer: {
        morning: 'Dawn expedition to track a T-Rex from a safe distance, witnessing apex predator hunting behavior',
        afternoon: 'Jungle exploration seeking rare dinosaur species and documenting undiscovered flora',
        evening: 'Night safari observing nocturnal prehistoric creatures with thermal imaging',
      },
      Scholar: {
        morning: 'Detailed study of dinosaur social structures and communication patterns',
        afternoon: 'Fossil formation observation and geological survey of the Cretaceous landscape',
        evening: 'Data analysis session, correlating observations with modern paleontological theories',
      },
      Romantic: {
        morning: 'Sunrise viewing of peaceful dinosaur herds in the misty prehistoric valleys',
        afternoon: 'Private picnic overlooking ancient landscapes, surrounded by gentle giant sauropods',
        evening: 'Stargazing in the unpolluted Cretaceous sky, viewing constellations from 145 million years ago',
      },
    },
    'Florence 1504': {
      Family: {
        morning: 'Explore Renaissance Florence\'s magnificent architecture and visit family-friendly workshops',
        afternoon: 'Interactive art session learning basic fresco techniques from local artisans',
        evening: 'Piazza festival with period music, food, and traditional games',
      },
      Adventurer: {
        morning: 'Climb the Duomo for breathtaking views, then navigate the city\'s hidden passages and towers',
        afternoon: 'Witness the competitive world of Renaissance artist workshops, including a debate at the Accademia',
        evening: 'Join a thrilling mystery tour through Florence\'s medieval streets and secret societies',
      },
      Scholar: {
        morning: 'Private viewing of Michelangelo\'s works-in-progress with scholarly discussion',
        afternoon: 'Study sessions with Renaissance mathematicians and inventors, exploring new scientific theories',
        evening: 'Philosophical debate at a humanist gathering, discussing classical texts and modern ideas',
      },
      Romantic: {
        morning: 'Stroll through the Boboli Gardens with period poetry readings',
        afternoon: 'Exclusive viewing of art masterpieces in intimate galleries',
        evening: 'Candlelit dinner in a Renaissance palazzo, serenaded by period musicians',
      },
    },
  };

  const handleGenerate = () => {
    if (selectedEra && selectedType) {
      setItinerary(itineraries[selectedEra][selectedType]);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
      <h3 className="text-3xl font-bold text-white mb-2">AI-Generated Itinerary</h3>
      <p className="text-gray-300 mb-6">Create a personalized day-by-day schedule for your journey</p>

      {!itinerary ? (
        <div className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-3">Select Era:</label>
            <select
              value={selectedEra}
              onChange={(e) => setSelectedEra(e.target.value)}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/20 focus:outline-none focus:border-purple-500"
            >
              <option value="" className="bg-purple-900">Choose an era...</option>
              <option value="Paris 1889" className="bg-purple-900">Paris 1889</option>
              <option value="Cretaceous" className="bg-purple-900">Cretaceous</option>
              <option value="Florence 1504" className="bg-purple-900">Florence 1504</option>
            </select>
          </div>

          <div>
            <label className="block text-white font-semibold mb-3">Traveler Type:</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/20 focus:outline-none focus:border-purple-500"
            >
              <option value="" className="bg-purple-900">Choose your style...</option>
              <option value="Family" className="bg-purple-900">Family</option>
              <option value="Adventurer" className="bg-purple-900">Adventurer</option>
              <option value="Scholar" className="bg-purple-900">Scholar</option>
              <option value="Romantic" className="bg-purple-900">Romantic</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedEra || !selectedType}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
          >
            Generate my AI itinerary
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl p-6 border border-purple-500/50">
            <h4 className="text-2xl font-bold text-white mb-4 text-center">
              Your {selectedEra} {selectedType} Itinerary
            </h4>

            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-4 border-l-4 border-yellow-500">
                <h5 className="text-yellow-400 font-semibold mb-2 flex items-center">
                  <span className="text-2xl mr-2">🌅</span> Morning
                </h5>
                <p className="text-gray-300">{itinerary.morning}</p>
              </div>

              <div className="bg-black/30 rounded-lg p-4 border-l-4 border-orange-500">
                <h5 className="text-orange-400 font-semibold mb-2 flex items-center">
                  <span className="text-2xl mr-2">☀️</span> Afternoon
                </h5>
                <p className="text-gray-300">{itinerary.afternoon}</p>
              </div>

              <div className="bg-black/30 rounded-lg p-4 border-l-4 border-purple-500">
                <h5 className="text-purple-400 font-semibold mb-2 flex items-center">
                  <span className="text-2xl mr-2">🌙</span> Evening
                </h5>
                <p className="text-gray-300">{itinerary.evening}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setItinerary(null)}
            className="w-full bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all"
          >
            Create another itinerary
          </button>
        </div>
      )}
    </div>
  );
};

export default ItineraryGenerator;
