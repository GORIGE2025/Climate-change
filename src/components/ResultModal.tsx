import React from 'react';
import { LevelConfig } from '../types';
import { Trophy, RefreshCw, ArrowRight, Sparkles } from 'lucide-react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  score: number;
  levelConfig: LevelConfig;
  onNextLevel?: () => void;
  onRetry: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  isOpen,
  onClose,
  score,
  levelConfig,
  onNextLevel,
  onRetry,
}) => {
  if (!isOpen) return null;

  const isWin = score >= levelConfig.targetHealth;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center shadow-2xl border border-slate-200 space-y-4">
        {/* Animated Badge */}
        <div className="relative inline-block">
          <div
            className={`w-20 h-20 rounded-3xl flex items-center justify-center text-5xl shadow-lg mx-auto ${
              isWin
                ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-emerald-500/30'
                : 'bg-gradient-to-tr from-rose-500 to-amber-500 text-white shadow-rose-500/30'
            }`}
          >
            {isWin ? '🌍' : '⚠️'}
          </div>
          {isWin && (
            <div className="absolute -top-2 -right-2 bg-amber-400 text-amber-950 p-1.5 rounded-full shadow-md animate-bounce">
              <Sparkles className="w-5 h-5" />
            </div>
          )}
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="font-telugu font-bold text-2xl text-slate-900">
            {isWin ? 'అభినందనలు! లక్ష్యం పూర్తయింది!' : 'ప్రయత్నించండి! వాతావరణ సమతుల్యత అవసరం'}
          </h3>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            {isWin
              ? `You saved Earth! Earth Health reached ${score}% (Goal: ${levelConfig.targetHealth}%)`
              : `Earth Health is ${score}%. You need at least ${levelConfig.targetHealth}% to pass.`}
          </p>
        </div>

        {/* Score Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-around">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">
              భూమి ఆరోగ్యం
            </div>
            <div
              className={`text-2xl font-mono font-extrabold ${
                isWin ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {score}%
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">
              లక్ష్యం (Target)
            </div>
            <div className="text-2xl font-mono font-extrabold text-slate-700">
              {levelConfig.targetHealth}%
            </div>
          </div>
        </div>

        {/* EVS Educational Lesson Point */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950 font-telugu text-left space-y-1">
          <div className="font-bold flex items-center gap-1.5 text-amber-900">
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>పాఠ్యాంశ ముఖ్యాంశం (EVS Takeaway):</span>
          </div>
          <p className="leading-relaxed">
            {isWin
              ? 'చెట్లు నాటడం, గుడ్డ సంచులు వాడడం, సైకిల్‌పై వెళ్ళడం వంటి అలవాట్లు మన వాతావరణాన్ని కాపాడుతాయి.'
              : 'చెట్లు నరకడం, ప్లాస్టిక్ వాడకం, ఇంధనాలు మండించడం వల్ల వాతావరణ మార్పు మరియు గ్లోబల్ వార్మింగ్ పెరుగుతాయి.'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          {isWin && onNextLevel && (
            <button
              onClick={onNextLevel}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm font-sans flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
            >
              <span>తర్వాతి స్థాయికి వెళ్ళండి (Next Level)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onRetry}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm font-sans flex items-center justify-center gap-2 shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
            <span>బ్లాక్‌లను మార్చి మళ్ళీ ప్రయత్నించండి (Modify Code)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
