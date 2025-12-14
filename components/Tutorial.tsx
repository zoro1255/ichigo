import React from 'react';
import { X, Sword, Coins, Users, Church } from 'lucide-react';
import Button from './Button';

interface TutorialProps {
  onClose: () => void;
}

const Tutorial: React.FC<TutorialProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-slate-900 border-2 border-amber-700/50 p-6 max-w-lg w-full rounded-lg shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-amber-500">
          <X size={24} />
        </button>
        
        <h2 className="text-2xl text-amber-500 mb-6 text-center cinzel border-b border-slate-800 pb-4">
          Duties of the Hand
        </h2>

        <div className="space-y-4 text-slate-300 mb-8">
          <p>
            You are the Hand of the King. Your duty is to maintain balance in the Realm.
            You must manage four pillars of power:
          </p>
          
          <div className="grid grid-cols-2 gap-4 my-6">
            <div className="flex items-center gap-3">
              <div className="text-red-500"><Sword size={20} /></div>
              <span className="text-sm">The Army</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-yellow-500"><Coins size={20} /></div>
              <span className="text-sm">The Treasury</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-green-500"><Users size={20} /></div>
              <span className="text-sm">The People</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-purple-500"><Church size={20} /></div>
              <span className="text-sm">The Faith</span>
            </div>
          </div>

          <p className="font-bold text-amber-100">
            The Rules:
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Make decisions by accepting or rejecting proposals.</li>
            <li>Each choice affects your resources.</li>
            <li>If ANY resource hits <span className="text-red-400">0</span> or <span className="text-red-400">100</span>, your reign ends.</li>
            <li>Survive as many years as possible. Winter is Coming.</li>
          </ul>
        </div>

        <div className="flex justify-center">
          <Button onClick={onClose}>I Understand</Button>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;