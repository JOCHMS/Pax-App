import React from 'react';
import { ViewState } from '../types';
import { Map, BookOpen, Users, Coins, Home, Bot, ShieldCheck } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: ViewState.DASHBOARD, icon: Home, label: 'Home' },
    { view: ViewState.CODEX, icon: BookOpen, label: 'Codex' },
    { view: ViewState.ARMOURY, icon: ShieldCheck, label: 'Armoury' },
    { view: ViewState.GUILDHALL, icon: Users, label: 'Clan' },
    { view: ViewState.BAZAAR, icon: Coins, label: 'Bazaar' },
    { view: ViewState.MAP, icon: Map, label: 'Map' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-stone-900 border-t-4 border-pax-gold z-50 shadow-lg pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = currentView === item.view;
          const Icon = item.icon;
          return (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
                isActive ? 'text-pax-gold' : 'text-stone-500 hover:text-stone-300'
              }`}
            >
              <Icon size={20} className={isActive ? 'stroke-[2.5px]' : 'stroke-2'} />
              <span className="text-[10px] mt-1 font-sans font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
