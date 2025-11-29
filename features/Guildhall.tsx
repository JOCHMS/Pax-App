import React, { useState, useEffect } from 'react';
import { Users, Hammer, CheckCircle, Circle, Plus, X, Scroll, Crown, Shield, User, Sword, Pickaxe, Trash2, ChevronUp, Box, Warehouse } from 'lucide-react';
import { WorkOrder } from '../types';

interface ClanMember {
  id: string;
  name: string;
  role: 'Leader' | 'Officer' | 'Member';
  status: 'Online' | 'Offline' | 'Farming' | 'Dungeon' | 'PvP';
  class?: string;
}

interface StashItem {
  id: string;
  name: string;
  quantity: number;
  location: string;
  updatedBy: string;
}

const Guildhall: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'orders' | 'roster' | 'treasury'>('orders');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Contribution Modal State
  const [contribution, setContribution] = useState<{ isOpen: boolean; orderId: string | null; amount: string }>({
    isOpen: false,
    orderId: null,
    amount: ''
  });

  // Stash Modal State
  const [isStashModalOpen, setIsStashModalOpen] = useState(false);
  const [stashForm, setStashForm] = useState({ name: '', quantity: '', location: '', user: 'Me' });
  
  // -- STATE INITIALIZATION WITH PERSISTENCE --
  
  // Orders State
  const [orders, setOrders] = useState<WorkOrder[]>(() => {
    const saved = localStorage.getItem('pax_guild_orders');
    return saved ? JSON.parse(saved) : [
      { id: '1', requester: 'BuilderBob', itemId: 'Iron Ingot', quantity: 500, progress: 120, status: 'In Progress' },
      { id: '2', requester: 'TankMaster', itemId: 'Healing Potion', quantity: 50, progress: 0, status: 'Open' },
    ];
  });

  // Roster State
  const [roster, setRoster] = useState<ClanMember[]>(() => {
    const saved = localStorage.getItem('pax_guild_roster');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'LordHagar', role: 'Leader', status: 'Online', class: 'Paladin' },
      { id: '2', name: 'Merlinus', role: 'Officer', status: 'Farming', class: 'Alchemist' },
      { id: '3', name: 'StabbyMcGee', role: 'Member', status: 'PvP', class: 'Assassin' },
      { id: '4', name: 'BrickWall', role: 'Member', status: 'Offline', class: 'Tank' },
    ];
  });

  // Treasury State
  const [stash, setStash] = useState<StashItem[]>(() => {
    const saved = localStorage.getItem('pax_guild_stash');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Heartwood', quantity: 50, location: 'Keep Main', updatedBy: 'Merlinus' },
      { id: '2', name: 'Steel Ingot', quantity: 120, location: 'Smithy Chest 1', updatedBy: 'LordHagar' },
    ];
  });

  // Form State
  const [formData, setFormData] = useState({
    item: '',
    quantity: '',
    requester: ''
  });

  // -- EFFECTS --

  useEffect(() => {
    localStorage.setItem('pax_guild_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('pax_guild_roster', JSON.stringify(roster));
  }, [roster]);

  useEffect(() => {
    localStorage.setItem('pax_guild_stash', JSON.stringify(stash));
  }, [stash]);

  // -- HANDLERS --

  const handleCreateOrder = () => {
    if (!formData.item || !formData.quantity || !formData.requester) return;

    const newOrder: WorkOrder = {
      id: Date.now().toString(),
      itemId: formData.item,
      quantity: parseInt(formData.quantity),
      requester: formData.requester,
      progress: 0,
      status: 'Open'
    };

    setOrders([newOrder, ...orders]);
    setFormData({ item: '', quantity: '', requester: '' });
    setIsModalOpen(false);
  };

  const handleDeleteOrder = (id: string) => {
    if (window.confirm("Scrap this requisition form?")) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  const openContributionModal = (orderId: string) => {
    setContribution({ isOpen: true, orderId, amount: '' });
  };

  const submitContribution = () => {
    if (!contribution.orderId || !contribution.amount) return;
    
    const amount = parseInt(contribution.amount);
    if (isNaN(amount) || amount <= 0) return;

    setOrders(orders.map(order => {
      if (order.id !== contribution.orderId) return order;

      const newProgress = order.progress + amount;
      const isComplete = newProgress >= order.quantity;
      
      return {
        ...order,
        progress: newProgress,
        status: isComplete ? 'Delivered' : 'In Progress'
      };
    }));

    setContribution({ isOpen: false, orderId: null, amount: '' });
  };

  const toggleMemberStatus = (id: string) => {
    setRoster(roster.map(m => {
      if (m.id !== id) return m;
      // Cycle statuses
      const statuses: ClanMember['status'][] = ['Online', 'Farming', 'Dungeon', 'PvP', 'Offline'];
      const currentIndex = statuses.indexOf(m.status);
      const nextIndex = (currentIndex + 1) % statuses.length;
      return { ...m, status: statuses[nextIndex] };
    }));
  };

  const handleAddStash = () => {
     if (!stashForm.name || !stashForm.quantity) return;
     const newItem: StashItem = {
       id: Date.now().toString(),
       name: stashForm.name,
       quantity: parseInt(stashForm.quantity),
       location: stashForm.location || 'General Storage',
       updatedBy: stashForm.user || 'Anon'
     };
     setStash([newItem, ...stash]);
     setStashForm({ name: '', quantity: '', location: '', user: 'Me' });
     setIsStashModalOpen(false);
  };

  const handleDeleteStash = (id: string) => {
    if(window.confirm("Remove item from records?")) {
      setStash(stash.filter(s => s.id !== id));
    }
  };

  // -- RENDER HELPERS --

  const getRoleIcon = (role: string) => {
    switch(role) {
      case 'Leader': return <Crown size={14} className="text-pax-goldDark fill-pax-gold" />;
      case 'Officer': return <Shield size={14} className="text-stone-600" />;
      default: return <User size={14} className="text-stone-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Online': return 'bg-green-100 text-green-800 border-green-200';
      case 'Farming': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Dungeon': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'PvP': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-stone-100 text-stone-500 border-stone-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Farming': return <Pickaxe size={12} className="mr-1"/>;
      case 'PvP': return <Sword size={12} className="mr-1"/>;
      case 'Dungeon': return <Shield size={12} className="mr-1"/>;
      default: return <Circle size={8} className={`mr-1 ${status === 'Online' ? 'fill-current' : ''}`}/>;
    }
  };

  return (
    <div className="h-full flex flex-col relative">
       <div className="flex mb-4 bg-stone-200 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
            activeTab === 'orders' ? 'bg-white shadow text-pax-forest' : 'text-stone-500'
          }`}
        >
          Orders
        </button>
        <button
          onClick={() => setActiveTab('roster')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
            activeTab === 'roster' ? 'bg-white shadow text-pax-forest' : 'text-stone-500'
          }`}
        >
          Roster
        </button>
        <button
          onClick={() => setActiveTab('treasury')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
            activeTab === 'treasury' ? 'bg-white shadow text-pax-goldDark' : 'text-stone-500'
          }`}
        >
          Treasury
        </button>
      </div>

      {activeTab === 'orders' && (
        <div className="space-y-4 pb-20">
          {/* Header Action */}
          <div className="bg-stone-800 text-pax-parchment p-4 rounded-lg flex items-center justify-between shadow-md">
            <div>
              <h3 className="font-bold font-serif tracking-wide text-pax-gold">Quartermaster</h3>
              <p className="text-xs text-stone-400">Current Logistics Needs</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-pax-gold hover:bg-yellow-600 text-stone-900 px-3 py-2 rounded font-bold text-xs flex items-center transition-colors"
            >
              <Plus size={14} className="mr-1" /> Requisition
            </button>
          </div>

          {/* Orders List */}
          <div className="space-y-3">
            {orders.length === 0 ? (
              <div className="text-center py-10 opacity-50">
                <Scroll size={48} className="mx-auto mb-2 text-stone-400"/>
                <p className="text-stone-500 font-serif italic">No active requisitions.</p>
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="bg-white p-4 rounded-lg shadow-sm border border-stone-200 relative group">
                  <button 
                    onClick={() => handleDeleteOrder(order.id)}
                    className="absolute top-2 right-2 text-stone-300 hover:text-red-500 p-1"
                  >
                    <Trash2 size={14} />
                  </button>

                  <div className="flex justify-between items-start mb-2 pr-6">
                    <h4 className="font-bold text-stone-800 text-lg">{order.itemId}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider ${
                      order.status === 'Open' ? 'bg-red-100 text-red-800 border border-red-200' : 
                      order.status === 'Delivered' ? 'bg-green-100 text-green-800 border border-green-200' :
                      'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  
                  <div className="w-full bg-stone-200 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${order.status === 'Delivered' ? 'bg-green-600' : 'bg-pax-forest'}`}
                      style={{ width: `${Math.min(100, (order.progress / order.quantity) * 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between items-center text-xs text-stone-500">
                    <span className="font-mono">{Math.min(order.progress, order.quantity)} / {order.quantity}</span>
                    <span className="italic">Req: {order.requester}</span>
                  </div>

                  {order.status !== 'Delivered' && (
                    <div className="mt-3 pt-3 border-t border-stone-100 flex gap-2">
                       <button 
                         onClick={() => openContributionModal(order.id)}
                         className="flex-1 bg-stone-50 hover:bg-stone-100 text-stone-700 py-2 rounded text-xs font-bold border border-stone-300 transition-colors flex justify-center items-center"
                       >
                         <ChevronUp size={12} className="mr-1"/> Contribute
                       </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'roster' && (
        <div className="space-y-3 pb-20">
          <div className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase">Active Members</span>
            <span className="text-sm font-mono font-bold text-pax-forest">{roster.filter(m => m.status !== 'Offline').length} / {roster.length}</span>
          </div>

          {roster.map(member => (
            <div 
              key={member.id} 
              onClick={() => toggleMemberStatus(member.id)}
              className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm flex items-center justify-between hover:bg-stone-50 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-serif font-bold border border-stone-300">
                    {member.name.substring(0,2).toUpperCase()}
                 </div>
                 <div>
                    <div className="flex items-center gap-1 font-bold text-stone-800">
                      {member.name} 
                      {getRoleIcon(member.role)}
                    </div>
                    <div className="text-[10px] text-stone-400">{member.class || 'Villager'}</div>
                 </div>
              </div>
              
              <div className={`px-2 py-1 rounded-full border text-[10px] font-bold uppercase flex items-center ${getStatusColor(member.status)}`}>
                {getStatusIcon(member.status)}
                {member.status}
              </div>
            </div>
          ))}
          
          <div className="text-center text-[10px] text-stone-400 mt-4 italic">
            Tap a member to cycle their status.
          </div>
        </div>
      )}

      {activeTab === 'treasury' && (
        <div className="space-y-3 pb-20">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-200 flex justify-between items-center">
             <div>
                <h3 className="font-serif font-bold text-stone-800 flex items-center">
                   <Warehouse size={18} className="mr-2 text-pax-goldDark"/> Storage Log
                </h3>
                <p className="text-xs text-stone-400">Track communal assets.</p>
             </div>
             <button 
              onClick={() => setIsStashModalOpen(true)}
              className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-3 py-2 rounded font-bold text-xs flex items-center transition-colors border border-stone-300"
            >
              <Plus size={14} className="mr-1" /> Log Item
            </button>
          </div>

          {stash.length === 0 ? (
             <div className="text-center py-10 opacity-50">
               <Box size={48} className="mx-auto mb-2 text-stone-400"/>
               <p className="text-stone-500 font-serif italic">The treasury is empty.</p>
             </div>
          ) : (
             <div className="grid grid-cols-1 gap-2">
               {stash.map(item => (
                 <div key={item.id} className="bg-white p-3 rounded-lg border border-stone-200 shadow-sm flex items-center justify-between">
                    <div>
                       <div className="font-bold text-stone-800">{item.name}</div>
                       <div className="text-xs text-stone-500 flex items-center">
                          <Warehouse size={10} className="mr-1"/> {item.location} 
                          <span className="mx-1">•</span> 
                          <span className="italic">{item.updatedBy}</span>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <span className="font-mono font-bold text-lg text-pax-goldDark">x{item.quantity}</span>
                       <button 
                         onClick={() => handleDeleteStash(item.id)}
                         className="text-stone-300 hover:text-red-500"
                       >
                         <Trash2 size={14}/>
                       </button>
                    </div>
                 </div>
               ))}
             </div>
          )}
        </div>
      )}

      {/* New Order Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#f4f1ea] w-full max-w-sm rounded-lg shadow-2xl border-2 border-pax-gold p-6 relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-stone-400 hover:text-stone-600"
            >
              <X size={24} />
            </button>

            <h3 className="text-xl font-serif font-bold text-stone-800 mb-1 flex items-center">
              <Scroll size={20} className="mr-2 text-pax-goldDark"/>
              New Requisition
            </h3>
            <p className="text-xs text-stone-500 mb-4 italic">Draft a request for the clan logistics.</p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Item Needed</label>
                <input
                  type="text"
                  placeholder="e.g. Iron Ore"
                  value={formData.item}
                  onChange={e => setFormData({...formData, item: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Quantity</label>
                <input
                  type="number"
                  placeholder="e.g. 1000"
                  value={formData.quantity}
                  onChange={e => setFormData({...formData, quantity: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white font-mono focus:outline-none focus:border-pax-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Requester Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.requester}
                  onChange={e => setFormData({...formData, requester: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold"
                />
              </div>

              <div className="pt-4 flex gap-2">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2 text-sm font-bold text-stone-500 hover:bg-stone-200 rounded transition-colors"
                >
                  Discard
                </button>
                <button 
                  onClick={handleCreateOrder}
                  className="flex-1 py-2 text-sm font-bold bg-pax-gold text-stone-900 rounded hover:bg-yellow-600 shadow-sm transition-colors"
                >
                  Seal Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contribute Modal */}
      {contribution.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#f4f1ea] w-full max-w-xs rounded-lg shadow-xl border border-stone-300 p-4">
             <h3 className="text-lg font-serif font-bold text-stone-800 mb-2">Contribute</h3>
             <p className="text-xs text-stone-500 mb-3">Adding resources to the pile.</p>
             
             <input
                type="number"
                placeholder="Amount"
                autoFocus
                value={contribution.amount}
                onChange={e => setContribution({...contribution, amount: e.target.value})}
                className="w-full p-2 border border-stone-300 rounded mb-3 font-mono"
             />
             
             <div className="flex gap-2">
               <button 
                  onClick={() => setContribution({ isOpen: false, orderId: null, amount: '' })}
                  className="flex-1 py-2 bg-stone-200 text-stone-600 text-xs font-bold rounded"
               >
                 Cancel
               </button>
               <button 
                  onClick={submitContribution}
                  className="flex-1 py-2 bg-pax-forest text-white text-xs font-bold rounded"
               >
                 Confirm
               </button>
             </div>
          </div>
        </div>
      )}

      {/* Add Stash Item Modal */}
      {isStashModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#f4f1ea] w-full max-w-sm rounded-lg shadow-2xl border-2 border-pax-gold p-6 relative">
             <button 
              onClick={() => setIsStashModalOpen(false)}
              className="absolute top-2 right-2 text-stone-400 hover:text-stone-600"
            >
              <X size={24} />
            </button>
            
            <h3 className="text-lg font-serif font-bold text-stone-800 mb-2 flex items-center">
              <Box size={18} className="mr-2 text-pax-goldDark"/> Log Stash Item
            </h3>
            
            <div className="space-y-3 mt-4">
               <input
                  type="text"
                  placeholder="Item Name (e.g. Flax)"
                  value={stashForm.name}
                  onChange={e => setStashForm({...stashForm, name: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold text-sm"
                />
                <input
                  type="number"
                  placeholder="Quantity"
                  value={stashForm.quantity}
                  onChange={e => setStashForm({...stashForm, quantity: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold text-sm font-mono"
                />
                <input
                  type="text"
                  placeholder="Location (e.g. Chest 1)"
                  value={stashForm.location}
                  onChange={e => setStashForm({...stashForm, location: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold text-sm"
                />
                <input
                  type="text"
                  placeholder="Logged By"
                  value={stashForm.user}
                  onChange={e => setStashForm({...stashForm, user: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold text-sm"
                />
                
                <button 
                  onClick={handleAddStash}
                  className="w-full py-2 mt-2 bg-pax-forest text-white font-bold rounded hover:bg-green-800 transition-colors"
                >
                  Add to Log
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Guildhall;
