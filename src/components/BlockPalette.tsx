import React from 'react';
import { CodeBlock, LevelConfig } from '../types';
import { ALL_BLOCKS } from '../data/blocks';
import { Plus, Info, ShieldCheck, AlertTriangle, Repeat } from 'lucide-react';

interface BlockPaletteProps {
  levelConfig: LevelConfig;
  onAddBlock: (blockId: string) => void;
  disabled: boolean;
  usedCount: number;
}

export const BlockPalette: React.FC<BlockPaletteProps> = ({
  levelConfig,
  onAddBlock,
  disabled,
  usedCount,
}) => {
  const allowedBlocks = levelConfig.allowedBlockIds.map((id) => ALL_BLOCKS[id]).filter(Boolean);

  const goodBlocks = allowedBlocks.filter((b) => b.category === 'good');
  const badBlocks = allowedBlocks.filter((b) => b.category === 'bad');
  const loopBlocks = allowedBlocks.filter((b) => b.category === 'loop');

  const isAtMax = usedCount >= levelConfig.maxBlocks;

  const renderBlockCategory = (
    titleTe: string,
    titleEn: string,
    blocks: CodeBlock[],
    categoryColor: string,
    icon: React.ReactNode
  ) => {
    if (blocks.length === 0) return null;

    return (
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
          {icon}
          <span>{titleTe}</span>
          <span className="text-[10px] text-slate-400 font-normal">({titleEn})</span>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {blocks.map((b) => {
            const isGood = b.category === 'good';
            const isLoop = b.category === 'loop';

            return (
              <button
                key={b.id}
                onClick={() => onAddBlock(b.id)}
                disabled={disabled || isAtMax}
                className={`group relative text-left p-2.5 rounded-xl border transition-all duration-150 flex items-center justify-between shadow-xs ${
                  disabled || isAtMax
                    ? 'opacity-50 cursor-not-allowed bg-slate-50 border-slate-200'
                    : isGood
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 active:scale-[0.98]'
                    : isLoop
                    ? 'bg-purple-600 hover:bg-purple-700 text-white border-purple-700 active:scale-[0.98]'
                    : 'bg-rose-500 hover:bg-rose-600 text-white border-rose-600 active:scale-[0.98]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-xl shrink-0 backdrop-blur-xs">
                    {b.emoji}
                  </div>
                  <div>
                    <div className="font-telugu font-bold text-sm leading-tight">{b.teTitle}</div>
                    <div className="text-[11px] opacity-90 font-mono tracking-tight">{b.code}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-md font-bold ${
                      b.healthImpact > 0
                        ? 'bg-emerald-700/50 text-emerald-100'
                        : b.healthImpact < 0
                        ? 'bg-rose-700/50 text-rose-100'
                        : 'bg-purple-800/50 text-purple-100'
                    }`}
                  >
                    {b.healthImpact > 0 ? `+${b.healthImpact}%` : b.healthImpact < 0 ? `${b.healthImpact}%` : 'Repeat 3x'}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white shrink-0 group-hover:bg-white/30 transition-colors">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-slate-900 text-white font-bold text-sm flex items-center justify-center">
            1
          </div>
          <div>
            <h2 className="font-telugu font-bold text-slate-900 text-base leading-tight">
              బ్లాక్‌లను ఎంచుకోండి
            </h2>
            <p className="text-xs text-slate-500">Pick your code blocks</p>
          </div>
        </div>
        <div className="text-right">
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              isAtMax ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {usedCount} / {levelConfig.maxBlocks} Blocks
          </span>
        </div>
      </div>

      {/* Goal Notice */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 mb-3 flex items-start gap-2">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <p className="text-xs text-emerald-900 font-telugu leading-snug">
          <strong>లక్ష్యం:</strong> {levelConfig.teGoal}
        </p>
      </div>

      {/* Scrollable Block List */}
      <div className="overflow-y-auto pr-1 flex-1 max-h-[520px]">
        {renderBlockCategory(
          'మంచి పనులు · GOOD ACTIONS',
          'Eco-Friendly',
          goodBlocks,
          'emerald',
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
        )}
        {renderBlockCategory(
          'హానికరమైన పనులు · HARMFUL ACTIONS',
          'Polluting',
          badBlocks,
          'rose',
          <AlertTriangle className="w-4 h-4 text-rose-600" />
        )}
        {renderBlockCategory(
          'కోడింగ్ లూప్‌లు · REPEAT BLOCKS',
          'Loops',
          loopBlocks,
          'purple',
          <Repeat className="w-4 h-4 text-purple-600" />
        )}
      </div>
    </div>
  );
};
