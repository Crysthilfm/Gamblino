'use client';
import Image from "next/image";
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from "./component/navbar";

export default function Lotto() {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5, 6]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const generateLotto = async () => {
    setIsGenerating(true);
    setNumbers([1, 2, 3, 4, 5, 6]);
    
    for (let i = 0; i < 6; i++) {
      setCurrentIndex(i);
      // 2-second delay per number to show the "shuffling" animation
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      const newNum = Math.floor(Math.random() * 42) + 1;
      setNumbers((prev) => {
        const updated = [...prev];
        updated[i] = newNum;
        return updated;
      });
    }
    setIsGenerating(false);
    setCurrentIndex(-1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center font-sans text-slate-900">
      <Navbar></Navbar>
      <h1 className="text-3xl font-extrabold tracking-[0.2em] mb-16 uppercase text-slate-700 opacity-90 drop-shadow-sm">
        Michaellotto
      </h1>
      
      <div className="flex justify-center w-full mb-8">
        <div className="mx-4 number-node pl-2">
          <label className="input-label mr-2" htmlFor="bet-amount">Lotto Size</label>
          <div className="input-container">
            <input type="number" id="bet-amount" max={9} placeholder="0" />
          </div>
        </div>

        <div className="mx-4 number-node pl-2" >
            <label className="input-label mr-2 p-" htmlFor="bet-amount">Lotto Max</label>
            <div className="input-container">
              <input type="number" id="bet-amount" placeholder="0" />
            </div>
        </div>
      </div>
      

      <div className="flex gap-4 md:gap-6 mb-16">
        {numbers.map((num, idx) => (
          <div
            key={idx}
            className={`w-14 h-14 md:w-20 md:h-20 flex items-center justify-center rounded-3xl border-2 text-2xl font-semibold transition-all duration-700 shadow-sm ${
              num ? 'border-red-300 text-red-600 bg-red-50' : 'border-slate-200 text-slate-400 bg-white/50'
            } ${currentIndex === idx ? 'ring-4 ring-yellow-300 ring-offset-2 scale-110 bg-white' : ''}`}
          >
            {currentIndex === idx ? <ShufflingNumber /> : num || '—'}
          </div>
        ))}
      </div>

      <button
        onClick={generateLotto}
        disabled={isGenerating}
        className={`px-10 py-3 rounded-full border-2 border-yellow-400 hover:border-yellow-500 text-sm font-bold uppercase tracking-widest transition-all bg-yellow-400 text-yellow-900 hover:bg-yellow-500 hover:shadow-lg ${
          isGenerating ? 'opacity-50 cursor-not-allowed grayscale' : 'active:scale-95'
        }`}
      >
        {isGenerating ? 'Drawing...' : 'Start Draw'}
      </button>
    </div>
  );
}

function ShufflingNumber() {
  const [val, setVal] = useState(1);
  useEffect(() => {
    const interval = setInterval(() => {
      setVal(Math.floor(Math.random() * 64) + 1);
    }, 80);
    return () => clearInterval(interval);
  }, []);
  return <span className="animate-pulse">{val}</span>;
}
