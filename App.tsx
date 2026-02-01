
import React, { useState } from 'react';
import HeartBackground from './components/HeartBackground';
import { SlideId, Reason } from './types';
import confetti from 'https://cdn.skypack.dev/canvas-confetti';

const REASONS: Reason[] = [
  {
    icon: "✨",
    description: "The way your eyes light up when you're happy is the highlight of my day, Jaanu."
  },
  {
    icon: "😔",
    description: "Yk how indecisive i am about everything but you."
  },
  {
    icon: "😚",
    description: "Before seeing you me sad sad,😞after seeing you me happy happy😊."
  },
  {
    icon: "☕️",
    description: "You are first person i share tea with."
  },
  {
    icon: "👧",
    description: "Thanking you for making the little girl in me happiest."
  }
];

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<SlideId>(SlideId.INTRO);
  const [showAcchaPopup, setShowAcchaPopup] = useState(false);

  const nextSlide = () => {
    if (currentSlide < SlideId.PROPOSAL) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handleYes = () => {
    setCurrentSlide(SlideId.CELEBRATION);
    
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleNoClick = () => {
    setShowAcchaPopup(true);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-rose-50 overflow-hidden">
      <HeartBackground />
      
      <div className="relative z-10 w-full max-w-lg">
        
        {/* Slide 1: Introduction */}
        {currentSlide === SlideId.INTRO && (
          <div className="glass-card p-8 rounded-3xl shadow-2xl text-center transform transition-all duration-700 hover:scale-105">
            <div className="text-6xl mb-6 animate-bounce">💌</div>
            <h1 className="text-4xl md:text-5xl font-romantic text-rose-600 mb-6">Hey Yogesh...</h1>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              I've been thinking about something for a while now. 
              Before the big day, I wanted to share a few things with you.
            </p>
            <button 
              onClick={nextSlide}
              className="px-10 py-4 bg-rose-500 text-white rounded-full font-bold shadow-lg hover:bg-rose-600 hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-95"
            >
              Continue ❤️
            </button>
          </div>
        )}

        {/* Slide 2: Reasons */}
        {currentSlide === SlideId.REASONS && (
          <div className="glass-card p-8 rounded-3xl shadow-2xl text-center">
            <h2 className="text-3xl font-romantic text-rose-600 mb-8">Why You're My Favorite</h2>
            <div className="space-y-4 mb-8 text-left max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {REASONS.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-white/50 rounded-2xl border border-rose-100 shadow-sm">
                  <span className="text-3xl">{reason.icon}</span>
                  <div>
                    <p className="text-sm text-gray-700 leading-snug">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={nextSlide}
              className="px-10 py-4 bg-rose-500 text-white rounded-full font-bold shadow-lg hover:bg-rose-600 transition-all transform hover:-translate-y-1 active:scale-95"
            >
              One more thing...
            </button>
          </div>
        )}

        {/* Slide 3: One More Thing */}
        {currentSlide === SlideId.ONE_MORE && (
          <div className="glass-card p-10 rounded-[2.5rem] shadow-2xl text-center">
            <div className="text-7xl mb-6 animate-pulse">💝</div>
            <h2 className="text-4xl md:text-5xl font-romantic text-rose-600 mb-6">One More Thing...</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-10 px-4">
              Every moment with you feels like a tiny celebration. You make the mundane magical 
              and the difficult days bearable. <span className="text-rose-500 font-bold">baby</span>, you're 
              not just my favorite person, you're my safe place.
            </p>
            <button 
              onClick={nextSlide}
              className="px-10 py-4 bg-pink-500 text-white rounded-full font-bold shadow-lg hover:bg-pink-600 transition-all flex items-center justify-center gap-2 mx-auto"
            >
              Final Question! 💌 <span className="text-xl">›</span>
            </button>
          </div>
        )}

        {/* Slide 4: The Proposal */}
        {currentSlide === SlideId.PROPOSAL && (
          <div className="glass-card p-8 rounded-3xl shadow-2xl text-center">
            <div className="relative mb-8">
                <div className="text-8xl animate-pulse">💍</div>
                <div className="absolute top-0 right-0 text-3xl animate-ping opacity-75">💖</div>
            </div>
            <h2 className="text-4xl md:text-5xl font-romantic text-rose-600 mb-8">
              Will you be my Valentine, <span className="underline decoration-wavy decoration-rose-300">Yogesh?</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 min-h-[150px]">
              <button 
                onClick={handleYes}
                className="order-1 sm:order-none px-12 py-5 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-2xl rounded-full font-bold shadow-2xl hover:from-rose-600 hover:to-pink-600 transition-all transform hover:scale-110 active:scale-90 animate-bounce"
              >
                YES! ❤️
              </button>
              
              <button
                onClick={handleNoClick}
                className="px-8 py-3 bg-gray-200 text-gray-700 font-semibold rounded-full shadow-lg hover:bg-gray-300 transition-all transform active:scale-95 min-w-[120px]"
              >
                No
              </button>
            </div>
          </div>
        )}

        {/* Slide 5: Celebration State */}
        {currentSlide === SlideId.CELEBRATION && (
          <div className="glass-card p-8 rounded-3xl shadow-2xl text-center">
            <div className="text-8xl mb-6">🥳</div>
            <h1 className="text-5xl md:text-6xl font-romantic text-rose-600 mb-6">Yay!</h1>
            <p className="text-2xl text-gray-700 mb-8 font-romantic">
              I'm the luckiest person in the world! 
              <br />
              <span className="text-rose-400 font-bold italic mt-4 block">See you soon, My Valentine Yogesh!</span>
            </p>
            <div className="flex justify-center gap-4 text-4xl animate-pulse">
                <span>🌹</span><span>🍫</span><span>🧸</span><span>🍷</span>
            </div>
            <div className="mt-8 text-sm text-gray-400 font-medium tracking-widest uppercase">
                Forever & Always
            </div>
          </div>
        )}

      </div>

      {/* Pop-up for 'Accha 🤨' */}
      {showAcchaPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="glass-card p-10 rounded-3xl shadow-2xl text-center max-w-sm w-full transform animate-scaleIn">
            <div className="text-6xl mb-4">🤨</div>
            <h3 className="text-4xl font-romantic text-rose-600 mb-4">accha 🤨</h3>
            <p className="text-gray-700 mb-8">
              Are you sure you meant to click that? Maybe think again, baby...
            </p>
            <button 
              onClick={() => setShowAcchaPopup(false)}
              className="w-full py-3 bg-rose-500 text-white rounded-full font-bold shadow-lg hover:bg-rose-600 transition-all transform hover:scale-105 active:scale-95"
            >
              Okay, re-thinking! 💖
            </button>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 w-full flex justify-between px-8 py-4 pointer-events-none opacity-40 overflow-hidden">
        <div className="text-6xl animate-pulse translate-y-4">🌸</div>
        <div className="text-6xl animate-pulse translate-y-4 delay-1000">🌸</div>
        <div className="hidden md:block text-6xl animate-pulse translate-y-4 delay-500">🌸</div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #fecdd3;
          border-radius: 10px;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </div>
  );
};

export default App;
