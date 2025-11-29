import React, { useState, useMemo } from 'react';
import { CharacterEquipment, EquipmentSlot, Item } from '../types';
import { MOCK_ITEMS } from '../constants';
import { Shield, Sword, User, X, Search, PlusCircle, Trash2 } from 'lucide-react';

const Armoury: React.FC = () => {
  const [characterName, setCharacterName] = useState('My Character');
  const [equipment, setEquipment] = useState<CharacterEquipment>({});
  
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [activeSlot, setActiveSlot] = useState<EquipmentSlot | null>(null);

  const openSelector = (slot: EquipmentSlot) => {
    setActiveSlot(slot);
    setIsSelectorOpen(true);
  };

  const equipItem = (item: Item) => {
    if (activeSlot) {
      setEquipment(prev => ({
        ...prev,
        [activeSlot]: item
      }));
    }
    setIsSelectorOpen(false);
    setActiveSlot(null);
  };

  const unequipItem = (slot: EquipmentSlot) => {
    setEquipment(prev => {
      const newEquipment = { ...prev };
      delete newEquipment[slot];
      return newEquipment;
    });
  };

  const aggregatedStats = useMemo(() => {
    const stats: Record<string, number> = {};
    Object.values(equipment).forEach(item => {
      if (item?.stats) {
        Object.entries(item.stats).forEach(([statName, statValue]) => {
          stats[statName] = (stats[statName] || 0) + statValue;
        });
      }
    });
    return stats;
  }, [equipment]);

  const slots: EquipmentSlot[] = [
    EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS,
    EquipmentSlot.HANDS, EquipmentSlot.FEET, EquipmentSlot.MAIN_HAND,
    EquipmentSlot.OFF_HAND, EquipmentSlot.ACCESSORY1, EquipmentSlot.ACCESSORY2
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Character Sheet */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
        <div className="flex justify-between items-center mb-4">
          <input 
            type="text"
            value={characterName}
            onChange={(e) => setCharacterName(e.target.value)}
            className="text-xl font-serif font-bold text-stone-800 bg-transparent focus:outline-none focus:bg-stone-100 rounded px-2"
          />
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-3 gap-3">
          {slots.map(slot => {
            const item = equipment[slot];
            return (
              <div 
                key={slot} 
                onClick={() => openSelector(slot)}
                className="aspect-square bg-stone-100 rounded border-2 border-dashed border-stone-300 flex flex-col items-center justify-center text-stone-400 hover:border-pax-gold hover:text-pax-gold cursor-pointer transition-colors relative group"
              >
                {item ? (
                  <>
                    <div className="text-center p-1">
                      <span className="text-[10px] font-bold text-stone-700 leading-tight block">{item.name}</span>
                      <span className="text-[9px] text-stone-500">T{item.tier}</span>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); unequipItem(slot); }}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={12}/>
                    </button>
                  </>
                ) : (
                  <>
                    <PlusCircle size={16} />
                    <span className="text-[10px] mt-1 font-bold">{slot}</span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Aggregated Stats */}
      <div className="bg-stone-800 text-pax-parchment p-4 rounded-lg shadow-md">
        <h3 className="font-serif font-bold text-pax-gold mb-3 flex items-center">
          <User size={16} className="mr-2"/> Total Stats
        </h3>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {Object.entries(aggregatedStats).length > 0 ? (
            Object.entries(aggregatedStats).map(([stat, value]) => (
              <div key={stat} className="flex justify-between border-b border-stone-700 py-1">
                <span className="text-stone-400">{stat}</span>
                <span className="font-bold font-mono">{value}</span>
              </div>
            ))
          ) : (
            <p className="text-stone-500 italic text-xs col-span-2">No stats from equipped gear.</p>
          )}
        </div>
      </div>

      {/* Equipment Selector Modal */}
      {isSelectorOpen && activeSlot && (
        <EquipmentSelector 
          slot={activeSlot} 
          onEquip={equipItem} 
          onClose={() => setIsSelectorOpen(false)}
        />
      )}
    </div>
  );
};

// --- Sub-Component: EquipmentSelector ---
interface EquipmentSelectorProps {
  slot: EquipmentSlot;
  onEquip: (item: Item) => void;
  onClose: () => void;
}

const EquipmentSelector: React.FC<EquipmentSelectorProps> = ({ slot, onEquip, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const availableItems = useMemo(() => {
    return MOCK_ITEMS
      .filter(item => item.equipmentSlot === slot)
      .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));
  }, [slot, searchTerm]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#f4f1ea] w-full max-w-sm rounded-lg shadow-2xl border-2 border-pax-gold p-4 flex flex-col h-[80vh]">
        <div className="flex justify-between items-center mb-4 flex-shrink-0">
          <h3 className="text-xl font-serif font-bold text-stone-800">Equip: {slot}</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600"><X size={24} /></button>
        </div>
        
        <div className="relative mb-4 flex-shrink-0">
          <Search size={16} className="absolute left-3 top-3 text-stone-400"/>
          <input
            type="text"
            placeholder="Search gear..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold text-sm"
          />
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-hide">
          {availableItems.length > 0 ? (
            availableItems.map(item => (
              <div 
                key={item.id}
                onClick={() => onEquip(item)}
                className="bg-white p-3 rounded-lg border border-stone-200 hover:border-pax-gold cursor-pointer transition-colors shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-stone-800">{item.name}</span>
                  <span className="text-xs bg-stone-100 text-stone-600 font-bold px-2 py-1 rounded">T{item.tier}</span>
                </div>
                <div className="text-xs text-stone-500 mt-1">
                  {item.stats ? Object.entries(item.stats).map(([s,v]) => `${s}: ${v}`).join(', ') : 'No stats'}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-sm text-stone-400 italic py-8">No items found for this slot.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Armoury;
