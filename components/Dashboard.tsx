import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, Users, ChevronRight, Timer, Trash2, RotateCcw, Settings, Download, Database, Check, Bot, ShieldCheck } from 'lucide-react';
import { ViewState } from '../types';

interface DashboardProps {
  setView: (view: ViewState) => void;
}

interface RespawnTimer {
  id: number;
  label: string;
  durationMinutes: number;
  endTime: number;
}

const PRESET_TIMERS = [
  { label: 'Iron Node', minutes: 15 },
  { label: 'Herb Patch', minutes: 10 },
  { label: 'Rare Spawn', minutes: 60 },
  { label: 'Dungeon Boss', minutes: 30 },
];

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  const [timers, setTimers] = useState<RespawnTimer[]>(() => {
    const saved = localStorage.getItem('pax_respawn_timers');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentTime, setCurrentTime] = useState(Date.now());
  const [showSettings, setShowSettings] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('pax_respawn_timers', JSON.stringify(timers));
  }, [timers]);

  // Tick for UI updates
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const addTimer = (label: string, minutes: number) => {
    const newTimer: RespawnTimer = {
      id: Date.now(),
      label,
      durationMinutes: minutes,
      endTime: Date.now() + (minutes * 60 * 1000)
    };
    setTimers([...timers, newTimer]);
  };

  const removeTimer = (id: number) => {
    setTimers(timers.filter(t => t.id !== id));
  };

  const formatTimeLeft = (endTime: number) => {
    const diff = endTime - currentTime;
    if (diff <= 0) return 'RESPAWNED';
    const m = Math.floor(diff / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // -- Data Management --
  const handleExport = () => {
    const data = {
       orders: localStorage.getItem('pax_guild_orders'),
       roster: localStorage.getItem('pax_guild_roster'),
       stash: localStorage.getItem('pax_guild_stash'),
       pins: localStorage.getItem('pax_map_pins'),
       listings: localStorage.getItem('pax_bazaar_listings'),
       skills: localStorage.getItem('pax_skills'),
       timers: localStorage.getItem('pax_respawn_timers'),
    };
    const blob = btoa(JSON.stringify(data));
    navigator.clipboard.writeText(blob).then(() => {
       setCopySuccess(true);
       setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handleReset = () => {
     if(window.confirm("WARNING: This will wipe all local data. Are you sure?")) {
        localStorage.clear();
        window.location.reload();
     }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="text-center py-4 relative">
        <h1 className="text-3xl font-serif text-pax-iron font-bold tracking-wide">PAX DEI</h1>
        <p className="text-pax-goldDark font-serif italic">Companion App</p>
        
        {/* System Toggle */}
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="absolute top-4 right-2 text-stone-400 hover:text-stone-600 p-2"
        >
           <Settings size={20} />
        </button>
      </div>

      {/* System Tools Panel */}
      {showSettings && (
         <div className="bg-stone-800 text-stone-300 p-4 rounded-lg shadow-inner animate-in slide-in-from-top-2">
            <h3 className="text-sm font-bold text-pax-gold mb-3 uppercase tracking-wider flex items-center">
               <Database size={14} className="mr-2"/> System Core
            </h3>
            <div className="grid grid-cols-2 gap-3">
               <button 
                  onClick={handleExport}
                  className="bg-stone-700 hover:bg-stone-600 py-2 rounded border border-stone-600 flex flex-col items-center justify-center transition-colors"
               >
                  {copySuccess ? <Check size={18} className="text-green-500 mb-1"/> : <Download size={18} className="mb-1"/>}
                  <span className="text-[10px] font-bold">Copy Save Data</span>
               </button>
               <button 
                  onClick={handleReset}
                  className="bg-red-900/30 hover:bg-red-900/50 text-red-400 py-2 rounded border border-red-900/50 flex flex-col items-center justify-center transition-colors"
               >
                  <Trash2 size={18} className="mb-1"/>
                  <span className="text-[10px] font-bold">Factory Reset</span>
               </button>
            </div>
            <p className="text-[10px] text-stone-500 mt-2 text-center">
               Data is stored locally in your browser cache.
            </p>
         </div>
      )}
      
      {/* Quick Action: Artisan AI */}
      <div 
        onClick={() => setView(ViewState.ARTISAN_AI)}
        className="bg-gradient-to-br from-pax-gold to-pax-goldDark text-stone-900 p-4 rounded-lg flex items-center justify-between cursor-pointer hover:opacity-90 transition-opacity shadow-lg"
      >
        <div>
          <h3 className="font-bold flex items-center"><Bot size={16} className="mr-2"/> Ask the Artisan</h3>
          <p className="text-xs text-stone-800/80">Get answers from our expert AI</p>
        </div>
        <ChevronRight size={20} />
      </div>

       {/* Quick Action: Armoury */}
       <div 
        onClick={() => setView(ViewState.ARMOURY)}
        className="bg-white border border-stone-300 p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-stone-50 shadow-sm"
      >
        <div>
          <h3 className="font-bold flex items-center text-stone-700"><ShieldCheck size={16} className="mr-2"/> Character Armoury</h3>
          <p className="text-xs text-stone-500">Manage your gear and builds</p>
        </div>
         <ChevronRight size={20} className="text-stone-300"/>
      </div>
      
      {/* Resource Trackers Widget */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
        <h3 className="font-serif font-bold text-stone-800 mb-3 flex items-center">
           <Timer size={18} className="mr-2 text-pax-forest"/> Field Timers
        </h3>
        
        <div className="space-y-2 mb-4">
          {timers.length === 0 && (
            <p className="text-xs text-stone-400 italic text-center py-2">No active trackers.</p>
          )}
          {timers.map(timer => {
            const isDone = timer.endTime <= currentTime;
            return (
              <div key={timer.id} className={`flex justify-between items-center p-2 rounded border ${isDone ? 'bg-green-100 border-green-300' : 'bg-stone-50 border-stone-200'}`}>
                <div className="flex items-center gap-2">
                   <span className="text-sm font-bold text-stone-700">{timer.label}</span>
                   {isDone && <span className="text-[10px] bg-green-600 text-white px-1 rounded uppercase font-bold">Ready</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`font-mono font-bold ${isDone ? 'text-green-700' : 'text-stone-600'}`}>
                    {formatTimeLeft(timer.endTime)}
                  </span>
                  <button onClick={() => removeTimer(timer.id)} className="text-stone-400 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {PRESET_TIMERS.map(preset => (
            <button
              key={preset.label}
              onClick={() => addTimer(preset.label, preset.minutes)}
              className="text-xs font-bold text-stone-600 bg-stone-100 hover:bg-pax-gold hover:text-stone-900 py-2 rounded border border-stone-200 transition-colors flex items-center justify-center gap-1"
            >
              <RotateCcw size={10} /> {preset.label} ({preset.minutes}m)
            </button>
          ))}
        </div>
      </div>

      {/* Quick Action: Clan Orders */}
      <div 
        onClick={() => setView(ViewState.GUILDHALL)}
        className="bg-stone-800 text-pax-parchment p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-stone-700 transition-colors shadow-md"
      >
        <div>
          <h3 className="font-bold flex items-center"><Users size={16} className="mr-2 text-pax-gold"/> Clan Orders</h3>
          <p className="text-xs text-stone-400">Manage treasury & requests</p>
        </div>
        <button className="bg-pax-gold text-stone-900 px-4 py-2 rounded font-bold text-sm hover:bg-yellow-500 flex items-center">
          View <ChevronRight size={14} className="ml-1"/>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
