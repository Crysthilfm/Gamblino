'use client';
import React from 'react';
import Navbar from "../component/navbar";

export default function AboutPage() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-start pt-32 pb-20 px-4 md:px-8 font-sans text-slate-800 overflow-y-auto absolute top-0 left-0">
      <Navbar />
      
      <div className="max-w-3xl w-full bg-white/80 backdrop-blur-md border-2 border-slate-100 rounded-[40px] p-8 md:p-14 shadow-lg flex flex-col gap-8 text-center relative z-10 mt-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest uppercase text-slate-700 opacity-90 drop-shadow-sm mb-2">
          About Gamblino
        </h1>
        
        <p className="text-lg text-slate-600 leading-relaxed font-medium">
          Welcome! This web application is a simple, fun playground for random and chance-based activities like our <strong>Lotto</strong> drawing and <strong>Dice</strong> rolling simulator. It was crafted with the use of groundbreaking <strong>AI</strong> and <strong>Antigravity</strong> capabilities.
        </p>

        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-3xl p-6 md:p-8 shadow-inner mx-auto my-2 w-full">
          <h2 className="text-xl font-bold text-yellow-600 mb-4 uppercase tracking-wider">A Message to Aspiring Vibe Coders</h2>
          <p className="text-slate-600 italic font-medium leading-relaxed">
            "Never stop building. The gap between your ideas and reality is bridged simply by trying, breaking things, and trying again. Keep pushing the boundaries of what you can create—your vibe and imagination are your greatest tools as a developer."
          </p>
        </div>

        <div className="mt-4 pt-8 border-t-2 border-slate-100 space-y-3">
          <p className="font-bold text-slate-700 text-xl tracking-tight">Michael Rei Ricamata</p>
          <p className="text-slate-500 font-semibold uppercase text-sm tracking-wider">Owner & Creator</p>
          <p className="pt-2">
            <a href="mailto:michael.ricamata@outlook.com" className="text-blue-500 hover:text-blue-600 active:text-blue-700 font-semibold transition-colors underline underline-offset-4 decoration-blue-200 hover:decoration-blue-400">
              michael.ricamata@outlook.com
            </a>
          </p>
        </div>
      </div>

      {/* Filler Spinning Dice Section */}
      <div className="flex gap-8 md:gap-16 mt-20 perspective-1000 mb-20 opacity-80 pointer-events-none drop-shadow-md">
         <SpinningDice delay="0s" color="red" />
         <SpinningDice delay="-2s" color="blue" />
         <SpinningDice delay="-4s" color="yellow" />
      </div>

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .face-front  { transform: translateZ(32px); }
        .face-bottom { transform: rotateX(90deg) translateZ(32px); }
        .face-right  { transform: rotateY(90deg) translateZ(32px); }
        .face-left   { transform: rotateY(-90deg) translateZ(32px); }
        .face-top    { transform: rotateX(-90deg) translateZ(32px); }
        .face-back   { transform: rotateX(180deg) translateZ(32px); }
        
        @keyframes endless-roll {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(360deg) rotateY(720deg) rotateZ(360deg); }
        }
      `}</style>
    </div>
  );
}

const SpinningDice = ({ delay, color }: { delay: string, color: string }) => {
  const dotColor = color === 'red' ? 'bg-red-500' : color === 'blue' ? 'bg-blue-500' : 'bg-yellow-500';
  return (
    <div 
       className="w-16 h-16 relative preserve-3d"
       style={{ animation: `endless-roll 10s infinite linear ${delay}` }}
    >
      {/* Face 1 */}
      <div className="absolute w-full h-full bg-white border-2 border-slate-200 rounded-xl flex justify-center items-center face-front shadow-sm">
         <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
      </div>
      {/* Face 2 */}
      <div className="absolute w-full h-full bg-white border-2 border-slate-200 rounded-xl flex justify-between p-2 face-bottom shadow-sm">
         <div className={`w-3 h-3 ${dotColor} rounded-full self-start`}></div>
         <div className={`w-3 h-3 ${dotColor} rounded-full self-end`}></div>
      </div>
      {/* Face 3 */}
      <div className="absolute w-full h-full bg-white border-2 border-slate-200 rounded-xl flex justify-between p-2 face-right shadow-sm">
         <div className={`w-3 h-3 ${dotColor} rounded-full self-start`}></div>
         <div className={`w-3 h-3 ${dotColor} rounded-full self-center`}></div>
         <div className={`w-3 h-3 ${dotColor} rounded-full self-end`}></div>
      </div>
      {/* Face 4 */}
      <div className="absolute w-full h-full bg-white border-2 border-slate-200 rounded-xl flex flex-col justify-between p-2 face-left shadow-sm">
         <div className="flex justify-between w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
         <div className="flex justify-between w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
      </div>
      {/* Face 5 */}
      <div className="absolute w-full h-full bg-white border-2 border-slate-200 rounded-xl flex flex-col justify-between p-2 face-top shadow-sm">
         <div className="flex justify-between w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
         <div className="flex justify-center w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
         <div className="flex justify-between w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
      </div>
      {/* Face 6 */}
      <div className="absolute w-full h-full bg-white border-2 border-slate-200 rounded-xl flex flex-col justify-between p-2 face-back shadow-sm">
         <div className="flex justify-between w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
         <div className="flex justify-between w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
         <div className="flex justify-between w-full">
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
           <div className={`w-3 h-3 ${dotColor} rounded-full`}></div>
         </div>
      </div>
    </div>
  );
}
