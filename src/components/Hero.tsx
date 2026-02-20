import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const eras = [
    {
      title: 'Cretaceous',
      period: '~145 Million Years Ago',
      description: 'Experience the age of dinosaurs in their natural habitat',
      icon: '🦕',
      color: 'from-green-600 to-yellow-700',
    },
    {
      title: 'Florence 1504',
      period: 'Renaissance Era',
      description: 'Walk among the masters of art and science',
      icon: '🎨',
      color: 'from-red-800 to-amber-600',
    },
    {
      title: 'Paris 1889',
      period: 'Belle Époque',
      description: 'Marvel at the World\'s Fair and the new Eiffel Tower',
      icon: '🗼',
      color: 'from-yellow-600 to-red-700',
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
            Travel Through Time
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              with ChronoScape
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            An immersive time-travel agency powered by cutting-edge AI, offering personalized journeys to history's most extraordinary moments
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => scrollToSection('ai-experience')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Let AI choose my destination
            </button>
            <button
              onClick={() => scrollToSection('timeline')}
              className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all border-2 border-white/30"
            >
              Explore the eras
            </button>
          </div>
        </div>

        {/* Era Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {eras.map((era, index) => (
            <div
              key={era.title}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/20 transition-all transform hover:scale-105 hover:-translate-y-2 border border-white/20"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="text-6xl mb-4">{era.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{era.title}</h3>
              <p className="text-purple-300 text-sm mb-3">{era.period}</p>
              <p className="text-gray-300">{era.description}</p>
              <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${era.color}`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
