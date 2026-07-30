import React, { useEffect, useState } from 'react';
import { WorldState, ExecutionStepLog } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Flame, Sun, CloudRain, Wind, Thermometer, TreePine, Droplets } from 'lucide-react';

interface WorldStageProps {
  worldState: WorldState;
  activeLog: ExecutionStepLog | null;
  isRunning: boolean;
  stepMessageTe: string;
}

export const WorldStage: React.FC<WorldStageProps> = ({
  worldState,
  activeLog,
  isRunning,
  stepMessageTe,
}) => {
  // Tree positions (percentage across the stage floor)
  const treePositions = [6, 17, 28, 39, 50, 61, 72, 83];

  // Character position during execution
  const [characterPos, setCharacterPos] = useState<number>(50);
  const [characterAction, setCharacterAction] = useState<string>('idle');

  useEffect(() => {
    if (activeLog) {
      // Move hero character toward target position
      const targetX = activeLog.targetPosition?.x ?? 50;
      setCharacterPos(targetX);
      setCharacterAction(activeLog.block.id);

      const timer = setTimeout(() => {
        setCharacterAction('idle');
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [activeLog]);

  // Determine stage background style based on health & smoke
  const getSkyStyle = () => {
    if (worldState.health >= 70) {
      return 'from-sky-400 via-blue-200 to-emerald-100';
    } else if (worldState.health >= 40) {
      return 'from-amber-300 via-slate-300 to-amber-100';
    } else {
      return 'from-slate-700 via-stone-800 to-amber-900';
    }
  };

  const getGroundStyle = () => {
    if (worldState.health >= 70) {
      return 'bg-gradient-to-b from-emerald-500 to-green-700';
    } else if (worldState.health >= 40) {
      return 'bg-gradient-to-b from-amber-600 to-yellow-800';
    } else {
      return 'bg-gradient-to-b from-stone-700 to-amber-950';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-teal-600 text-white font-bold text-sm flex items-center justify-center">
            3
          </div>
          <div>
            <h2 className="font-telugu font-bold text-slate-900 text-base leading-tight">
              నీ ప్రపంచం (విజువల్ స్టేజ్)
            </h2>
            <p className="text-xs text-slate-500">Live Environmental Stage</p>
          </div>
        </div>

        {/* Environmental Quick Indicators */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
            <Thermometer className="w-3.5 h-3.5 text-rose-500" />
            <span>{worldState.temperature}°C</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
            <TreePine className="w-3.5 h-3.5 text-emerald-600" />
            <span>{worldState.trees} Trees</span>
          </div>
        </div>
      </div>

      {/* Main Visual Stage Canvas */}
      <div className={`relative w-full h-[280px] rounded-2xl overflow-hidden shadow-inner border border-slate-300 bg-gradient-to-b transition-all duration-700 ${getSkyStyle()}`}>
        {/* Sun & Solar Rays */}
        <motion.div
          animate={{
            scale: worldState.cleanEnergy > 2 ? [1, 1.15, 1] : 1,
            opacity: worldState.smokeLevel > 3 ? 0.3 : 1,
          }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute top-4 right-6 w-14 h-14 rounded-full bg-amber-400 shadow-[0_0_35px_rgba(251,191,36,0.8)] border-2 border-amber-200 flex items-center justify-center text-amber-900 font-bold"
        >
          ☀️
        </motion.div>

        {/* Smoke Clouds from Factory */}
        {worldState.smokeLevel > 0 && (
          <div className="absolute top-2 right-20 pointer-events-none z-10 flex flex-col gap-1">
            {Array.from({ length: Math.min(worldState.smokeLevel * 2, 6) }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.5 }}
                animate={{
                  opacity: [0.4, 0.8, 0],
                  y: [-10, -50 - i * 15],
                  x: [0, (i % 2 === 0 ? 20 : -20)],
                  scale: [0.8, 1.8],
                }}
                transition={{ repeat: Infinity, duration: 3 + i * 0.5, delay: i * 0.4 }}
                className="w-10 h-10 rounded-full bg-slate-700/60 blur-xs"
              />
            ))}
          </div>
        )}

        {/* Clouds */}
        <motion.div
          animate={{ x: [0, 40, 0] }}
          transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
          className="absolute top-6 left-8 bg-white/80 backdrop-blur-xs px-4 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-xs flex items-center gap-1"
        >
          ☁️ {worldState.smokeLevel > 2 ? 'కలుషిత పొగమంచు (Smog)' : 'స్వచ్ఛమైన గాలి'}
        </motion.div>

        {/* CRITICAL: Blinking Floating Message Banner as requested by user! */}
        <AnimatePresence>
          {activeLog && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -10 }}
              className="absolute top-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
            >
              <div
                className={`px-5 py-2.5 rounded-2xl shadow-2xl border-2 font-telugu text-center text-sm md:text-base font-extrabold flex items-center gap-2.5 animate-pulse ${
                  activeLog.block.healthImpact >= 0
                    ? 'bg-emerald-600 text-white border-emerald-300 ring-4 ring-emerald-400/50 shadow-emerald-900/40'
                    : 'bg-rose-600 text-white border-rose-300 ring-4 ring-rose-400/50 shadow-rose-900/40'
                }`}
              >
                <span className="text-2xl">{activeLog.block.emoji}</span>
                <div>
                  <div>{activeLog.messageTe}</div>
                  <div className="text-xs font-sans font-normal opacity-90">{activeLog.impactText}</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Eco Buildings / House with Solar Roof */}
        <div className="absolute bottom-20 left-4 z-10">
          <div className="relative w-20 h-16 bg-amber-100 border-2 border-amber-800/30 rounded-t-sm shadow-md">
            {/* Roof */}
            <div
              className={`absolute -top-6 -left-2 w-24 h-7 rounded-t-lg transition-colors duration-500 flex items-center justify-center text-xs font-bold ${
                worldState.cleanEnergy > 0
                  ? 'bg-blue-600 text-white border-2 border-cyan-300 shadow-md'
                  : 'bg-slate-700 text-slate-300'
              }`}
            >
              {worldState.cleanEnergy > 0 ? '☀️ Solar' : 'Roof'}
            </div>
            {/* Door & Window */}
            <div className="absolute bottom-0 left-3 w-5 h-8 bg-amber-900/40 rounded-t-xs" />
            <div className="absolute top-3 right-3 w-4 h-4 bg-sky-200 border border-slate-400 rounded-xs" />
          </div>
        </div>

        {/* Factory Chimney */}
        <div className="absolute bottom-20 right-4 z-10">
          <div className="relative w-16 h-20 bg-slate-700 rounded-t-md border-2 border-slate-900 shadow-md">
            <div className="absolute -top-4 left-3 w-5 h-6 bg-slate-800 border-x-2 border-slate-900" />
            <div className="absolute top-6 left-2 text-[10px] text-amber-400 font-mono font-bold">
              FACTORY
            </div>
          </div>
        </div>

        {/* Bicycles & Clean Transport */}
        <AnimatePresence>
          {characterAction === 'cycleSchool' && (
            <motion.div
              initial={{ x: -40 }}
              animate={{ x: 300 }}
              transition={{ duration: 1.2, ease: 'linear' }}
              className="absolute bottom-16 left-0 text-3xl z-20"
            >
              🚲💨
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Climate Hero Character */}
        <motion.div
          animate={{ x: `${characterPos}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          className="absolute bottom-16 -translate-x-1/2 z-20 text-3xl drop-shadow-md flex flex-col items-center"
        >
          <div className="bg-white/90 px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-800 shadow-xs font-sans border border-slate-200 mb-0.5">
            Hero 🏃‍♂️
          </div>
          <span>🧑‍🌾</span>
        </motion.div>

        {/* Ground & Trees Section */}
        <div className={`absolute bottom-0 left-0 right-0 h-20 transition-all duration-700 ${getGroundStyle()} border-t-4 border-emerald-800/40`}>
          {/* Water Stream / River */}
          <div
            className={`absolute top-0 right-1/3 w-16 h-full transition-colors duration-500 ${
              worldState.waterLevel >= 3
                ? 'bg-cyan-400/80 border-x-2 border-cyan-200'
                : 'bg-amber-800/40 border-x-2 border-amber-900/50'
            }`}
          >
            {worldState.waterLevel >= 3 && (
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-xs text-white text-center pt-2"
              >
                💧 💧
              </motion.div>
            )}
          </div>

          {/* Render 8 Trees */}
          {treePositions.map((posPct, idx) => {
            const hasTree = idx < worldState.trees;
            return (
              <div
                key={idx}
                style={{ left: `${posPct}%` }}
                className="absolute -top-12 -translate-x-1/2 z-10 flex flex-col items-center"
              >
                <AnimatePresence mode="wait">
                  {hasTree ? (
                    <motion.div
                      key="full-tree"
                      initial={{ scale: 0.2, y: 20, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={{ rotate: 75, opacity: 0, y: 15 }}
                      transition={{ duration: 0.5 }}
                      className="text-4xl drop-shadow-md cursor-pointer hover:scale-110 transition-transform"
                      title={`Tree #${idx + 1}`}
                    >
                      🌳
                    </motion.div>
                  ) : (
                    <motion.div
                      key="stump"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-base text-amber-950 font-bold"
                      title="Cut Tree Stump"
                    >
                      🪵
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Narration Bar */}
      <div className="bg-slate-900 text-white rounded-xl p-3 mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <p className="font-telugu text-sm text-emerald-100 font-medium leading-tight">
            {stepMessageTe || 'బ్లాక్‌లను ఎంచుకుని RUN నొక్కండి! Watch how Earth responds to your code.'}
          </p>
        </div>
      </div>

      {/* Environmental Progress Bars */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Earth Health Meter */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1">
            <span className="font-telugu">భూమి ఆరోగ్యం (Earth Health)</span>
            <span
              className={`font-mono text-sm font-extrabold ${
                worldState.health >= 70
                  ? 'text-emerald-600'
                  : worldState.health >= 40
                  ? 'text-amber-600'
                  : 'text-rose-600'
              }`}
            >
              {worldState.health}%
            </span>
          </div>
          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 rounded-full ${
                worldState.health >= 70
                  ? 'bg-gradient-to-r from-emerald-500 to-green-600'
                  : worldState.health >= 40
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-600'
                  : 'bg-gradient-to-r from-rose-500 to-red-700'
              }`}
              style={{ width: `${worldState.health}%` }}
            />
          </div>
        </div>

        {/* Forest Cover Meter */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1">
            <span className="font-telugu">అడవుల విస్తీర్ణం (Forest Cover)</span>
            <span className="font-mono text-sm font-extrabold text-emerald-700">
              {worldState.trees} / 8 Trees
            </span>
          </div>
          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden flex gap-1 p-0.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-full rounded-xs transition-colors ${
                  i < worldState.trees ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
