'use client';
import React, { useState, useEffect } from 'react';
import Navbar from "../component/navbar";

export default function DicePage() {
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = async () => {
    if (isRolling) return;
    setIsRolling(true);
    
    // Simulate rolling delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const newNum = Math.floor(Math.random() * 6) + 1;
    setDiceValue(newNum);
    setIsRolling(false);
  };

  // Maps a dice value 1-6 to the corresponding 3D rotation
  const getRotation = (value: number) => {
    if (isRolling) {
      // Return a style that handles the spinning animation via CSS
      return { animation: 'roll-animation 1.5s ease-out' };
    }
    switch (value) {
      case 1: return { transform: 'rotateX(0deg) rotateY(0deg)' };
      case 2: return { transform: 'rotateX(-90deg) rotateY(0deg)' };
      case 3: return { transform: 'rotateX(0deg) rotateY(-90deg)' };
      case 4: return { transform: 'rotateX(0deg) rotateY(90deg)' };
      case 5: return { transform: 'rotateX(90deg) rotateY(0deg)' };
      case 6: return { transform: 'rotateX(180deg) rotateY(0deg)' };
      default: return { transform: 'rotateX(0deg) rotateY(0deg)' };
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center font-sans text-slate-900 overflow-hidden">
      <Navbar></Navbar>
      <h1 className="text-3xl font-extrabold tracking-[0.2em] mb-16 uppercase text-slate-700 opacity-90 drop-shadow-sm">
        Dice Simulator
      </h1>

      <div className="mb-20 perspective-1000">
        <div 
           className="w-32 h-32 relative preserve-3d transition-transform duration-700"
           style={getRotation(diceValue)}
        >
          {/* Face 1 */}
          <div className="absolute w-full h-full bg-white border-4 border-slate-200 rounded-3xl flex justify-center items-center face-front shadow-sm">
             <div className="w-6 h-6 bg-red-500 rounded-full"></div>
          </div>
          {/* Face 2 */}
          <div className="absolute w-full h-full bg-white border-4 border-slate-200 rounded-3xl flex justify-between p-4 face-bottom shadow-sm">
             <div className="w-6 h-6 bg-blue-500 rounded-full self-start"></div>
             <div className="w-6 h-6 bg-blue-500 rounded-full self-end"></div>
          </div>
          {/* Face 3 */}
          <div className="absolute w-full h-full bg-white border-4 border-slate-200 rounded-3xl flex justify-between p-4 face-right shadow-sm">
             <div className="w-6 h-6 bg-yellow-500 rounded-full self-start"></div>
             <div className="w-6 h-6 bg-yellow-500 rounded-full self-center"></div>
             <div className="w-6 h-6 bg-yellow-500 rounded-full self-end"></div>
          </div>
          {/* Face 4 */}
          <div className="absolute w-full h-full bg-white border-4 border-slate-200 rounded-3xl flex flex-col justify-between p-4 face-left shadow-sm">
             <div className="flex justify-between w-full">
               <div className="w-6 h-6 bg-red-500 rounded-full"></div>
               <div className="w-6 h-6 bg-red-500 rounded-full"></div>
             </div>
             <div className="flex justify-between w-full">
               <div className="w-6 h-6 bg-red-500 rounded-full"></div>
               <div className="w-6 h-6 bg-red-500 rounded-full"></div>
             </div>
          </div>
          {/* Face 5 */}
          <div className="absolute w-full h-full bg-white border-4 border-slate-200 rounded-3xl flex flex-col justify-between p-4 face-top shadow-sm">
             <div className="flex justify-between w-full">
               <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
               <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
             </div>
             <div className="flex justify-center w-full">
               <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
             </div>
             <div className="flex justify-between w-full">
               <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
               <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
             </div>
          </div>
          {/* Face 6 */}
          <div className="absolute w-full h-full bg-white border-4 border-slate-200 rounded-3xl flex flex-col justify-between p-4 face-back shadow-sm">
             <div className="flex justify-between w-full">
               <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
               <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
             </div>
             <div className="flex justify-between w-full">
               <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
               <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
             </div>
             <div className="flex justify-between w-full">
               <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
               <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
             </div>
          </div>
        </div>
      </div>

      <button
        onClick={rollDice}
        disabled={isRolling}
        className={`px-10 py-3 rounded-full border-2 border-yellow-400 hover:border-yellow-500 text-sm font-bold uppercase tracking-widest transition-all bg-yellow-400 text-yellow-900 hover:bg-yellow-500 hover:shadow-lg ${
          isRolling ? 'opacity-50 cursor-not-allowed grayscale' : 'active:scale-95'
        }`}
      >
        {isRolling ? 'Rolling...' : 'Shake'}
      </button>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .face-front  { transform: translateZ(64px); }
        .face-bottom { transform: rotateX(90deg) translateZ(64px); }
        .face-right  { transform: rotateY(90deg) translateZ(64px); }
        .face-left   { transform: rotateY(-90deg) translateZ(64px); }
        .face-top    { transform: rotateX(-90deg) translateZ(64px); }
        .face-back   { transform: rotateX(180deg) translateZ(64px); }
        
        @keyframes roll-animation {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          25% { transform: rotateX(180deg) rotateY(90deg) rotateZ(45deg); }
          50% { transform: rotateX(360deg) rotateY(180deg) rotateZ(90deg); }
          75% { transform: rotateX(540deg) rotateY(270deg) rotateZ(135deg); }
          100% { transform: rotateX(720deg) rotateY(360deg) rotateZ(180deg); }
        }
      `}</style>
    </div>
  );
}
