import React, { useState } from 'react';
import { TEXTBOOK_LESSON_INFO, TEXTBOOK_TOPICS } from '../data/textbook';
import { X, BookOpen, CheckCircle2, HelpCircle, Award, ArrowRight } from 'lucide-react';

interface TextbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TextbookModal: React.FC<TextbookModalProps> = ({ isOpen, onClose }) => {
  const [activeTabId, setActiveTabId] = useState<string>('definition');
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentTopic = TEXTBOOK_TOPICS.find((t) => t.id === activeTabId) || TEXTBOOK_TOPICS[0];

  const quizQuestion = {
    questionTe: 'వాతావరణ మార్పును నివారించడానికి పర్యావరణ అనుకూలమైన చర్య ఏది?',
    questionEn: 'Which is an eco-friendly action to combat climate change?',
    optionsTe: [
      'చెట్లను నరకడం (Deforestation)',
      'ఎక్కువగా మొక్కలు నాటడం (Afforestation & Planting Trees)',
      'బొగ్గును విపరీతంగా మండించడం (Burning Coal)',
      'ఒక్కసారి వాడే ప్లాస్టిక్ కవర్లు వాడడం (Single-use Plastic)'
    ],
    correctIndex: 1,
    explanationTe: 'శభాష్! మొక్కలు కార్బన్ డై ఆక్సైడ్‌ను గ్రహించి ఆక్సిజన్‌ను అందిస్తాయి.'
  };

  const handleQuizOption = (idx: number) => {
    setSelectedQuizAnswer(idx);
    setQuizSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] shadow-2xl overflow-hidden flex flex-col border border-slate-200">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-2xl shadow-inner">
              📖
            </div>
            <div>
              <div className="text-xs font-bold text-amber-100 uppercase tracking-widest font-sans">
                {TEXTBOOK_LESSON_INFO.class} · {TEXTBOOK_LESSON_INFO.subject}
              </div>
              <h2 className="text-xl md:text-2xl font-bold font-telugu">
                {TEXTBOOK_LESSON_INFO.lessonNumber}: {TEXTBOOK_LESSON_INFO.titleTe}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Learning Outcomes Header Bar */}
        <div className="bg-amber-50 border-b border-amber-200 p-3 px-6 text-xs text-amber-950 font-telugu flex items-center gap-2 overflow-x-auto">
          <span className="font-bold shrink-0 bg-amber-200 text-amber-900 px-2 py-0.5 rounded-md">
            అభ్యసన ఫలితాలు:
          </span>
          {TEXTBOOK_LESSON_INFO.outcomesTe.join(' • ')}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Navigation Topic Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {TEXTBOOK_TOPICS.map((topic) => {
              const isActive = activeTabId === topic.id;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTabId(topic.id)}
                  className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center text-center gap-1.5 ${
                    isActive
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-300'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <span className="text-2xl">{topic.icon}</span>
                  <span className="font-telugu font-bold text-xs leading-tight">
                    {topic.titleTe}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Topic Card */}
          <div className="bg-gradient-to-br from-emerald-50/50 to-teal-50/30 border border-emerald-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-emerald-200/60 pb-3">
              <span className="text-3xl">{currentTopic.icon}</span>
              <div>
                <h3 className="font-telugu font-bold text-lg text-slate-900">
                  {currentTopic.titleTe}
                </h3>
                <p className="text-xs text-slate-500">{currentTopic.titleEn}</p>
              </div>
            </div>

            {/* Telugu Content Points */}
            <div className="space-y-2">
              {currentTopic.contentTe.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-slate-800 text-sm font-telugu leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Key Terms */}
            <div className="pt-2 border-t border-emerald-200/60 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-emerald-800 font-telugu">కీలక పదాలు:</span>
              {currentTopic.keyTermsTe.map((term, idx) => (
                <span key={idx} className="bg-white border border-emerald-200 text-emerald-900 text-xs px-2.5 py-1 rounded-lg font-telugu shadow-2xs font-medium">
                  {term}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Student Quiz Challenge */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-amber-400">
              <HelpCircle className="w-5 h-5" />
              <h4 className="font-telugu font-bold text-base">పాఠశాల క్వెయిజ్ (Student Quiz Challenge)</h4>
            </div>

            <p className="font-telugu text-sm text-slate-200 leading-snug">
              {quizQuestion.questionTe}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {quizQuestion.optionsTe.map((opt, idx) => {
                const isSelected = selectedQuizAnswer === idx;
                const isCorrect = idx === quizQuestion.correctIndex;

                let btnStyle = 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700';
                if (quizSubmitted) {
                  if (isCorrect) btnStyle = 'bg-emerald-600 text-white border-emerald-400 font-bold';
                  else if (isSelected) btnStyle = 'bg-rose-600 text-white border-rose-400';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleQuizOption(idx)}
                    className={`p-3 rounded-xl border text-left font-telugu text-xs leading-tight transition-colors ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {quizSubmitted && (
              <div className="bg-emerald-900/50 border border-emerald-500/50 p-3 rounded-xl text-xs text-emerald-200 font-telugu flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{quizQuestion.explanationTe}</span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm font-sans flex items-center gap-2 shadow-sm"
          >
            <span>ఆటను కొనసాగించండి (Continue Game)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
