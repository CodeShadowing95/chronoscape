import React, { useState } from 'react';

interface Message {
  text: string;
  isAI: boolean;
}

const TimeGuideChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: 'Welcome, time traveler! Which era are you curious about?',
      isAI: true,
    },
    {
      text: 'I can help you choose between Paris 1889, the Cretaceous, and Florence 1504.',
      isAI: true,
    },
  ]);
  const [input, setInput] = useState('');

  const aiResponses = [
    'Paris 1889 was an incredible time! The Eiffel Tower had just been completed, and the World\'s Fair was showcasing the latest innovations. Would you like to know more?',
    'The Cretaceous period is fascinating! You\'ll encounter dinosaurs like the T-Rex and Triceratops in their natural habitat. It\'s our most adventurous destination!',
    'Florence in 1504 was the epicenter of the Renaissance. Michelangelo was working on his masterpieces, and the city was alive with artistic innovation.',
    'Each era offers unique experiences. What aspects interest you most: adventure, culture, or innovation?',
    'I recommend considering your interests: art lovers adore Florence, thrill-seekers prefer the Cretaceous, and those fascinated by progress choose Paris.',
    'Our time travel technology ensures complete safety. You\'ll experience history without any risk to the timeline.',
    'Great question! Each journey is customized to your preferences. Our AI analyzes your interests to create the perfect itinerary.',
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessages = [...messages, { text: input, isAI: false }];
    
    // Generate AI response
    const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
    
    setTimeout(() => {
      setMessages([...newMessages, { text: randomResponse, isAI: true }]);
    }, 500);

    setMessages(newMessages);
    setInput('');
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
      <h3 className="text-3xl font-bold text-white mb-2">Virtual Time Guide Chat</h3>
      <p className="text-gray-300 mb-6">Chat with our AI time guide to plan your journey</p>

      <div className="bg-black/30 rounded-xl p-4 h-96 overflow-y-auto mb-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.isAI ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                message.isAI
                  ? 'bg-purple-600 text-white rounded-tl-none'
                  : 'bg-blue-600 text-white rounded-tr-none'
              }`}
            >
              {message.isAI && (
                <p className="text-xs text-purple-200 mb-1">AI Time Guide</p>
              )}
              <p>{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about time travel destinations..."
          className="flex-1 bg-white/10 text-white px-4 py-3 rounded-full border border-white/20 focus:outline-none focus:border-purple-500 placeholder-gray-400"
        />
        <button
          onClick={handleSend}
          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default TimeGuideChat;
