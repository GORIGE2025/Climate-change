import React from 'react';
import { CodeBlock, LevelConfig } from '../types';
import { ALL_BLOCKS } from '../data/blocks';
import { Play, RotateCcw, ArrowUp, ArrowDown, Trash2, Code, FileCode, Layers } from 'lucide-react';

interface ProgramWorkspaceProps {
  program: string[]; // array of block IDs
  levelConfig: LevelConfig;
  onRemoveBlock: (index: number) => void;
  onMoveBlock: (index: number, dir: number) => void;
  onClearProgram: () => void;
  onRunProgram: () => void;
  isRunning: boolean;
  activeStepIndex: number | null;
  codeMode: 'blocks' | 'js' | 'python';
  onChangeCodeMode: (mode: 'blocks' | 'js' | 'python') => void;
}

export const ProgramWorkspace: React.FC<ProgramWorkspaceProps> = ({
  program,
  levelConfig,
  onRemoveBlock,
  onMoveBlock,
  onClearProgram,
  onRunProgram,
  isRunning,
  activeStepIndex,
  codeMode,
  onChangeCodeMode,
}) => {
  // Generate code string
  const generateJsCode = () => {
    if (program.length === 0) return '// మీ అల్గారిథమ్ ఇక్కడ కనిపిస్తుంది (No blocks added yet)';
    let codeStr = '// వాతావరణ రక్షకుడు — Climate Guardian Algorithm\n\n';
    let indent = '';

    for (let i = 0; i < program.length; i++) {
      const b = ALL_BLOCKS[program[i]];
      if (!b) continue;
      if (b.category === 'loop') {
        codeStr += `${indent}// 🔁 3 సార్లు పునరావృతం\n${indent}for (let repeat = 1; repeat <= 3; repeat++) {\n`;
        indent += '  ';
      } else {
        codeStr += `${indent}${b.code}\n`;
        if (indent !== '' && i > 0 && ALL_BLOCKS[program[i - 1]]?.category === 'loop') {
          indent = '';
          codeStr += `}\n`;
        }
      }
    }
    if (indent !== '') codeStr += `}\n`;
    return codeStr;
  };

  const generatePythonCode = () => {
    if (program.length === 0) return '# Your Climate Guardian Python Script';
    let codeStr = '# వాతావరణ అల్గారిథమ్ - Climate Guardian Python\n\n';
    let indent = '';

    for (let i = 0; i < program.length; i++) {
      const b = ALL_BLOCKS[program[i]];
      if (!b) continue;
      if (b.category === 'loop') {
        codeStr += `${indent}# 🔁 Repeat 3 times\n${indent}for repeat in range(3):\n`;
        indent += '    ';
      } else {
        codeStr += `${indent}${b.pythonCode}\n`;
        if (indent !== '' && i > 0 && ALL_BLOCKS[program[i - 1]]?.category === 'loop') {
          indent = '';
        }
      }
    }
    return codeStr;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold text-sm flex items-center justify-center">
            2
          </div>
          <div>
            <h2 className="font-telugu font-bold text-slate-900 text-base leading-tight">
              నీ అల్గారిథమ్
            </h2>
            <p className="text-xs text-slate-500">Your algorithm sequence</p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="bg-slate-100 p-0.5 rounded-lg flex items-center gap-1 border border-slate-200">
          <button
            onClick={() => onChangeCodeMode('blocks')}
            className={`px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition-colors ${
              codeMode === 'blocks' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-emerald-600" />
            <span>Blocks</span>
          </button>
          <button
            onClick={() => onChangeCodeMode('js')}
            className={`px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition-colors ${
              codeMode === 'js' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Code className="w-3.5 h-3.5 text-indigo-600" />
            <span>JS</span>
          </button>
          <button
            onClick={() => onChangeCodeMode('python')}
            className={`px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition-colors ${
              codeMode === 'python' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileCode className="w-3.5 h-3.5 text-amber-600" />
            <span>Python</span>
          </button>
        </div>
      </div>

      {/* Main Workspace View */}
      <div className="flex-1 overflow-y-auto pr-1 min-h-[240px] max-h-[460px] space-y-2">
        {codeMode === 'blocks' ? (
          program.length === 0 ? (
            <div className="h-full min-h-[220px] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-slate-400">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-2xl mb-2 text-slate-300">
                🧩
              </div>
              <p className="font-telugu font-bold text-slate-700 text-sm">
                బ్లాక్‌ను ఎడమవైపు నుండి నొక్కి ఇక్కడ చేర్చండి
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Tap code blocks on the left panel to build your climate solution
              </p>
            </div>
          ) : (
            program.map((blockId, index) => {
              const b = ALL_BLOCKS[blockId];
              if (!b) return null;

              const isActive = activeStepIndex === index;
              const isGood = b.category === 'good';
              const isLoop = b.category === 'loop';

              return (
                <div
                  key={`${blockId}-${index}`}
                  className={`relative p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                    isActive
                      ? 'bg-amber-100 border-amber-400 ring-4 ring-amber-300/50 shadow-md scale-[1.02]'
                      : isGood
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : isLoop
                      ? 'bg-purple-600 text-white border-purple-700'
                      : 'bg-rose-600 text-white border-rose-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {/* Index step */}
                    <span className="w-6 h-6 rounded-md bg-black/20 text-white text-xs font-mono font-bold flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-xl shrink-0">{b.emoji}</span>
                    <div>
                      <div className="font-telugu font-bold text-sm leading-tight">{b.teTitle}</div>
                      <div className="text-[10px] opacity-90 font-mono">{b.code}</div>
                    </div>
                  </div>

                  {/* Move & Remove Controls */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onMoveBlock(index, -1)}
                      disabled={index === 0 || isRunning}
                      className="w-7 h-7 rounded-lg bg-black/20 hover:bg-black/30 disabled:opacity-30 flex items-center justify-center text-white"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onMoveBlock(index, 1)}
                      disabled={index === program.length - 1 || isRunning}
                      className="w-7 h-7 rounded-lg bg-black/20 hover:bg-black/30 disabled:opacity-30 flex items-center justify-center text-white"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onRemoveBlock(index)}
                      disabled={isRunning}
                      className="w-7 h-7 rounded-lg bg-black/20 hover:bg-rose-900/40 disabled:opacity-30 flex items-center justify-center text-white"
                      title="Remove Block"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )
        ) : (
          /* Real Generated Code Viewer */
          <div className="bg-slate-900 text-emerald-400 rounded-xl p-3 font-mono text-xs overflow-x-auto min-h-[220px]">
            <pre>{codeMode === 'js' ? generateJsCode() : generatePythonCode()}</pre>
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="pt-3 border-t border-slate-100 mt-3 flex items-center gap-2">
        <button
          onClick={onRunProgram}
          disabled={isRunning || program.length === 0}
          className={`flex-1 py-3 px-4 rounded-xl font-bold font-sans text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
            isRunning
              ? 'bg-amber-500 text-slate-900 animate-pulse cursor-wait'
              : program.length === 0
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
          }`}
        >
          <Play className={`w-4 h-4 fill-current ${isRunning ? 'animate-spin' : ''}`} />
          <span className="font-telugu text-base">{isRunning ? 'కోడ్ రన్ అవుతోంది...' : '▶ RUN చేయండి'}</span>
        </button>

        <button
          onClick={onClearProgram}
          disabled={isRunning || program.length === 0}
          className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 disabled:opacity-40"
          title="Clear Program"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
