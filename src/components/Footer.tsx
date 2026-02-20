import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 to-purple-950 border-t border-white/10">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-4">
              ChronoScape
            </h3>
            <p className="text-gray-400 text-sm">
              Your trusted partner in temporal exploration, making history accessible one journey at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#timeline" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Timeline
                </a>
              </li>
              <li>
                <a href="#ai-experience" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  AI Experience
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-white font-semibold mb-4">Destinations</h4>
            <ul className="space-y-2">
              <li>
                <a href="#paris" className="text-gray-400 hover:text-yellow-400 transition-colors text-sm">
                  Paris 1889
                </a>
              </li>
              <li>
                <a href="#cretaceous" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Cretaceous Period
                </a>
              </li>
              <li>
                <a href="#florence" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                  Florence 1504
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <button className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Terms of Service
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex justify-center space-x-6">
            <button className="text-gray-400 hover:text-purple-400 transition-colors text-2xl">
              📘
            </button>
            <button className="text-gray-400 hover:text-purple-400 transition-colors text-2xl">
              🐦
            </button>
            <button className="text-gray-400 hover:text-purple-400 transition-colors text-2xl">
              📷
            </button>
            <button className="text-gray-400 hover:text-purple-400 transition-colors text-2xl">
              💼
            </button>
          </div>
        </div>

        {/* Copyright & Fun Note */}
        <div className="text-center space-y-2">
          <p className="text-gray-400 text-sm">
            © 2025 ChronoScape Temporal Exploration Agency. All timelines reserved.
          </p>
          <p className="text-purple-400 text-sm italic">
            ✨ No timelines were harmed during these journeys ✨
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
