import React, { useState } from 'react';
import { PaninianCompiler } from '../engine/PaninianCompiler';
import { VitruvianGeometry } from '../engine/VitruvianGeometry';
import { SaptabhaginiLedger } from '../engine/SaptabhaginiLedger';
import { soundFx } from './SoundController';
import CryptexBox from './HardwareSimulators/CryptexBox';
import { 
  Flame, 
  Shield, 
  Zap, 
  Eye, 
  User, 
  Cpu, 
  Sparkles, 
  Layers, 
  Activity, 
  Compass, 
  Radio, 
  Sun, 
  Globe, 
  Atom, 
  Crosshair
} from 'lucide-react';

const paninian = new PaninianCompiler();
const vitruvian = new VitruvianGeometry();
const saptabhagini = new SaptabhaginiLedger();

export default function FlagshipArena({ soundEnabled, onObjectiveComplete }) {
  // Game Cycle & Turn Telemetry State
  const [turn, setTurn] = useState(14);
  const [cycle, setCycle] = useState(3);
  const [selectedUnit, setSelectedUnit] = useState({ id: 'u1', name: 'Phoenix Rising', pos: 'G8', hp: 110, energy: 72, resource: 50 });
  const [activePhase, setActivePhase] = useState('ACTIONS'); // DEPLOY, ACTIONS, PHASE, END TURN
  const [showCryptexModal, setShowCryptexModal] = useState(false);

  // Hero Attributes HUD State
  const [heroStats, setHeroStats] = useState({
    vitality: 88,
    kinetic: 72,
    arcane: 95,
    level: 12
  });

  // 7-Force Holographic Card Hand State
  const HOLOGRAPHIC_CARDS = [
    { id: 'c1', name: 'PHANTA', force: 'Phanta', color: 'border-pink-500 text-pink-400 bg-pink-950/40 shadow-neon-pink', cost1: 35, cost2: 19, icon: Flame, desc: 'Phanta Wing: High Velocity Strike & Mars Synergy' },
    { id: 'c2', name: 'AETHER', force: 'Aether', color: 'border-cyan-400 text-cyan-300 bg-cyan-950/40 shadow-neon-cyan', cost1: 28, cost2: 15, icon: Atom, desc: 'Aether Shield: Zero-point Energy Barrier & Defense' },
    { id: 'c3', name: 'DYNAMO', force: 'Dynamo', color: 'border-purple-500 text-purple-300 bg-purple-950/40 shadow-neon-purple', cost1: 23, cost2: 10, icon: Zap, desc: 'Dynamo Charge: Kinetic Surge & Energy Regeneration' },
    { id: 'c4', name: 'VALOR', force: 'Valor', color: 'border-amber-400 text-amber-300 bg-amber-950/40 shadow-neon-amber', cost1: 23, cost2: 15, icon: Sun, desc: 'Valor Flare: Radiant Solar Aura & Moral Boost' },
    { id: 'c5', name: 'ECHO', force: 'Echo', color: 'border-teal-400 text-teal-300 bg-teal-950/40', cost1: 25, cost2: 16, icon: Radio, desc: 'Echo Pulse: Line-of-sight Sensor Sweep & Detection' },
    { id: 'c6', name: 'GRAVITY', force: 'Gravity', color: 'border-fuchsia-500 text-fuchsia-300 bg-fuchsia-950/40', cost1: 29, cost2: 15, icon: Globe, desc: 'Gravity Well: Spatial Attraction & Quadtree Lock' },
    { id: 'c7', name: 'QUANTUM', force: 'Quantum', color: 'border-indigo-400 text-indigo-300 bg-indigo-950/40', cost1: 26, cost2: 15, icon: Sparkles, desc: 'Quantum Phase: 4D Portal Shift & Teleportation' }
  ];

  const [selectedCards, setSelectedCards] = useState([]);
  const [lastExecutedEffect, setLastExecutedEffect] = useState(null);

  // 15x15 Omni-Board Axis Labels
  const cols = ['A1', 'A2', 'A3', 'D4', 'G6', 'G7', 'G8', 'G9', 'O10', 'O12', 'O13', 'O14', 'O15'];
  const rows = ['A15', 'O12', 'O10', 'O8', 'O7', 'O6', 'O5', 'O4', 'O3', 'O2', 'O13', 'O14', 'O15'];

  // Omni-board Grid Tiles with Mountains, Forests, Towers, Units
  const [boardUnits, setBoardUnits] = useState([
    { id: 'u1', name: 'Phoenix Rising', r: 6, c: 6, color: 'bg-amber-400 text-slate-950 border-amber-300 shadow-neon-amber', type: 'HERO' },
    { id: 'u2', name: 'Aether Nexus', r: 3, c: 8, color: 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-neon-cyan', type: 'NEXUS' },
    { id: 'u3', name: 'Void Sentinel', r: 8, c: 10, color: 'bg-purple-500 text-white border-purple-300 shadow-neon-purple', type: 'ENEMY' },
    { id: 'u4', name: 'Phanta Guardian', r: 10, c: 4, color: 'bg-pink-500 text-white border-pink-300 shadow-neon-pink', type: 'ALLY' }
  ]);

  // Handle Card Click & Web Audio Sound Trigger
  const handleCardClick = (card) => {
    if (soundEnabled) soundFx.playCardSelect();
    if (selectedCards.some(c => c.id === card.id)) {
      setSelectedCards(selectedCards.filter(c => c.id !== card.id));
    } else {
      if (selectedCards.length < 3) {
        setSelectedCards([...selectedCards, card]);
      }
    }
  };

  // Execute Card Action / Compile Pāṇinian Combo
  const handleExecuteCards = () => {
    if (selectedCards.length === 0) return;
    if (soundEnabled) soundFx.playCompileSuccess();

    const names = selectedCards.map(c => c.name).join(' + ');
    setLastExecutedEffect(`COMPILED SYNTAX: [${names}] EXECUTED ON OMNI-BOARD!`);

    // Reward objective if combo triggered
    if (onObjectiveComplete) onObjectiveComplete('obj-paninian-lifo-combo');

    // Reset selected hand
    setSelectedCards([]);
  };

  // Advance Turn & Process Saptabhagini Comfort Tax
  const handleEndTurn = () => {
    if (soundEnabled) soundFx.playClick();
    setTurn(prev => prev + 1);
    if ((turn + 1) % 5 === 0) setCycle(prev => prev + 1);
    setActivePhase('END TURN');
    setLastExecutedEffect(`TURN ${turn} CONCLUDED. COMFORT TAX -15 CR DRAINED.`);
  };

  return (
    <div className="space-y-6 pb-12 select-none">
      
      {/* 1. TOP HEADER & TELEMETRY BAR */}
      <div className="bg-slate-950/90 border border-slate-800/80 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        
        {/* Brand & Crest Emblem */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 p-0.5 shadow-neon-amber flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Flame className="w-6 h-6 text-amber-400 animate-pulse-glow" />
            </div>
          </div>
          <div>
            <h1 className="font-orbitron font-extrabold text-xl text-slate-100 tracking-wider flex items-center gap-2">
              <span>PHOENIX</span>
              <span className="text-xs font-mono font-bold text-amber-400 border border-amber-500/40 px-2 py-0.5 rounded-md bg-amber-500/10">
                SOVEREIGN REALITY
              </span>
            </h1>
            <p className="text-[11px] font-mono text-slate-400">UNIVERSAL GAME ENGINE PLATFORM • ALL ENGINES SYNCED</p>
          </div>
        </div>

        {/* Center Cycle & Turn Telemetry Counter */}
        <div className="flex items-center gap-3 bg-slate-900/90 px-5 py-2 rounded-2xl border border-slate-800 font-orbitron">
          <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-amber-400 transition-colors">
            <Compass className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors">
            <Activity className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 font-bold text-sm">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span>TURN {turn}: CYCLE {cycle}</span>
          </div>
          <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-purple-400 transition-colors">
            <Layers className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-pink-400 transition-colors">
            <Crosshair className="w-4 h-4" />
          </button>
        </div>

        {/* Right Phoenix Status & Resource Telemetry */}
        <div className="flex items-center gap-4 bg-slate-900/90 px-4 py-2 rounded-2xl border border-slate-800 font-mono text-xs">
          <div>
            <span className="text-slate-400 block text-[10px]">PHOENIX 1 STATUS</span>
            <span className="text-amber-400 font-bold font-orbitron flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> 110 HP
            </span>
          </div>
          <div className="h-6 w-[1px] bg-slate-800"></div>
          <div>
            <span className="text-slate-400 block text-[10px]">VITALITY</span>
            <span className="text-cyan-400 font-bold font-orbitron flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> 72
            </span>
          </div>
          <div className="h-6 w-[1px] bg-slate-800"></div>
          <div>
            <span className="text-slate-400 block text-[10px]">RESOURCE</span>
            <span className="text-purple-400 font-bold font-orbitron flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> 50
            </span>
          </div>
        </div>

      </div>

      {/* MAIN TWO-COLUMN LAYOUT: LEFT SIDEBAR + CENTER OMNI-BOARD */}
      <div className="grid lg:grid-cols-4 gap-6">
        
        {/* LEFT PANEL — HERO ATTRIBUTES HUD & ABILITIES */}
        <div className="space-y-6">
          
          <div className="bg-slate-950/90 border border-slate-800/90 rounded-3xl p-5 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h2 className="font-orbitron font-bold text-sm text-slate-100 tracking-wider flex items-center gap-2">
                <User className="w-4 h-4 text-amber-400" />
                <span>HERO ATTRIBUTES</span>
              </h2>
              <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                HUD
              </span>
            </div>

            {/* Character Header */}
            <div>
              <div className="font-orbitron font-extrabold text-base text-amber-400">PHOENIX RISING</div>
              <div className="text-[10px] font-mono text-slate-400">HERO ARCHEPHYLATE • SOVEREIGN V2</div>
            </div>

            {/* Stat Meters */}
            <div className="space-y-3 font-mono text-xs">
              {/* Vitality */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">VITALITY</span>
                  <span className="text-amber-400 font-bold">{heroStats.vitality}</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full transition-all duration-300 shadow-neon-amber" style={{ width: `${heroStats.vitality}%` }}></div>
                </div>
              </div>

              {/* Kinetic */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">KINETIC</span>
                  <span className="text-cyan-400 font-bold">{heroStats.kinetic}</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full transition-all duration-300 shadow-neon-cyan" style={{ width: `${heroStats.kinetic}%` }}></div>
                </div>
              </div>

              {/* Arcane */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">ARCANE</span>
                  <span className="text-pink-400 font-bold">{heroStats.arcane}</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300 shadow-neon-pink" style={{ width: `${heroStats.arcane}%` }}></div>
                </div>
              </div>

              {/* Level */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">LEVEL</span>
                  <span className="text-indigo-400 font-bold">{heroStats.level}</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: `${(heroStats.level / 20) * 100}%` }}></div>
                </div>
              </div>
            </div>

            {/* ABILITIES Hex Nodes */}
            <div className="space-y-2 border-t border-slate-800/80 pt-4">
              <div className="text-[11px] font-orbitron font-bold text-slate-300">ABILITIES</div>
              
              <div className="grid grid-cols-5 gap-2">
                {[
                  { icon: Sun, color: 'text-amber-400 border-amber-500/50 bg-amber-500/10' },
                  { icon: Shield, color: 'text-cyan-400 border-cyan-500/50 bg-cyan-500/10' },
                  { icon: Flame, color: 'text-rose-400 border-rose-500/50 bg-rose-500/10' },
                  { icon: Eye, color: 'text-purple-400 border-purple-500/50 bg-purple-500/10' },
                  { icon: Zap, color: 'text-pink-400 border-pink-500/50 bg-pink-500/10' }
                ].map((ab, idx) => (
                  <button
                    key={idx}
                    onClick={() => soundEnabled && soundFx.playClick()}
                    className={`h-10 rounded-xl border flex items-center justify-center transition-transform hover:scale-110 ${ab.color}`}
                  >
                    <ab.icon className="w-4 h-4" />
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-5 gap-2 pt-1">
                {[
                  { icon: Atom, color: 'text-amber-300 border-amber-500/30 bg-slate-900' },
                  { icon: Globe, color: 'text-cyan-300 border-cyan-500/30 bg-slate-900' },
                  { icon: Radio, color: 'text-indigo-300 border-indigo-500/30 bg-slate-900' },
                  { icon: Sparkles, color: 'text-purple-300 border-purple-500/30 bg-slate-900' },
                  { icon: Crosshair, color: 'text-pink-300 border-pink-500/30 bg-slate-900' }
                ].map((ab, idx) => (
                  <button
                    key={idx}
                    onClick={() => soundEnabled && soundFx.playClick()}
                    className={`h-10 rounded-xl border flex items-center justify-center transition-transform hover:scale-110 ${ab.color}`}
                  >
                    <ab.icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Character Portrait Card */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-500/40 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-amber-400/60 flex items-center justify-center text-amber-400 font-bold">
                <User className="w-7 h-7" />
              </div>
              <div>
                <div className="font-orbitron font-bold text-xs text-amber-300">PHOENIX RISING</div>
                <div className="text-[10px] font-mono text-slate-400">7-FORCE MASTER WING</div>
              </div>
            </div>

          </div>

        </div>

        {/* CENTER MAIN — OMNI-BOARD 3D TACTICAL GRID (3 Cols) */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="bg-slate-950/90 border border-slate-800/90 rounded-3xl p-6 shadow-2xl space-y-6 relative overflow-hidden">
            
            {/* Header Title & Action Buttons Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
                  <h2 className="font-orbitron font-extrabold text-lg text-slate-100 tracking-wider">OMNI-BOARD</h2>
                </div>
                <p className="text-xs font-mono text-slate-400">3D Perspective Tactical Grid • 15x15 Axis Coordinates</p>
              </div>

              {/* Action Mode Buttons: DEPLOY, ACTIONS, PHASE, END TURN */}
              <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 font-orbitron text-xs">
                {['DEPLOY', 'ACTIONS', 'PHASE', 'END TURN'].map((mode) => {
                  const isActive = activePhase === mode;
                  return (
                    <button
                      key={mode}
                      onClick={() => {
                        if (mode === 'END TURN') handleEndTurn();
                        else {
                          if (soundEnabled) soundFx.playClick();
                          setActivePhase(mode);
                        }
                      }}
                      className={`px-4 py-2 rounded-xl font-bold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-neon-amber'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 15x15 Isometric 3D Tactical Terrain Grid Container */}
            <div className="relative w-full overflow-x-auto p-4 flex justify-center bg-slate-950 rounded-2xl border border-slate-900">
              
              <div className="min-w-[680px] w-full max-w-[850px] space-y-1">
                
                {/* Top X-Axis Labels (A1..O15) */}
                <div className="grid grid-cols-14 text-center font-mono text-[10px] font-bold text-amber-400/80 pb-1">
                  {cols.map((col, idx) => (
                    <div key={idx}>{col}</div>
                  ))}
                </div>

                {/* Grid Body */}
                <div className="grid grid-rows-13 gap-1">
                  {rows.map((rowLabel, rIdx) => (
                    <div key={rIdx} className="grid grid-cols-14 gap-1 items-center">
                      
                      {/* Left Row Label */}
                      <div className="text-[10px] font-mono font-bold text-amber-400/80 pr-1 text-right">
                        {rowLabel}
                      </div>

                      {/* 13 Grid Columns */}
                      {cols.slice(0, 13).map((colLabel, cIdx) => {
                        // Determine tile features (Mountains, Forests, Units)
                        const isMountain = (rIdx === 2 && cIdx === 4) || (rIdx === 3 && cIdx === 7) || (rIdx === 7 && cIdx === 3);
                        const isForest = (rIdx === 5 && cIdx === 1) || (rIdx === 9 && cIdx === 11) || (rIdx === 11 && cIdx === 2);
                        const unitOnTile = boardUnits.find(u => u.r === rIdx && u.c === cIdx);

                        return (
                          <div
                            key={cIdx}
                            onClick={() => {
                              if (soundEnabled) soundFx.playClick();
                              if (unitOnTile) setSelectedUnit(unitOnTile);
                            }}
                            className={`h-9 rounded-lg border flex items-center justify-center relative cursor-pointer transition-all duration-200 ${
                              unitOnTile 
                                ? 'bg-slate-900 border-amber-400 scale-105 z-10' 
                                : isMountain
                                ? 'bg-slate-900/90 border-slate-700/80 text-slate-500'
                                : isForest
                                ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-400'
                                : 'bg-slate-950/80 border-slate-800/60 hover:border-cyan-500/50 hover:bg-slate-900/60'
                            }`}
                          >
                            {/* Mountain Elevation Icon */}
                            {isMountain && <div className="text-[10px] font-mono text-slate-600 font-bold">▲</div>}

                            {/* Forest Icon */}
                            {isForest && <div className="text-[10px] font-mono text-emerald-500 font-bold">♣</div>}

                            {/* Glowing Tactical Unit Token */}
                            {unitOnTile && (
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-orbitron font-extrabold text-[10px] border shadow-lg ${unitOnTile.color}`}>
                                {unitOnTile.name.charAt(0)}
                              </div>
                            )}

                            {/* Node coordinate label */}
                            <div className="absolute bottom-0.5 right-1 text-[7px] font-mono text-slate-600 opacity-40">
                              {colLabel}
                            </div>
                          </div>
                        );
                      })}

                    </div>
                  ))}
                </div>

              </div>

            </div>

            {/* Dynamic Status / Execution Log Banner */}
            {lastExecutedEffect && (
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/40 font-mono text-xs text-amber-300 flex items-center gap-2 shadow-neon-amber animate-fade-in">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{lastExecutedEffect}</span>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* BOTTOM SECTION: FLOATING CRYPTEX BOX PREVIEW + HOLOGRAPHIC 7-FORCE CARD HAND */}
      <div className="grid lg:grid-cols-4 gap-6 items-end">
        
        {/* BOTTOM LEFT — CRYPTEX HARDWARE BOX PREVIEW */}
        <div>
          <div 
            onClick={() => setShowCryptexModal(true)}
            className="cursor-pointer bg-slate-950/90 border border-slate-800/90 rounded-3xl p-4 shadow-2xl hover:border-amber-500/60 transition-all hover:scale-102 group space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" /> CRYPTEX HARDWARE BOX
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                ACTIVE
              </span>
            </div>

            {/* 3D Metallic Box Render Preview */}
            <div className="relative h-28 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 rounded-2xl border border-slate-800/80 flex items-center justify-center overflow-hidden">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-500/20 to-orange-500/10 border border-amber-400/40 shadow-neon-amber flex flex-col items-center justify-center p-2 group-hover:scale-110 transition-transform">
                <Flame className="w-8 h-8 text-amber-400 animate-pulse-glow" />
                <span className="text-[9px] font-orbitron font-bold text-amber-300 mt-1">CRYPTEX</span>
              </div>
              <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-500">
                CYCLES: 142
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>CLICK TO ROTATE RINGS</span>
              <span className="text-amber-400 font-bold group-hover:translate-x-1 transition-transform">OPEN ►</span>
            </div>
          </div>
        </div>

        {/* BOTTOM RIGHT — HOLOGRAPHIC 7-FORCE CARD HAND (3 Cols) */}
        <div className="lg:col-span-3">
          <div className="bg-slate-950/90 border border-slate-800/90 rounded-3xl p-5 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div>
                <h3 className="font-orbitron font-bold text-sm text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>HOLOGRAPHIC 7-FORCE CARD HAND</span>
                </h3>
                <p className="text-[10px] font-mono text-slate-400">FORCES: PHANTA, AETHER, DYNAMO, VALOR, ECHO, GRAVITY, QUANTUM</p>
              </div>

              <button
                onClick={handleExecuteCards}
                disabled={selectedCards.length === 0}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 text-slate-950 font-orbitron font-extrabold text-xs shadow-neon-amber disabled:opacity-40 hover:scale-105 transition-transform"
              >
                COMPILE ({selectedCards.length} SELECTED)
              </button>
            </div>

            {/* 7 Glowing Neon Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {HOLOGRAPHIC_CARDS.map((card) => {
                const isSelected = selectedCards.some(c => c.id === card.id);
                const CardIcon = card.icon;

                return (
                  <div
                    key={card.id}
                    onClick={() => handleCardClick(card)}
                    className={`cursor-pointer p-3 rounded-2xl border flex flex-col justify-between h-36 transition-all ${card.color} ${
                      isSelected 
                        ? 'ring-2 ring-amber-400 scale-105 shadow-xl -translate-y-2' 
                        : 'hover:scale-102 opacity-85 hover:opacity-100 hover:-translate-y-1'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-current/20 pb-1">
                        <span className="font-orbitron font-extrabold text-xs tracking-wider">{card.name}</span>
                        <CardIcon className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-[9px] font-mono mt-2 leading-tight opacity-80">{card.desc}</p>
                    </div>

                    <div className="flex items-center justify-between font-mono text-[10px] border-t border-current/20 pt-1.5 font-bold">
                      <span>{card.cost1}</span>
                      <span>{card.cost2}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>

      {/* CRYPTEX HARDWARE BOX MODAL POPUP */}
      {showCryptexModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-3xl w-full relative">
            <button
              onClick={() => setShowCryptexModal(false)}
              className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs hover:bg-slate-700"
            >
              ✕ CLOSE
            </button>
            <CryptexBox soundEnabled={soundEnabled} onObjectiveComplete={onObjectiveComplete} />
          </div>
        </div>
      )}

    </div>
  );
}
