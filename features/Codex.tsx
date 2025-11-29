import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_ITEMS, MOCK_RECIPES, TIER_MULTIPLIER, QUALITY_MULTIPLIER, SKILL_MULTIPLIER, XP_PER_LEVEL_BASE, XP_SCALING_FACTOR, SKILL_DEFINITIONS } from '../constants';
import { Quality, QUALITY_LABELS, ItemCategory, Skill } from '../types';
import { Search, Calculator, Info, Hammer, TrendingUp, Clock, Package, Microscope, Zap, Award, ShoppingCart, Plus, Trash2, Box, Sword, Shirt, Apple, Sparkles, ChevronDown, ChevronUp, ChevronsUp, X } from 'lucide-react';

const Codex: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'skilling' | 'crafting' | 'analysis'>('skilling');

  return (
    <div className="h-full flex flex-col">
      <div className="flex mb-4 bg-stone-200 rounded-lg p-1 shadow-inner">
        <button
          onClick={() => setActiveTab('skilling')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex justify-center items-center ${
            activeTab === 'skilling' ? 'bg-white shadow text-pax-goldDark' : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          <TrendingUp size={14} className="mr-1"/> Skilling
        </button>
        <button
          onClick={() => setActiveTab('crafting')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex justify-center items-center ${
            activeTab === 'crafting' ? 'bg-white shadow text-pax-forest' : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          <Hammer size={14} className="mr-1"/> Workshop
        </button>
        <button
          onClick={() => setActiveTab('analysis')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex justify-center items-center ${
            activeTab === 'analysis' ? 'bg-white shadow text-pax-crimson' : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          <Microscope size={14} className="mr-1"/> Analysis
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-20 pr-1 scrollbar-hide">
        {activeTab === 'skilling' && <SkillingAssistant />}
        {activeTab === 'crafting' && <WorkshopPlanner />}
        {activeTab === 'analysis' && <AnalysisDeck />}
      </div>
    </div>
  );
};

// --- Sub-Component: Analysis Deck (Container for Tools) ---
const AnalysisDeck: React.FC = () => {
  const [tool, setTool] = useState<'reverse' | 'power'>('reverse');

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-center pb-2 border-b border-stone-200">
         <button 
           onClick={() => setTool('reverse')}
           className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${tool === 'reverse' ? 'bg-stone-800 text-pax-gold' : 'bg-stone-100 text-stone-500'}`}
         >
           Material Usage
         </button>
         <button 
           onClick={() => setTool('power')}
           className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${tool === 'power' ? 'bg-stone-800 text-pax-gold' : 'bg-stone-100 text-stone-500'}`}
         >
           Power Estimator
         </button>
      </div>

      {tool === 'reverse' ? <ReverseLookup /> : <ItemPowerCalculator />}
    </div>
  );
};

// --- Sub-Component: Reverse Lookup ---
const ReverseLookup: React.FC = () => {
  const [selectedIngredient, setSelectedIngredient] = useState<string>(MOCK_ITEMS[0].id);
  const [searchTerm, setSearchTerm] = useState('');

  // Get items that are actually used as ingredients in at least one recipe
  const ingredientOptions = useMemo(() => {
    const usedIds = new Set<string>();
    MOCK_RECIPES.forEach(recipe => {
      recipe.ingredients.forEach(ing => usedIds.add(ing.itemId));
    });
    return MOCK_ITEMS
      .filter(item => usedIds.has(item.id))
      .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a,b) => a.name.localeCompare(b.name));
  }, [searchTerm]);

  const usageRecipes = useMemo(() => {
    return MOCK_RECIPES.filter(recipe => 
      recipe.ingredients.some(ing => ing.itemId === selectedIngredient)
    );
  }, [selectedIngredient]);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
        <label className="block text-sm font-bold text-stone-600 mb-2">Raw Material</label>
        
        <div className="relative mb-2">
           <Search size={14} className="absolute left-3 top-2.5 text-stone-400"/>
           <input 
              type="text" 
              placeholder="Search resource..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-2 border border-stone-300 rounded bg-stone-50 text-xs focus:border-pax-gold focus:outline-none"
           />
        </div>

        <select
          value={selectedIngredient}
          onChange={(e) => setSelectedIngredient(e.target.value)}
          className="w-full p-2 border border-stone-300 rounded bg-stone-50 text-sm"
        >
          {ingredientOptions.map(item => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
        <p className="text-xs text-stone-400 mt-2">
          Select a resource to see what can be crafted from it.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="font-serif font-bold text-stone-800 px-1 flex items-center">
          <Info size={14} className="mr-2"/> Usage Schematics ({usageRecipes.length})
        </h3>
        {usageRecipes.length === 0 ? (
          <div className="text-stone-400 italic text-sm p-4 bg-white rounded border border-stone-200 text-center">
            No known recipes utilize this material.
          </div>
        ) : (
          usageRecipes.map(recipe => {
            const outputItem = MOCK_ITEMS.find(i => i.id === recipe.outputItemId);
            const reqQty = recipe.ingredients.find(ing => ing.itemId === selectedIngredient)?.quantity || 0;
            
            return (
              <div key={recipe.id} className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm flex justify-between items-center">
                <div>
                  <div className="font-bold text-pax-forest">{outputItem?.name || recipe.outputItemId}</div>
                  <div className="text-xs text-stone-500">
                    Station: {recipe.station}
                  </div>
                </div>
                <div className="text-right">
                   <div className="text-xs font-bold text-stone-400 uppercase">Requires</div>
                   <div className="font-mono font-bold text-lg text-stone-800">x{reqQty}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

// --- Sub-Component: Skilling Assistant ---

// XP Curve function - centralized logic
const getXpForLevel = (level: number) => Math.floor(XP_PER_LEVEL_BASE * Math.pow(XP_SCALING_FACTOR, level - 1));

const SkillingAssistant: React.FC = () => {
  const [skills, setSkills] = useState<Record<string, Skill>>(() => {
    const saved = localStorage.getItem('pax_skills_v2');
    const defaultSkills: Record<string, Skill> = {};
    SKILL_DEFINITIONS.forEach(skillDef => {
      defaultSkills[skillDef.name] = { level: 1, xp: 0 };
    });
    if (saved) {
       return { ...defaultSkills, ...JSON.parse(saved) };
    }
    return defaultSkills;
  });

  const [selectedSkill, setSelectedSkill] = useState<string>(SKILL_DEFINITIONS[0].name);
  const [targetRecipeId, setTargetRecipeId] = useState<string>('');
  const [fixedAmount, setFixedAmount] = useState<number>(100);
  
  const [isAddXpModalOpen, setIsAddXpModalOpen] = useState(false);
  const [xpToAdd, setXpToAdd] = useState<number | ''>('');

  useEffect(() => {
    localStorage.setItem('pax_skills_v2', JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
     if(!targetRecipeId || MOCK_RECIPES.find(r => r.id === targetRecipeId)?.skill !== selectedSkill) {
        const first = MOCK_RECIPES.filter(r => r.skill === selectedSkill).sort((a,b) => a.levelRequired - b.levelRequired)[0];
        if(first) setTargetRecipeId(first.id);
        else setTargetRecipeId('');
     }
  }, [selectedSkill, targetRecipeId]);

  const addXpToSkill = (skillName: string, amount: number) => {
    setSkills(prevSkills => {
      const current = { ...prevSkills[skillName] };
      let newXp = current.xp + amount;
      let xpToNext = getXpForLevel(current.level);

      while (newXp >= xpToNext) {
        newXp -= xpToNext;
        current.level++;
        xpToNext = getXpForLevel(current.level);
      }
      
      current.xp = newXp;
      return { ...prevSkills, [skillName]: current };
    });
  };

  const handleAddXp = () => {
    if (xpToAdd !== '' && xpToAdd > 0) {
      addXpToSkill(selectedSkill, xpToAdd);
    }
    setIsAddXpModalOpen(false);
    setXpToAdd('');
  };

  const currentLevel = skills[selectedSkill]?.level || 1;
  const currentXp = skills[selectedSkill]?.xp || 0;
  const xpForNextLevel = getXpForLevel(currentLevel);
  
  const skillRecipes = useMemo(() => MOCK_RECIPES.filter(r => r.skill === selectedSkill).sort((a,b) => a.levelRequired - b.levelRequired), [selectedSkill]);
  const selectedRecipe = MOCK_RECIPES.find(r => r.id === targetRecipeId);

  const getRawMaterials = (itemId: string, qty: number): Record<string, number> => {
    let totals: Record<string, number> = {};
    const recipe = MOCK_RECIPES.find(r => r.outputItemId === itemId);
    if (!recipe) {
      totals[itemId] = (totals[itemId] || 0) + qty;
      return totals;
    }
    recipe.ingredients.forEach(ing => {
      const needed = ing.quantity * qty;
      const subMaterials = getRawMaterials(ing.itemId, needed);
      Object.entries(subMaterials).forEach(([subId, subQty]) => {
        totals[subId] = (totals[subId] || 0) + subQty;
      });
    });
    return totals;
  };

  const materials = useMemo(() => {
    if (!selectedRecipe) return {};
    return getRawMaterials(selectedRecipe.outputItemId, fixedAmount);
  }, [selectedRecipe, fixedAmount]);

  const totalSlots = useMemo(() => {
    let slots = 0;
    Object.entries(materials).forEach(([id, qty]) => {
      const item = MOCK_ITEMS.find(i => i.id === id);
      if (item) slots += Math.ceil(qty / (item.stackSize || 20));
    });
    if(selectedRecipe) {
        const resultItem = MOCK_ITEMS.find(i => i.id === selectedRecipe.outputItemId);
        if(resultItem) slots += Math.ceil(fixedAmount / (resultItem.stackSize || 20));
    }
    return slots;
  }, [materials, selectedRecipe, fixedAmount]);

  return (
    <div className="space-y-6">
      {/* Skill Ledger Section */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
        <h3 className="font-serif font-bold text-stone-800 mb-3">Skill Ledger</h3>
        <div className="grid grid-cols-2 gap-3">
            {SKILL_DEFINITIONS.map(def => {
                const skill = skills[def.name];
                const xpToNext = getXpForLevel(skill.level);
                const progress = (skill.xp / xpToNext) * 100;
                const Icon = def.icon;
                return (
                    <div 
                        key={def.name} 
                        onClick={() => setSelectedSkill(def.name)}
                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${selectedSkill === def.name ? 'border-pax-gold bg-yellow-50/50' : 'border-stone-200 bg-stone-50'}`}
                    >
                        <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center gap-1.5">
                                <Icon size={14} className="text-stone-500" />
                                <span className="text-xs font-bold text-stone-700">{def.name}</span>
                            </div>
                            <span className="font-mono font-bold text-pax-goldDark bg-white px-2 rounded border border-stone-200 text-sm">{skill.level}</span>
                        </div>
                        <div className="w-full bg-stone-200 rounded-full h-1.5">
                            <div className="bg-pax-gold h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                        <div className="text-[10px] text-stone-400 font-mono mt-1 text-center">{skill.xp.toLocaleString()} / {xpToNext.toLocaleString()}</div>
                    </div>
                );
            })}
        </div>
      </div>

      {/* Grind Planner Section */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-serif font-bold text-stone-800 flex items-center">
               <Calculator size={18} className="mr-2 text-pax-goldDark"/> Crafting Goal
            </h3>
            <button 
                onClick={() => setIsAddXpModalOpen(true)}
                className="flex items-center gap-1 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-600 text-[10px] font-bold px-2 py-1 rounded-md"
            >
                <ChevronsUp size={12}/> Log XP
            </button>
        </div>
        
        <div className="space-y-4">
            <select
              value={targetRecipeId}
              onChange={(e) => setTargetRecipeId(e.target.value)}
              className="w-full p-2 border border-stone-300 rounded bg-white text-sm font-medium focus:border-pax-gold outline-none"
            >
              {skillRecipes.length > 0 ? skillRecipes.map(r => {
                  const item = MOCK_ITEMS.find(i => i.id === r.outputItemId);
                  const isLocked = r.levelRequired > currentLevel;
                  return (
                    <option key={r.id} value={r.id} className={isLocked ? 'text-stone-400' : 'text-stone-900'}>
                      [Lvl {r.levelRequired}] {item?.name || r.outputItemId} {isLocked ? `(Locked, Lvl ${currentLevel})` : ''}
                    </option>
                  );
                }) : <option value="">No recipes found for {selectedSkill}</option>}
            </select>
            
             <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Target Quantity: {fixedAmount}</label>
                <input 
                    type="range" 
                    min="1" 
                    max="1000" 
                    step="1"
                    value={fixedAmount}
                    onChange={(e) => setFixedAmount(parseInt(e.target.value))}
                    className="w-full accent-pax-gold"
                />
             </div>

          {selectedRecipe && (
            <div className="mt-4 pt-4 border-t border-stone-200">
              <div className="flex items-center justify-between mb-4 bg-stone-50 p-3 rounded border border-stone-200">
                 <div className="text-center">
                    <div className="text-xs text-stone-500 uppercase font-bold">Total XP</div>
                    <div className="text-2xl font-bold text-pax-goldDark">+{ (fixedAmount * selectedRecipe.xp).toLocaleString() }</div>
                 </div>
                 <div className="text-center">
                    <div className="text-xs text-stone-500 uppercase font-bold">Inventory</div>
                     <div className={`text-2xl font-bold ${totalSlots > 60 ? 'text-red-600' : 'text-stone-800'}`}>{totalSlots}</div>
                 </div>
              </div>
              <h4 className="text-xs font-bold text-stone-400 uppercase mb-2">Raw Materials Required</h4>
              <div className="space-y-1 bg-stone-50 p-2 rounded border border-stone-100 max-h-40 overflow-y-auto">
                {Object.entries(materials).map(([id, qty]) => {
                  const item = MOCK_ITEMS.find(i => i.id === id);
                  return (
                    <div key={id} className="flex justify-between items-center text-sm py-1 border-b border-stone-200 last:border-0">
                      <span className="text-stone-700">{item?.name || id}</span>
                      <span className="font-mono font-bold">{qty}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

       {/* Add XP Modal */}
       {isAddXpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm">
          <div className="bg-[#f4f1ea] w-full max-w-xs rounded-lg shadow-xl border border-stone-300 p-4">
             <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-serif font-bold text-stone-800">Log XP for {selectedSkill}</h3>
                <button onClick={() => setIsAddXpModalOpen(false)} className="text-stone-400 hover:text-stone-600"><X size={20}/></button>
             </div>
             <p className="text-xs text-stone-500 mb-3">Add experience points earned from a crafting session.</p>
             <input
                type="number"
                placeholder="XP Amount"
                autoFocus
                value={xpToAdd}
                onChange={e => setXpToAdd(e.target.value === '' ? '' : parseInt(e.target.value))}
                className="w-full p-2 border border-stone-300 rounded mb-3 font-mono text-center"
             />
             <button 
                onClick={handleAddXp}
                className="w-full py-2 bg-pax-forest text-white text-sm font-bold rounded hover:bg-green-800"
             >
               Confirm
             </button>
          </div>
        </div>
      )}
    </div>
  );
};


// --- Sub-Component: Workshop Planner (Multi-Item Cart) ---
interface CartItem {
  cartId: number;
  itemId: string;
  quantity: number;
}

const WorkshopPlanner: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<string>('iron_sword');
  const [addQuantity, setAddQuantity] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory | 'ALL'>('ALL');
  const [isExpanded, setIsExpanded] = useState(true);

  // Helper to get raw materials recursively
  const getRawMaterials = (itemId: string, qty: number): Record<string, number> => {
    let totals: Record<string, number> = {};
    const recipe = MOCK_RECIPES.find(r => r.outputItemId === itemId);

    if (!recipe) {
      totals[itemId] = (totals[itemId] || 0) + qty;
      return totals;
    }

    recipe.ingredients.forEach(ing => {
      const needed = ing.quantity * qty;
      const subMaterials = getRawMaterials(ing.itemId, needed);
      Object.entries(subMaterials).forEach(([subId, subQty]) => {
        totals[subId] = (totals[subId] || 0) + subQty;
      });
    });

    return totals;
  };

  // Aggregate entire cart
  const aggregatedMaterials = useMemo(() => {
    let totals: Record<string, number> = {};
    cart.forEach(cartItem => {
       const mats = getRawMaterials(cartItem.itemId, cartItem.quantity);
       Object.entries(mats).forEach(([id, qty]) => {
         totals[id] = (totals[id] || 0) + qty;
       });
    });
    return totals;
  }, [cart]);

  const filteredRecipes = useMemo(() => {
    return MOCK_ITEMS.filter(i => 
      MOCK_RECIPES.some(r => r.outputItemId === i.id) &&
      (selectedCategory === 'ALL' || i.category === selectedCategory) &&
      i.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a,b) => a.name.localeCompare(b.name));
  }, [searchTerm, selectedCategory]);

  const addToCart = () => {
    if(!selectedItem) return;
    setCart([...cart, { cartId: Date.now(), itemId: selectedItem, quantity: addQuantity }]);
    setAddQuantity(1);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(c => c.cartId !== id));
  };

  const categories = [
    { id: 'ALL', label: 'All', icon: Box },
    { id: ItemCategory.WEAPON, label: 'Weapons', icon: Sword },
    { id: ItemCategory.ARMOR, label: 'Armor', icon: Shirt },
    { id: ItemCategory.CONSUMABLE, label: 'Food/Potions', icon: Apple },
    { id: ItemCategory.FURNITURE, label: 'Building', icon: Box },
    { id: ItemCategory.MAGIC, label: 'Magic', icon: Sparkles },
    { id: ItemCategory.COMPONENT, label: 'Parts', icon: Box },
  ];

  return (
    <div className="space-y-4">
      {/* Add Item Section */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
        <label className="block text-sm font-bold text-stone-600 mb-2">Add to Project</label>
        
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-2 scrollbar-hide">
          {categories.map(cat => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as ItemCategory | 'ALL')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${
                  selectedCategory === cat.id 
                    ? 'bg-stone-800 text-pax-gold border-stone-800' 
                    : 'bg-stone-50 text-stone-500 border-stone-200 hover:border-stone-400'
                }`}
              >
                <Icon size={12}/> {cat.label}
              </button>
            )
          })}
        </div>
        
        <div className="relative mb-2">
           <Search size={16} className="absolute left-3 top-2.5 text-stone-400"/>
           <input 
              type="text" 
              placeholder="Search items..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-stone-300 rounded bg-stone-50 text-sm focus:border-pax-gold focus:outline-none"
           />
        </div>

        <div className="flex gap-2">
          <select
            value={selectedItem}
            onChange={(e) => setSelectedItem(e.target.value)}
            className="flex-1 p-2 border border-stone-300 rounded bg-stone-50 text-sm"
          >
            {filteredRecipes.length > 0 ? (
               filteredRecipes.map(item => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))
            ) : (
              <option disabled>No items match</option>
            )}
          </select>
          <input
            type="number"
            min="1"
            value={addQuantity}
            onChange={(e) => setAddQuantity(parseInt(e.target.value) || 1)}
            className="w-16 p-2 border border-stone-300 rounded text-center text-sm font-mono"
          />
          <button 
            onClick={addToCart}
            className="bg-pax-forest text-white px-3 rounded shadow hover:bg-green-800 transition-colors"
          >
            <Plus size={18}/>
          </button>
        </div>
      </div>

      {/* Cart Display */}
      <div className="bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden">
        <div 
          className="p-3 bg-stone-100 flex justify-between items-center cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
           <h3 className="font-bold text-stone-700 flex items-center">
             <ShoppingCart size={16} className="mr-2 text-pax-goldDark"/> Project Queue ({cart.length})
           </h3>
           {isExpanded ? <ChevronUp size={16} className="text-stone-400"/> : <ChevronDown size={16} className="text-stone-400"/>}
        </div>
        
        {isExpanded && (
          <div className="p-3 space-y-2">
            {cart.length === 0 && <p className="text-center text-xs text-stone-400 italic py-2">Queue is empty.</p>}
            {cart.map(item => {
               const name = MOCK_ITEMS.find(i => i.id === item.itemId)?.name || item.itemId;
               return (
                 <div key={item.cartId} className="flex justify-between items-center text-sm border-b border-stone-50 pb-1 last:border-0">
                    <span className="font-medium text-stone-800">{name}</span>
                    <div className="flex items-center gap-3">
                       <span className="font-mono bg-stone-100 px-2 rounded">{item.quantity}</span>
                       <button onClick={() => removeFromCart(item.cartId)} className="text-stone-300 hover:text-red-500">
                         <Trash2 size={14}/>
                       </button>
                    </div>
                 </div>
               );
            })}
          </div>
        )}
      </div>

      {/* Aggregated Totals */}
      {cart.length > 0 && (
        <div className="bg-pax-parchmentDark p-4 rounded-lg border border-pax-gold/30 shadow-md">
          <h3 className="font-serif font-bold text-stone-800 mb-3 border-b border-stone-300 pb-2 flex items-center justify-between">
            <span>Total Material Bill</span>
            <span className="text-[10px] text-stone-500 font-sans font-normal uppercase">Raw Materials</span>
          </h3>
          <div className="space-y-1">
            {Object.entries(aggregatedMaterials).map(([id, qty]) => {
              const item = MOCK_ITEMS.find(i => i.id === id);
              return (
                <div key={id} className="flex justify-between items-center text-sm py-1 border-b border-stone-300/30 last:border-0">
                  <span className="text-stone-700 font-medium">{item?.name || id}</span>
                  <span className="font-mono font-bold text-lg">{qty}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Sub-Component: Item Power Calculator ---
const ItemPowerCalculator: React.FC = () => {
  const [tier, setTier] = useState<number>(1);
  const [quality, setQuality] = useState<Quality>(Quality.COMMON);
  const [skill, setSkill] = useState<number>(0);

  const calculatePower = () => {
    return (tier * TIER_MULTIPLIER) + (quality * QUALITY_MULTIPLIER) + (skill * SKILL_MULTIPLIER);
  };

  const power = calculatePower();

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-200">
      <h2 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center">
        <Calculator size={20} className="mr-2 text-pax-goldDark" />
        Power Estimator
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-stone-600 mb-1">Item Tier ({tier})</label>
          <input
            type="range"
            min="1"
            max="6"
            value={tier}
            onChange={(e) => setTier(parseInt(e.target.value))}
            className="w-full accent-pax-gold"
          />
          <div className="flex justify-between text-xs text-stone-400">
            <span>T1</span><span>T6</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-stone-600 mb-1">Quality</label>
          <select
            value={quality}
            onChange={(e) => setQuality(parseInt(e.target.value) as Quality)}
            className="w-full p-2 border border-stone-300 rounded bg-stone-50 font-serif text-sm"
          >
            {Object.entries(QUALITY_LABELS).map(([val, label]) => (
              <option key={val} value={val}>{label} (+{parseInt(val) * 100})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-stone-600 mb-1">Skill Bonus Level (0-5)</label>
          <input
            type="number"
            min="0"
            max="5"
            value={skill}
            onChange={(e) => setSkill(parseInt(e.target.value))}
            className="w-full p-2 border border-stone-300 rounded bg-stone-50 font-mono"
          />
        </div>

        <div className="mt-6 pt-4 border-t border-stone-200 text-center">
          <span className="text-sm text-stone-500 uppercase tracking-widest">Estimated Power</span>
          <div className="text-4xl font-serif font-bold text-pax-goldDark">{power}</div>
        </div>
      </div>
    </div>
  );
};

export default Codex;
