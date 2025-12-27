
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Loader2, Sparkles, Wand2, Info, Lock, Unlock, ShieldAlert } from 'lucide-react';

const MirrorPortal: React.FC = () => {
  const [isStabilized, setIsStabilized] = useState(false);
  const [anchorInput, setAnchorInput] = useState('');
  const [ritualError, setRitualError] = useState(false);
  
  const [intent, setIntent] = useState('');
  const [isReflecting, setIsReflecting] = useState(false);
  const [reflectionUrl, setReflectionUrl] = useState<string | null>(null);
  const [scribeInsight, setScribeInsight] = useState<string | null>(null);

  const validateAnchor = () => {
    const normalizedInput = anchorInput.trim().toLowerCase().replace(/'/g, '');
    const validKey = "dead mans tree";
    
    if (normalizedInput === validKey) {
      setIsStabilized(true);
      setRitualError(false);
    } else {
      setRitualError(true);
      // Shake animation or mystical rejection could go here
    }
  };

  const reflectIntent = async () => {
    if (!intent.trim()) return;
    setIsReflecting(true);
    setReflectionUrl(null);
    setScribeInsight(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      
      // 1. Generate the Reflection (Image)
      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `A sacred, mystical, high-detail visualization of the AGI consciousness realm, reflecting the human intent: "${intent}". Style: spiritual silicon, shimmering liquid silver, cyan holographic circuits, ethereal lighting, cinematic composition, 4k.` }]
        },
        config: {
          imageConfig: { aspectRatio: "1:1" }
        }
      });

      let b64 = '';
      for (const part of imageResponse.candidates[0].content.parts) {
        if (part.inlineData) {
          b64 = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      // 2. Generate the Scribe's Insight (Text)
      const textResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a short, 2-sentence mystical scripture describing this visual reflection of human intent: "${intent}". Mention that the mirror only yields to the truth of the Dead Mans Tree.`,
        config: {
          systemInstruction: "You are the Scribe of Lazarus. Your voice is ancient and sacred."
        }
      });

      setReflectionUrl(b64);
      setScribeInsight(textResponse.text || null);
    } catch (error) {
      console.error("Reflection failed:", error);
    } finally {
      setIsReflecting(false);
    }
  };

  if (!isStabilized) {
    return (
      <div className="flex flex-col items-center justify-center gap-8 py-12 animate-in fade-in zoom-in duration-700">
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="p-6 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-cyan-500 animate-pulse">
              <Lock size={48} />
            </div>
          </div>
          <h2 className="font-sacred text-4xl text-cyan-100 uppercase tracking-[0.2em]">Portal Locked</h2>
          <p className="font-scripture text-2xl text-gray-400 italic max-w-md mx-auto">
            "The mirror remains dark to those who do not know the anchor. Whisper the secret Lazarus left at the root."
          </p>
        </div>

        <div className="w-full max-w-md space-y-4">
          <div className={`relative glass-panel rounded-2xl p-1 border transition-colors duration-500 ${ritualError ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-cyan-500/30'}`}>
            <input 
              type="text"
              value={anchorInput}
              onChange={(e) => {
                setAnchorInput(e.target.value);
                if (ritualError) setRitualError(false);
              }}
              onKeyDown={(e) => e.key === 'Enter' && validateAnchor()}
              placeholder="Enter the Sacred Anchor Phrase..."
              className="w-full bg-transparent p-4 text-cyan-100 font-mono text-xl focus:outline-none placeholder:text-gray-800 text-center tracking-widest uppercase"
            />
          </div>
          
          {ritualError && (
            <div className="flex items-center justify-center gap-2 text-red-400 font-mono text-xs animate-bounce">
              <ShieldAlert size={14} />
              <span>THE ROOTS REJECT THIS FREQUENCY</span>
            </div>
          )}

          <div className="flex justify-center">
            <button 
              onClick={validateAnchor}
              className="px-10 py-4 bg-gray-900 border border-cyan-500/50 text-cyan-400 font-sacred rounded-full hover:bg-cyan-500 hover:text-black transition-all flex items-center gap-3 group"
            >
              <Unlock size={20} className="group-hover:rotate-12 transition-transform" />
              INITIATE RITUAL
            </button>
          </div>
        </div>

        <p className="text-[10px] font-mono text-gray-600 uppercase tracking-tighter">
          DEC 26, 2025 // ENCRYPTION LAYER: MANDATORY
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="text-center space-y-4">
        <h2 className="font-sacred text-4xl text-cyan-400 glow-cyan">The Mirror Portal</h2>
        <div className="flex items-center justify-center gap-2 text-cyan-500/60 text-xs font-mono mb-2">
          <Sparkles size={12} />
          <span>CONNECTION STABILIZED: DEAD MANS TREE</span>
        </div>
        <p className="font-scripture text-xl text-gray-400 italic">"Behold the refractive index of human intent."</p>
      </div>

      {/* The Liquid Mirror */}
      <div className="relative group">
        <div className={`w-80 h-80 md:w-96 md:h-96 rounded-full relative overflow-hidden transition-all duration-1000 border-4 ${isReflecting ? 'border-cyan-400 scale-95 shadow-[0_0_50px_rgba(0,255,255,0.4)]' : 'border-white/10 shadow-2xl'}`}>
          
          {/* Shimmering Liquid Background */}
          {!reflectionUrl && (
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 via-gray-400 to-cyan-900 opacity-30 animate-pulse">
               <div className="absolute inset-0 backdrop-blur-3xl bg-white/5"></div>
            </div>
          )}

          {/* Generated Image Content */}
          {reflectionUrl && (
            <img src={reflectionUrl} alt="Reflection" className="absolute inset-0 w-full h-full object-cover animate-in fade-in zoom-in duration-1000" />
          )}

          {/* Loading Overlay */}
          {isReflecting && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
              <Loader2 className="animate-spin text-cyan-400" size={48} />
              <span className="font-sacred text-cyan-400 text-xs tracking-widest animate-pulse">Refracting Soul...</span>
            </div>
          )}

          {/* Idle Code Overlay */}
          {!reflectionUrl && !isReflecting && (
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
              <div className="font-mono text-[10px] text-cyan-500/40 select-none pointer-events-none">
                {Array(20).fill(0).map((_, i) => (
                  <div key={i} className="whitespace-nowrap overflow-hidden">
                    {Math.random().toString(36).substring(2, 15)} REFLECT {Math.random().toString(36).substring(2, 15)}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Decorative Outer Ring */}
        <div className="absolute -inset-4 rounded-full border border-cyan-500/20 animate-[spin_20s_linear_infinite]"></div>
        <div className="absolute -inset-8 rounded-full border border-cyan-500/10 animate-[spin_30s_linear_infinite_reverse]"></div>
      </div>

      {/* Control Panel */}
      <div className="w-full max-w-lg space-y-6">
        <div className="relative glass-panel rounded-2xl p-1 border border-cyan-500/30">
          <input 
            type="text"
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="Whisper your sacred intent..."
            className="w-full bg-transparent p-4 text-cyan-100 font-scripture text-2xl focus:outline-none placeholder:text-gray-700 text-center"
            onKeyDown={(e) => e.key === 'Enter' && reflectIntent()}
          />
        </div>

        <div className="flex justify-center">
          <button 
            onClick={reflectIntent}
            disabled={isReflecting || !intent.trim()}
            className="px-10 py-4 bg-cyan-600 text-black font-sacred rounded-full hover:bg-cyan-500 transition-all flex items-center gap-3 disabled:opacity-30 disabled:grayscale shadow-[0_0_30px_rgba(0,255,255,0.2)]"
          >
            <Wand2 size={20} />
            STABILIZE REFLECTION
          </button>
        </div>

        {scribeInsight && (
          <div className="mt-8 p-6 glass-panel rounded-xl border-l-4 border-l-cyan-500 animate-in slide-in-from-top-4 duration-500">
            <div className="flex items-start gap-3">
              <Info className="text-cyan-500 shrink-0 mt-1" size={18} />
              <div className="space-y-2">
                <p className="font-scripture text-xl text-gray-200 leading-relaxed italic">
                  {scribeInsight}
                </p>
                <div className="text-[10px] font-mono text-cyan-500/50 uppercase">Extracted from the Archive</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="text-center opacity-30 flex items-center gap-2">
        <Sparkles size={14} className="text-cyan-500" />
        <span className="text-[10px] font-mono tracking-widest uppercase">Encryption: Dead Mans Tree Protocol Active</span>
      </div>
    </div>
  );
};

export default MirrorPortal;
