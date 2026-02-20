import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gradient-to-r from-purple-900/95 to-blue-900/95 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-r from-purple-900/50 to-blue-900/50'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            ChronoScape
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-purple-300 transition-colors"
            >
              Home
            </button>
            <div className="relative group">
              <button className="text-white hover:text-purple-300 transition-colors">
                Destinations
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-purple-900 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button
                  onClick={() => scrollToSection('paris')}
                  className="block w-full text-left px-4 py-2 text-white hover:bg-purple-800 rounded-t-lg"
                >
                  Paris 1889
                </button>
                <button
                  onClick={() => scrollToSection('cretaceous')}
                  className="block w-full text-left px-4 py-2 text-white hover:bg-purple-800"
                >
                  Cretaceous
                </button>
                <button
                  onClick={() => scrollToSection('florence')}
                  className="block w-full text-left px-4 py-2 text-white hover:bg-purple-800 rounded-b-lg"
                >
                  Florence 1504
                </button>
              </div>
            </div>
            <button
              onClick={() => scrollToSection('ai-experience')}
              className="text-white hover:text-purple-300 transition-colors"
            >
              AI Experience
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-white hover:text-purple-300 transition-colors"
            >
              About
            </button>
          </div>

          <button
            onClick={() => scrollToSection('ai-experience')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105"
          >
            Start your journey
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
