import React, { useState, useEffect } from 'react';
import { MapPin, Layers, Plus, X, Skull, Pickaxe, Tent, HelpCircle, Trash2, Filter } from 'lucide-react';

interface Pin {
  id: number;
  x: number;
  y: number;
  type: 'resource' | 'danger' | 'poi';
  label: string;
}

const Cartographer: React.FC = () => {
  const [layer, setLayer] = useState<'public' | 'clan'>('public');
  const [filterType, setFilterType] = useState<'all' | 'resource' | 'danger' | 'poi'>('all');
  
  // -- STATE with PERSISTENCE --
  const [pins, setPins] = useState<Pin[]>(() => {
    const saved = localStorage.getItem('pax_map_pins');
    return saved ? JSON.parse(saved) : [
      { id: 1, x: 20, y: 30, type: 'danger', label: 'Crypts' },
      { id: 2, x: 60, y: 50, type: 'resource', label: 'Iron Node' },
    ];
  });

  // Persist pins
  useEffect(() => {
    localStorage.setItem('pax_map_pins', JSON.stringify(pins));
  }, [pins]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempCoords, setTempCoords] = useState<{x: number, y: number} | null>(null);
  const [newPinData, setNewPinData] = useState<{ label: string; type: Pin['type'] }>({ label: '', type: 'resource' });
  
  // Pin Detail View State
  const [selectedPin, setSelectedPin] = useState<Pin | null>(null);

  // Filter Pins Logic
  const visiblePins = pins.filter(p => filterType === 'all' || p.type === filterType);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (selectedPin) {
      setSelectedPin(null);
      return;
    }

    // Calculate percentage position
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setTempCoords({ x, y });
    setNewPinData({ label: '', type: 'resource' });
    setIsModalOpen(true);
  };

  const handlePinClick = (e: React.MouseEvent, pin: Pin) => {
    e.stopPropagation();
    setSelectedPin(pin);
  };

  const handleDeletePin = (id: number) => {
    setPins(pins.filter(p => p.id !== id));
    setSelectedPin(null);
  };

  const confirmPin = () => {
    if (tempCoords && newPinData.label) {
      const newPin: Pin = {
        id: Date.now(),
        x: tempCoords.x,
        y: tempCoords.y,
        type: newPinData.type,
        label: newPinData.label
      };
      setPins([...pins, newPin]);
      setIsModalOpen(false);
      setTempCoords(null);
    }
  };

  const getPinIcon = (type: string) => {
    switch (type) {
      case 'danger': return <Skull size={18} />;
      case 'resource': return <Pickaxe size={18} />;
      case 'poi': return <Tent size={18} />;
      default: return <HelpCircle size={18} />;
    }
  };

  const getPinColor = (type: string) => {
    switch (type) {
      case 'danger': return 'text-red-700 bg-red-100 border-red-800';
      case 'resource': return 'text-blue-700 bg-blue-100 border-blue-800';
      case 'poi': return 'text-pax-goldDark bg-yellow-100 border-yellow-700';
      default: return 'text-stone-700 bg-stone-100';
    }
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <div className="bg-white/90 backdrop-blur p-1 rounded-lg shadow border border-stone-300">
          <button 
            onClick={() => setLayer(l => l === 'public' ? 'clan' : 'public')}
            className="p-2 text-stone-700 hover:text-pax-gold active:scale-95 transition-transform"
            title="Toggle Layer"
          >
            <Layers size={20} />
          </button>
        </div>
      </div>

      <div className="absolute top-4 left-4 z-10 flex gap-2">
         {/* Region Label */}
         <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-lg shadow border border-stone-300 text-xs font-bold text-stone-700 pointer-events-none flex items-center">
            Merrie
         </div>

         {/* Filter Toggle */}
         <div className="bg-white/90 backdrop-blur rounded-lg shadow border border-stone-300 flex overflow-hidden">
            <button 
              onClick={() => setFilterType('all')}
              className={`p-1 px-2 text-[10px] font-bold ${filterType === 'all' ? 'bg-pax-gold text-stone-900' : 'text-stone-500'}`}
            >
               All
            </button>
            <button 
              onClick={() => setFilterType('resource')}
              className={`p-1 px-2 text-[10px] font-bold ${filterType === 'resource' ? 'bg-blue-200 text-blue-900' : 'text-stone-500'}`}
            >
               Res
            </button>
            <button 
              onClick={() => setFilterType('danger')}
              className={`p-1 px-2 text-[10px] font-bold ${filterType === 'danger' ? 'bg-red-200 text-red-900' : 'text-stone-500'}`}
            >
               Dang
            </button>
         </div>
      </div>

      {/* Map Surface */}
      <div 
        className="flex-1 bg-[#dcd6c5] relative overflow-hidden rounded-lg border-2 border-stone-400 shadow-inner cursor-crosshair touch-none"
        onClick={handleMapClick}
      >
        {/* SVG Grid */}
        <svg width="100%" height="100%" className="opacity-20 pointer-events-none absolute inset-0">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2d3436" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Visual Noise */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] pointer-events-none"></div>

        {/* Existing Pins */}
        {visiblePins.map(pin => (
          <div 
            key={pin.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-20 cursor-pointer transition-transform ${selectedPin?.id === pin.id ? 'scale-125 z-40' : 'hover:scale-110'}`}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            onClick={(e) => handlePinClick(e, pin)}
          >
            <div className={`p-1 rounded-full border shadow-sm ${getPinColor(pin.type)} ${selectedPin?.id === pin.id ? 'ring-2 ring-pax-gold ring-offset-1' : ''}`}>
              {getPinIcon(pin.type)}
            </div>
          </div>
        ))}

        {/* Temp Pin Preview */}
        {isModalOpen && tempCoords && (
           <div 
           className="absolute transform -translate-x-1/2 -translate-y-1/2 opacity-50 z-30 animate-pulse"
           style={{ left: `${tempCoords.x}%`, top: `${tempCoords.y}%` }}
         >
           <MapPin size={24} className="text-pax-crimson" />
         </div>
        )}
      </div>

      {/* Pin Detail Overlay (Bottom Sheet Style) */}
      {selectedPin && (
        <div className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-lg shadow-xl border border-pax-gold animate-in slide-in-from-bottom-5 duration-200 z-50">
           <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                 <div className={`p-2 rounded-full border ${getPinColor(selectedPin.type)}`}>
                    {getPinIcon(selectedPin.type)}
                 </div>
                 <div>
                    <h4 className="font-bold text-stone-800 text-lg">{selectedPin.label}</h4>
                    <span className="text-xs text-stone-500 uppercase font-bold tracking-wider">{selectedPin.type}</span>
                 </div>
              </div>
              <button 
                onClick={() => setSelectedPin(null)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X size={20} />
              </button>
           </div>
           
           <div className="mt-4 flex gap-2">
             <button 
               onClick={() => handleDeletePin(selectedPin.id)}
               className="flex-1 bg-stone-100 hover:bg-red-100 text-stone-600 hover:text-red-700 py-2 rounded text-xs font-bold border border-stone-200 hover:border-red-200 transition-colors flex items-center justify-center"
             >
                <Trash2 size={14} className="mr-1"/> Remove Intel
             </button>
           </div>
        </div>
      )}
      
      {!selectedPin && (
        <div className="p-4 bg-stone-100 text-xs text-stone-500 italic text-center">
          * Tap map to report discovery. Tap existing pin for details.
        </div>
      )}

      {/* Add Pin Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#f4f1ea] w-full max-w-sm rounded-lg shadow-2xl border-2 border-pax-gold p-6 relative">
            <button 
              onClick={() => { setIsModalOpen(false); setTempCoords(null); }}
              className="absolute top-2 right-2 text-stone-400 hover:text-stone-600"
            >
              <X size={24} />
            </button>

            <h3 className="text-xl font-serif font-bold text-stone-800 mb-1 flex items-center">
              <MapPin size={20} className="mr-2 text-pax-goldDark"/>
              Scout Report
            </h3>
            <p className="text-xs text-stone-500 mb-4 italic">Mark a location for the clan.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase mb-2">Discovery Type</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setNewPinData({...newPinData, type: 'resource'})}
                    className={`flex-1 py-2 rounded border flex flex-col items-center gap-1 transition-colors ${newPinData.type === 'resource' ? 'bg-blue-100 border-blue-500 text-blue-900' : 'bg-white border-stone-300 text-stone-500'}`}
                  >
                    <Pickaxe size={16}/> <span className="text-[10px] font-bold">Resource</span>
                  </button>
                  <button 
                     onClick={() => setNewPinData({...newPinData, type: 'danger'})}
                     className={`flex-1 py-2 rounded border flex flex-col items-center gap-1 transition-colors ${newPinData.type === 'danger' ? 'bg-red-100 border-red-500 text-red-900' : 'bg-white border-stone-300 text-stone-500'}`}
                  >
                    <Skull size={16}/> <span className="text-[10px] font-bold">Danger</span>
                  </button>
                  <button 
                     onClick={() => setNewPinData({...newPinData, type: 'poi'})}
                     className={`flex-1 py-2 rounded border flex flex-col items-center gap-1 transition-colors ${newPinData.type === 'poi' ? 'bg-yellow-100 border-yellow-500 text-yellow-900' : 'bg-white border-stone-300 text-stone-500'}`}
                  >
                    <Tent size={16}/> <span className="text-[10px] font-bold">POI</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Label / Note</label>
                <input
                  type="text"
                  placeholder="e.g. Pure Iron, Bear Spawn..."
                  value={newPinData.label}
                  onChange={e => setNewPinData({...newPinData, label: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold"
                  autoFocus
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button 
                  onClick={() => { setIsModalOpen(false); setTempCoords(null); }}
                  className="flex-1 py-2 text-sm font-bold text-stone-500 hover:bg-stone-200 rounded transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmPin}
                  disabled={!newPinData.label}
                  className="flex-1 py-2 text-sm font-bold bg-pax-gold text-stone-900 rounded hover:bg-yellow-600 shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Mark Map
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cartographer;
