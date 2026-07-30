import React from 'react';
import { LevelId } from '../types';
import { LEVELS } from '../data/blocks';
import { Volume2, VolumeX, BookOpen, Code2, Sparkles, RefreshCw, Gauge } from 'lucide-react';

interface HeaderProps {
  currentLevel: LevelId;
  onSelectLevel: (level: LevelId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  speechEnabled: boolean;
  onToggleSpeech: () => void;
  onOpenTextbook: () => void;
  onOpenCodeView: () => void;
  execSpeed: number;
  onChangeSpeed: (speed: number) => void;
  onResetApp: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLevel,
  onSelectLevel,
  soundEnabled,
  onToggleSound,
  speechEnabled,
  onToggleSpeech,
  onOpenTextbook,
  onOpenCodeView,
  execSpeed,
  onChangeSpeed,
  onResetApp,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Title & Badge */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 via-green-500 to-teal-400 flex items-center justify-center text-white text-2xl shadow-md shadow-emerald-500/20">
            🌍
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight font-telugu flex items-center gap-2">
              వాతావరణ రక్షకుడు
              <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-sans border border-emerald-200">
                Block Coding Game
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              MPPS Kondaiahgaripalli · Class 5 EVS · Lesson 2: Climate Change
            </p>
          </div>
        </div>

        {/* Action Controls & Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Level Tabs */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200 overflow-x-auto">
            {(Object.keys(LEVELS) as LevelId[]).map((lvlKey) => {
              const lvl = LEVELS[lvlKey];
              const isActive = currentLevel === lvlKey;
              return (
                <button
                  key={lvlKey}
                  onClick={() => onSelectLevel(lvlKey)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <span>{lvl.badge}</span>
                  <span>{lvl.enName.split(':')[1] || lvl.enName}</span>
                </button>
              );
            })}
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* EVS Textbook Button */}
          <button
            onClick={onOpenTextbook}
            className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors shadow-xs"
            title="5వ తరగతి EVS పాఠ్యపుస్తక ముఖ్యాంశాలు"
          >
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span className="font-telugu font-bold">EVS పాఠ్యాంశం</span>
          </button>

          {/* Code View Button */}
          <button
            onClick={onOpenCodeView}
            className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors shadow-xs"
            title="Generated JavaScript & Python Code"
          >
            <Code2 className="w-4 h-4 text-indigo-600" />
            <span>JS / Python</span>
          </button>

          {/* Speed Selector */}
          <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl px-2 py-1 gap-1 text-xs">
            <Gauge className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={execSpeed}
              onChange={(e) => onChangeSpeed(Number(e.target.value))}
              className="bg-transparent text-slate-800 font-semibold cursor-pointer outline-none text-xs"
            >
              <option value={0.5}>0.5x Slow</option>
              <option value={1}>1.0x Normal</option>
              <option value={2}>2.0x Fast</option>
            </select>
          </div>

          {/* Sound FX Toggle */}
          <button
            onClick={onToggleSound}
            className={`p-2 rounded-xl text-xs border transition-colors ${
              soundEnabled
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-slate-100 text-slate-400 border-slate-200'
            }`}
            title={soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Speech Voice Toggle */}
          <button
            onClick={onToggleSpeech}
            className={`p-2 rounded-xl text-xs border transition-colors ${
              speechEnabled
                ? 'bg-teal-50 text-teal-700 border-teal-300'
                : 'bg-slate-100 text-slate-400 border-slate-200'
            }`}
            title={speechEnabled ? 'Mute Telugu Voice' : 'Enable Telugu Voice'}
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {/* Reset All */}
          <button
            onClick={onResetApp}
            className="p-2 rounded-xl text-xs border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600"
            title="Reset Game State"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
