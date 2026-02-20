import React from 'react';
import Paris1889Card from './Paris1889Card';
import CretaceousCard from './CretaceousCard';
import Florence1504Card from './Florence1504Card';

const Destinations: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-white mb-4">
          Choose Your Destination
        </h2>
        <p className="text-xl text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          Three extraordinary eras await your exploration. Each journey is carefully curated 
          to provide an authentic and immersive experience through time.
        </p>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <CretaceousCard />
          <Florence1504Card />
          <Paris1889Card />
        </div>
      </div>
    </section>
  );
};

export default Destinations;
