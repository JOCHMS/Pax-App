import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Bot, User, Send, Loader, BookCheck } from 'lucide-react';

const systemPrompt = `
You are the logic engine for the "Pax Dei Companion" React application. 
Your goal is to process user requests and return ONLY raw, valid JSON data matching the TypeScript interfaces defined below. 
Do not include markdown formatting (like \`\`\`json), conversational filler, or explanations.

*** KNOWLEDGE BASE (GAME RULES) ***
1. [cite:80] Item Power Formula: (Tier * 100) + (Quality_Bonus * 100) + (Skill_Level * 100).
2. [cite:82] Quality Bonuses: Poor=0, Common=1, Uncommon=2, Rare=3.
3. [cite:144] Market Fees: 5% listing fee (minimum 1 Gold).
4. [cite:132] Crafting: Returns 100% of materials on failure.
5. [cite:61] Threat: "Roar" = 50 aggro; "Commanding Strike" = +334% threat.

*** OUTPUT SCHEMA (TYPESCRIPT) ***
You must output data adhering to these interfaces:

// Interface A: For "Calculate Item Power" requests
interface ItemPowerResult {
  type: "item_power";
  itemName: string;
  totalPower: number;
  citations: number[]; // e.g. [80, 82]
  breakdown: {
    baseFromTier: number;
    qualityBonus: number;
    skillBonus: number;
  };
}

// Interface B: For "Market/Profit" requests
interface MarketResult {
  type: "market_calc";
  listingPrice: number;
  fee: number;
  netProfit: number;
  citations: number[]; // e.g. [144]
}

// Interface C: For "General/Fallback" requests
interface GeneralResult {
    type: "general";
    answer: string;
    citations: number[];
}

*** ERROR HANDLING ***
If the request is unclear, data is missing, or you cannot answer using the knowledge base, return:
{ "type": "error", "message": "Brief error explanation" }

*** EXAMPLE ***
User: "What's the item power for a rare tier 2 item with a +1 skill bonus?"
You MUST return:
{
  "type": "item_power",
  "itemName": "Rare Tier 2 Item",
  "totalPower": 600,
  "citations": [80, 82],
  "breakdown": {
    "baseFromTier": 200,
    "qualityBonus": 300,
    "skillBonus": 100
  }
}
`;

type ChatMessage = {
    role: 'user' | 'model' | 'system';
    content: any; // Can be string for user, or parsed JSON for model
};

const ArtisanAI: React.FC = () => {
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [history]);

    const askArtisan = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', content: input };
        setHistory(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const fullPrompt = `${systemPrompt}\n\nUser: "${input}"`;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: fullPrompt,
            });
            
            const text = response.text;
            let parsedJson;

            try {
                parsedJson = JSON.parse(text || '{}');
            } catch (e) {
                console.error("Failed to parse JSON:", text);
                parsedJson = { type: 'error', message: 'The Artisan gave a corrupted response. Try rephrasing.' };
            }
            
            const modelMessage: ChatMessage = { role: 'model', content: parsedJson };
            setHistory(prev => [...prev, modelMessage]);

        } catch (error) {
            console.error("Gemini API Error:", error);
            const errorMessage: ChatMessage = {
                role: 'model',
                content: { type: 'error', message: 'The connection to the Artisan has been severed. Please check your API key and try again.' }
            };
            setHistory(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const renderContent = (message: ChatMessage) => {
        if(message.role === 'user') {
            return <p>{message.content}</p>;
        }

        const { content } = message;

        const CitationDisplay = ({ citations }: { citations?: number[] }) => (
            citations && citations.length > 0 && (
                <div className="mt-2 pt-2 border-t border-stone-300/50 flex items-center gap-2 text-xs text-stone-500">
                    <BookCheck size={14}/> 
                    <span>Cites Rule(s): {citations.join(', ')}</span>
                </div>
            )
        );

        switch(content.type) {
            case 'item_power':
                return (
                    <div>
                        <p className="text-sm text-stone-600 mb-2">Calculating power for: <strong>{content.itemName}</strong></p>
                        <div className="text-4xl font-bold font-mono text-pax-goldDark mb-3">{content.totalPower}</div>
                        <div className="text-xs space-y-1">
                            <div>Base (Tier): {content.breakdown.baseFromTier}</div>
                            <div>Quality Bonus: {content.breakdown.qualityBonus}</div>
                            <div>Skill Bonus: {content.breakdown.skillBonus}</div>
                        </div>
                        <CitationDisplay citations={content.citations} />
                    </div>
                );
            case 'market_calc':
                return (
                    <div>
                        <p className="text-sm text-stone-600 mb-2">Estimating profit for listing at <strong>{content.listingPrice}g</strong></p>
                        <div className="space-y-1 text-sm">
                            <div className="flex justify-between"><span>Listing Fee:</span> <span className="font-mono text-red-600">-{content.fee.toFixed(2)}g</span></div>
                            <div className="flex justify-between font-bold"><span>Net Profit:</span> <span className="font-mono text-green-700">{content.netProfit.toFixed(2)}g</span></div>
                        </div>
                        <CitationDisplay citations={content.citations} />
                    </div>
                );
            case 'general':
                return (
                    <div>
                        <p>{content.answer}</p>
                        <CitationDisplay citations={content.citations} />
                    </div>
                );
            case 'error':
                 return <p className="text-red-600 italic">Error: {content.message}</p>;
            default:
                return <p className="text-stone-500 italic">The Artisan's response was unclear.</p>;
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-10rem)] bg-white rounded-lg shadow-inner border border-stone-200">
            {/* Chat History */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-hide">
                {/* Initial Message */}
                {history.length === 0 && (
                    <div className="text-center text-stone-400 p-8">
                        <Bot size={40} className="mx-auto mb-2"/>
                        <h2 className="font-bold font-serif">Master Artisan AI</h2>
                        <p className="text-xs mt-1">Ask me about game mechanics like item power or market fees.</p>
                        <p className="text-xs mt-2 italic">e.g., "Calculate the power of a common tier 3 item"</p>
                    </div>
                )}

                {history.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                        {msg.role === 'model' && (
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pax-gold flex items-center justify-center text-stone-900">
                                <Bot size={18} />
                            </div>
                        )}
                        <div className={`max-w-[80%] rounded-lg p-3 text-sm ${
                            msg.role === 'user' 
                                ? 'bg-pax-forest text-white' 
                                : 'bg-stone-100 text-stone-800 border border-stone-200'
                        }`}>
                           {renderContent(msg)}
                        </div>
                         {msg.role === 'user' && (
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center text-white">
                                <User size={18} />
                            </div>
                        )}
                    </div>
                ))}

                 {isLoading && (
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pax-gold flex items-center justify-center text-stone-900">
                            <Bot size={18} />
                        </div>
                        <div className="bg-stone-100 text-stone-500 rounded-lg p-3 text-sm flex items-center gap-2 italic">
                            <Loader size={16} className="animate-spin" />
                            The Artisan is thinking...
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <div className="p-4 border-t border-stone-200 bg-stone-50/50">
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && askArtisan()}
                        placeholder="Ask the Artisan..."
                        className="flex-1 p-2 border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-pax-gold text-sm"
                        disabled={isLoading}
                    />
                    <button
                        onClick={askArtisan}
                        disabled={isLoading || !input.trim()}
                        className="p-3 bg-pax-gold text-stone-900 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-pax-goldDark transition-colors"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ArtisanAI;
