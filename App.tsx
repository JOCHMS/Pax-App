import React from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Codex from './features/Codex';
import Armoury from './features/Armoury';
import Bazaar from './features/Bazaar';
import Guildhall from './features/Guildhall';
import Cartographer from './features/Cartographer';
import ArtisanAI from './features/ArtisanAI';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = React.useState<ViewState>(ViewState.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard setView={setCurrentView} />;
      case ViewState.CODEX:
        return <Codex />;
      case ViewState.BAZAAR:
        return <Bazaar />;
      case ViewState.GUILDHALL:
        return <Guildhall />;
      case ViewState.MAP:
        return <Cartographer />;
      case ViewState.ARTISAN_AI:
        return <ArtisanAI />;
      case ViewState.ARMOURY:
        return <Armoury />;
      default:
        return <Dashboard setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-pax-parchment text-stone-900 font-sans pb-20">
      {/* Top Bar for Context */}
      <header className="bg-stone-900 h-12 flex items-center justify-center sticky top-0 z-40 shadow-md">
        <span className="text-pax-gold font-serif font-bold tracking-widest text-sm">
          {currentView.replace('_', ' ')}
        </span>
      </header>

      {/* Main Content Area */}
      <main className="container mx-auto max-w-md px-4 py-4 h-full">
        {renderView()}
      </main>

      {/* Navigation */}
      <Navigation currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;
