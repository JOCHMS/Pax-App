import React, { useState, useEffect } from 'react';
import { Coins, PlusCircle, MapPin, X, Tag, ShoppingBag, Trash2 } from 'lucide-react';
import { MarketListing } from '../types';
import { MARKET_FEE_PERCENT, MIN_MARKET_FEE } from '../constants';

const Bazaar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'listings' | 'calculator'>('listings');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dynamic Listings State with Persistence
  const [listings, setListings] = useState<MarketListing[]>(() => {
    const saved = localStorage.getItem('pax_bazaar_listings');
    return saved ? JSON.parse(saved) : [
      { id: '1', itemId: 'iron_ore', sellerName: 'Clan Ironfist', pricePerUnit: 15, quantity: 200, location: 'Merrie', timestamp: Date.now() },
      { id: '2', itemId: 'coal', sellerName: 'LoneWolf', pricePerUnit: 5, quantity: 500, location: 'Ancien', timestamp: Date.now() },
    ];
  });

  // Persist listings when they change
  useEffect(() => {
    localStorage.setItem('pax_bazaar_listings', JSON.stringify(listings));
  }, [listings]);

  // Fee Calculator Logic (Independent Tab)
  const [calcPrice, setCalcPrice] = useState<number | ''>(100);
  const calcFee = Math.max(MIN_MARKET_FEE, (calcPrice === '' ? 0 : calcPrice) * MARKET_FEE_PERCENT);
  const calcProfit = (calcPrice === '' ? 0 : calcPrice) - calcFee;

  // New Listing Form State
  const [formData, setFormData] = useState({
    item: '',
    price: '',
    quantity: '',
    location: '',
    seller: ''
  });

  // Derived Fee for Modal
  const formPrice = parseFloat(formData.price) || 0;
  const formFee = Math.max(MIN_MARKET_FEE, formPrice * MARKET_FEE_PERCENT);
  const formTotalFee = formFee * (parseInt(formData.quantity) || 1); 
  const totalListingPrice = formPrice * (parseInt(formData.quantity) || 0);
  const realFee = Math.max(MIN_MARKET_FEE, totalListingPrice * MARKET_FEE_PERCENT);
  const netProfit = totalListingPrice - realFee;

  const handlePostListing = () => {
    if (!formData.item || !formData.price || !formData.quantity) return;

    const newListing: MarketListing = {
      id: Date.now().toString(),
      itemId: formData.item,
      sellerName: formData.seller || 'Unknown',
      pricePerUnit: parseFloat(formData.price),
      quantity: parseInt(formData.quantity),
      location: formData.location || 'Unknown',
      timestamp: Date.now()
    };

    setListings([newListing, ...listings]);
    setFormData({ item: '', price: '', quantity: '', location: '', seller: '' });
    setIsModalOpen(false);
  };

  const handleDeleteListing = (id: string) => {
    if(window.confirm("Remove this listing from the board?")) {
      setListings(listings.filter(l => l.id !== id));
    }
  };

  return (
    <div className="h-full flex flex-col relative">
      <div className="flex mb-4 bg-stone-200 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('listings')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
            activeTab === 'listings' ? 'bg-white shadow text-pax-forest' : 'text-stone-500'
          }`}
        >
          Listings
        </button>
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
            activeTab === 'calculator' ? 'bg-white shadow text-pax-goldDark' : 'text-stone-500'
          }`}
        >
          Fee Calc
        </button>
      </div>

      {activeTab === 'calculator' ? (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-200">
          <h2 className="text-xl font-serif font-bold text-stone-800 mb-4 flex items-center">
            <Coins size={20} className="mr-2 text-pax-gold" />
            Quick Estimator
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-stone-600 mb-1">Total Sale Value (Gold)</label>
              <input
                type="number"
                value={calcPrice}
                onChange={(e) => setCalcPrice(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="0"
                className="w-full p-3 border border-stone-300 rounded text-lg font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-100">
              <div className="bg-red-50 p-3 rounded border border-red-100">
                <div className="text-xs text-red-500 uppercase font-bold">Listing Fee (5%)</div>
                <div className="text-xl font-bold text-red-700">-{calcFee.toFixed(2)}g</div>
                {calcFee === MIN_MARKET_FEE && <span className="text-[10px] text-red-400">Min Fee Applied</span>}
              </div>
              <div className="bg-green-50 p-3 rounded border border-green-100">
                <div className="text-xs text-green-600 uppercase font-bold">Net Profit</div>
                <div className="text-xl font-bold text-green-700">+{calcProfit.toFixed(2)}g</div>
              </div>
            </div>
            
            <p className="text-xs text-stone-400 mt-2 text-center">
              Fees are deducted upon listing creation.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 pb-20">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-serif font-bold text-stone-700">Market Board</h3>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-pax-forest hover:text-pax-gold flex items-center text-sm font-bold transition-colors"
            >
              <PlusCircle size={16} className="mr-1"/> Post Item
            </button>
          </div>
          
          <div className="space-y-3">
            {listings.length === 0 ? (
                <div className="text-center py-10 opacity-50">
                  <ShoppingBag size={48} className="mx-auto mb-2 text-stone-400"/>
                  <p className="text-stone-500 font-serif italic">The market is empty.</p>
                </div>
            ) : (
              listings.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-pax-forest flex justify-between items-center relative group">
                  <button 
                    onClick={() => handleDeleteListing(item.id)}
                    className="absolute top-2 right-2 text-stone-300 hover:text-red-500 p-1"
                    title="Remove Listing"
                  >
                    <Trash2 size={14} />
                  </button>
                  <div>
                    <div className="font-bold text-stone-800 text-lg capitalize">{item.itemId.replace('_', ' ')}</div>
                    <div className="text-xs text-stone-500 flex items-center mt-1">
                       <MapPin size={10} className="mr-1"/> {item.location} • {item.sellerName}
                    </div>
                  </div>
                  <div className="text-right pr-6">
                    <div className="font-bold text-pax-goldDark text-xl">{item.pricePerUnit}g</div>
                    <div className="text-xs text-stone-400">x{item.quantity}</div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="text-center text-xs text-stone-400 mt-4">
            Note: No global AH. Buyers must travel to you.
          </div>
        </div>
      )}

      {/* Post Listing Modal */}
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
              <Tag size={20} className="mr-2 text-pax-goldDark"/>
              New Listing
            </h3>
            <p className="text-xs text-stone-500 mb-4 italic">Post your wares for sale.</p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Item Name</label>
                <input
                  type="text"
                  placeholder="e.g. Steel Ingot"
                  value={formData.item}
                  onChange={e => setFormData({...formData, item: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Price (ea)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="w-full p-2 border border-stone-300 rounded bg-white font-mono focus:outline-none focus:border-pax-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Quantity</label>
                  <input
                    type="number"
                    placeholder="1"
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: e.target.value})}
                    className="w-full p-2 border border-stone-300 rounded bg-white font-mono focus:outline-none focus:border-pax-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Location</label>
                <input
                  type="text"
                  placeholder="e.g. Merrie Market"
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-pax-gold"
                />
              </div>

              {/* Live Fee Preview */}
              <div className="bg-stone-200/50 p-3 rounded border border-stone-300 mt-2">
                 <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-500">Gross Value:</span>
                    <span className="font-mono">{totalListingPrice.toFixed(0)}g</span>
                 </div>
                 <div className="flex justify-between text-xs mb-1 text-red-600">
                    <span>Listing Fee (5%):</span>
                    <span className="font-mono">-{realFee.toFixed(2)}g</span>
                 </div>
                 <div className="border-t border-stone-300 my-1"></div>
                 <div className="flex justify-between text-sm font-bold text-pax-forest">
                    <span>Est. Net Profit:</span>
                    <span>{netProfit.toFixed(2)}g</span>
                 </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2 text-sm font-bold text-stone-500 hover:bg-stone-200 rounded transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handlePostListing}
                  className="flex-1 py-2 text-sm font-bold bg-pax-gold text-stone-900 rounded hover:bg-yellow-600 shadow-sm transition-colors"
                >
                  Pay Fee & Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bazaar;
