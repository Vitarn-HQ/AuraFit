import React, { useState } from 'react';
import { Camera, Activity, Shield, Info, Zap, RefreshCw, Smartphone, User, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isScanning, setIsScanning] = useState(false);
  const [data, setData] = useState({ alignment: 92, spine: "Optimal", shoulders: "Balanced" });

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setData({ alignment: 84, spine: "Slight Deviation", shoulders: "Right High" });
      setIsScanning(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#020202] text-slate-400 p-8 font-sans overflow-hidden">
      {/* Background AR Grid Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#888_1px,transparent_1px),linear-gradient(to_bottom,#888_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-[#020202]"></div>
      </div>

      <header className="flex justify-between items-center mb-16 max-w-7xl mx-auto w-full relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <User className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">Aura<span className="text-indigo-500">Fit</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">AR Posture Trainer</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest">
            <Activity size={14} className="text-indigo-400" /> Pose Engine: Active
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
        <div className="lg:col-span-3 space-y-8">
          <div className="glass-card p-1 p-1 bg-[#05070f] border-indigo-500/10 min-h-[500px] relative overflow-hidden flex items-center justify-center rounded-[40px]">
            {/* Simulated AR Camera View */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000')] bg-cover grayscale"></div>
            
            <div className="relative w-full h-full p-12">
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-2">
                  <span className="px-3 py-1 bg-indigo-600 text-[10px] font-bold text-white rounded-full w-fit">REAL-TIME ANALYSIS</span>
                  <p className="text-3xl font-black text-white italic uppercase tracking-tighter">Scan: Frontal View</p>
                </div>
              </div>
              
              {/* AR Target Markers */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-20">
                <div className="w-4 h-4 bg-indigo-500 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.8)] animate-pulse"></div>
                <div className="w-1 h-32 bg-indigo-500/30 rounded-full relative">
                  <motion.div 
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute w-full h-8 bg-indigo-500 rounded-full blur-sm"
                  ></motion.div>
                </div>
                <div className="w-4 h-4 bg-indigo-500 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.8)] animate-pulse"></div>
              </div>

              <button 
                onClick={startScan}
                disabled={isScanning}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 px-12 py-4 bg-white text-black rounded-2xl font-black text-sm hover:bg-indigo-400 hover:text-white transition shadow-2xl"
              >
                {isScanning ? "PROCESSING POSE..." : "RE-SCAN POSTURE"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Alignment', value: `${data.alignment}%`, icon: <Target /> },
              { label: 'Spine', value: data.spine, icon: <Zap /> },
              { label: 'Shoulders', value: data.shoulders, icon: <Shield /> },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 bg-white/1 border-white/5 flex items-center justify-between group hover:bg-indigo-500/5 transition">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{item.label}</span>
                  <span className="text-xl font-bold text-white italic uppercase tracking-tighter">{item.value}</span>
                </div>
                <div className="text-indigo-500 group-hover:scale-110 transition">{item.icon}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 bg-indigo-500/5 border-indigo-500/10">
            <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-6">Correction Feed</h3>
            <div className="space-y-4">
              {[
                { tip: 'Lean slightly to the left.', active: true },
                { tip: 'Rotate shoulders backwards.', active: false },
                { tip: 'Keep head level with horizon.', active: true },
              ].map((tip, i) => (
                <div key={i} className={`p-4 border rounded-2xl flex justify-between items-center transition ${
                  tip.active ? 'bg-indigo-600/10 border-indigo-500/50 text-white' : 'bg-white/2 border-white/5 text-slate-500'
                }`}>
                  <span className="text-xs font-bold uppercase italic tracking-tight">{tip.tip}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 flex-1 bg-white/1 border-white/5 flex flex-col items-center justify-center text-center gap-4">
            <Smartphone className="text-indigo-400" size={48} />
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-2 italic">Sync with Mobile</h3>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Connect your mobile camera for 360° postural analysis during workouts.
              </p>
            </div>
          </div>

          <div className="p-4 bg-indigo-500/10 rounded-3xl border border-indigo-500/20 flex items-start gap-3">
            <Info size={16} className="text-indigo-400 mt-1 shrink-0" />
            <p className="text-[10px] text-indigo-200/50 leading-relaxed italic">
              AI Insight: Maintaining current spinal alignment will reduce lower back stress by 40% during this set.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[8px] font-bold text-slate-800 uppercase tracking-[0.4em]">
        AuraFit AR • Fitness Intelligence Standard • 2026
      </footer>
    </div>
  );
}

export default App;
