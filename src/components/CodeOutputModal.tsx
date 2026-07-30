import React, { useState } from 'react';
import { ALL_BLOCKS } from '../data/blocks';
import { X, Copy, Check, Code, FileCode } from 'lucide-react';

interface CodeOutputModalProps {
  isOpen: boolean;
  onClose: () => void;
  program: string[];
}

export const CodeOutputModal: React.FC<CodeOutputModalProps> = ({ isOpen, onClose, program }) => {
  const [activeLang, setActiveLang] = useState<'js' | 'python'>('js');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getJsCode = () => {
    let script = `// ==========================================\n`;
    script += `// 🌍 వాతావరణ రక్షకుడు — Climate Guardian Script\n`;
    script += `// Class 5 EVS Lesson 2 Block Code Translation\n`;
    script += `// ==========================================\n\n`;

    if (program.length === 0) {
      return script + `// No blocks in program. Add blocks in workspace!`;
    }

    let indent = '';
    for (let i = 0; i < program.length; i++) {
      const b = ALL_BLOCKS[program[i]];
      if (!b) continue;
      if (b.category === 'loop') {
        script += `${indent}// 🔁 Repeat 3 times loop\n${indent}for (let repeat = 1; repeat <= 3; repeat++) {\n`;
        indent += '  ';
      } else {
        script += `${indent}${b.code} // ${b.teTitle} (${b.healthImpact > 0 ? '+' : ''}${b.healthImpact}% Health)\n`;
        if (indent !== '' && i > 0 && ALL_BLOCKS[program[i - 1]]?.category === 'loop') {
          indent = '';
          script += `}\n`;
        }
      }
    }
    if (indent !== '') script += `}\n`;
    return script;
  };

  const getPythonCode = () => {
    let script = `# ==========================================\n`;
    script += `# 🌍 Climate Guardian Python Script\n`;
    script += `# ==========================================\n\n`;

    if (program.length === 0) {
      return script + `# No blocks in program. Add blocks in workspace!`;
    }

    let indent = '';
    for (let i = 0; i < program.length; i++) {
      const b = ALL_BLOCKS[program[i]];
      if (!b) continue;
      if (b.category === 'loop') {
        script += `${indent}# 🔁 Repeat 3 times loop\n${indent}for repeat in range(3):\n`;
        indent += '    ';
      } else {
        script += `${indent}${b.pythonCode} # ${b.enTitle}\n`;
        if (indent !== '' && i > 0 && ALL_BLOCKS[program[i - 1]]?.category === 'loop') {
          indent = '';
        }
      }
    }
    return script;
  };

  const codeText = activeLang === 'js' ? getJsCode() : getPythonCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 text-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col border border-slate-700">
        {/* Modal Header */}
        <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">జనరేట్ చేసిన కోడ్ (Generated Code)</h3>
              <p className="text-xs text-slate-400">See real programming language output from block code</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Language Tabs & Copy */}
        <div className="p-3 bg-slate-850 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveLang('js')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeLang === 'js' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Code className="w-4 h-4" />
              <span>JavaScript</span>
            </button>
            <button
              onClick={() => setActiveLang('python')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeLang === 'python' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <FileCode className="w-4 h-4" />
              <span>Python</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>

        {/* Code Container */}
        <div className="p-5 font-mono text-xs text-emerald-400 overflow-x-auto min-h-[260px] max-h-[400px]">
          <pre>{codeText}</pre>
        </div>

        <div className="p-3 bg-slate-800 border-t border-slate-700 text-center text-xs text-slate-400">
          ఈ కోడ్ కంప్యూటర్ ప్రోగ్రామింగ్ భాషలలో నేరుగా పనిచేస్తుంది (Runs directly in browser/Python console).
        </div>
      </div>
    </div>
  );
};
