import React, { useState } from 'react';

interface TimelinePoint {
  year: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  color: string;
}

const Timeline: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<number>(0);

  const timelinePoints: TimelinePoint[] = [
    {
      year: '~145 Million Years Ago',
      title: 'Cretaceous Period',
      description: 'Journey to the age of dinosaurs and witness Earth in its most primal state.',
      highlights: [
        'Observe Tyrannosaurus Rex and Triceratops',
        'Explore lush prehistoric forests',
        'Witness the dawn of flowering plants',
      ],
      image: '🦖',
      color: 'bg-gradient-to-r from-green-500 to-yellow-600',
    },
    {
      year: '1504',
      title: 'Florence, Renaissance',
      description: 'Experience the rebirth of art, science, and culture in Renaissance Florence.',
      highlights: [
        'Visit Michelangelo\'s workshop',
        'Discover groundbreaking scientific innovations',
        'Wander through bustling Renaissance markets',
      ],
      image: '🏛️',
      color: 'bg-gradient-to-r from-red-800 to-amber-600',
    },
    {
      year: '1889',
      title: 'Paris, Belle Époque',
      description: 'Marvel at the World\'s Fair and the newly constructed Eiffel Tower.',
      highlights: [
        'Visit the 1889 World\'s Fair exhibitions',
        'Ascend the brand-new Eiffel Tower',
        'Experience the glamour of Belle Époque cafés',
      ],
      image: '🗼',
      color: 'bg-gradient-to-r from-yellow-600 to-red-700',
    },
  ];

  return (
    <section id="timeline" className="min-h-screen py-20 bg-gradient-to-br from-slate-900 to-purple-900">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-white mb-4">
          Interactive Timeline
        </h2>
        <p className="text-xl text-center text-gray-300 mb-16">
          Select a point in time to explore
        </p>

        {/* Timeline Bar */}
        <div className="relative max-w-6xl mx-auto mb-12">
          <div className="absolute top-1/2 left-0 right-0 h-2 bg-white/20 rounded-full transform -translate-y-1/2"></div>
          
          <div className="relative flex justify-between items-center">
            {timelinePoints.map((point, index) => (
              <button
                key={index}
                onClick={() => setSelectedPoint(index)}
                className={`relative z-10 transition-all transform hover:scale-110 ${
                  selectedPoint === index ? 'scale-125' : ''
                }`}
              >
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-lg transition-all ${
                    selectedPoint === index
                      ? 'bg-white ring-4 ring-purple-500'
                      : 'bg-purple-800 hover:bg-purple-700'
                  }`}
                >
                  {point.image}
                </div>
                <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <p className="text-sm font-semibold text-white">{point.year}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 transition-all duration-500 animate-fade-in">
            <div className={`inline-block px-4 py-2 rounded-full ${timelinePoints[selectedPoint].color} text-white font-semibold mb-4`}>
              {timelinePoints[selectedPoint].year}
            </div>
            
            <h3 className="text-4xl font-bold text-white mb-4">
              {timelinePoints[selectedPoint].title}
            </h3>
            
            <p className="text-xl text-gray-300 mb-6">
              {timelinePoints[selectedPoint].description}
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              {timelinePoints[selectedPoint].highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 rounded-lg p-4 border border-white/10"
                >
                  <p className="text-white">✦ {highlight}</p>
                </div>
              ))}
            </div>

            <button
              className={`mt-6 ${timelinePoints[selectedPoint].color} text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-all transform hover:scale-105`}
            >
              Explore {timelinePoints[selectedPoint].title}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
