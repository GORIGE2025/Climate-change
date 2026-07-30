import React, { useEffect, useState, useRef } from 'react';
import { LevelId, WorldState, ExecutionStepLog } from './types';
import { ALL_BLOCKS, LEVELS } from './data/blocks';
import { soundEngine } from './utils/audio';
import { speechNarrator } from './utils/speech';
import { Header } from './components/Header';
import { BlockPalette } from './components/BlockPalette';
import { ProgramWorkspace } from './components/ProgramWorkspace';
import { WorldStage } from './components/WorldStage';
import { TextbookModal } from './components/TextbookModal';
import { CodeOutputModal } from './components/CodeOutputModal';
import { ResultModal } from './components/ResultModal';

export default function App() {
  const [currentLevel, setCurrentLevel] = useState<LevelId>('beginner');
  const [program, setProgram] = useState<string[]>([]);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [speechEnabled, setSpeechEnabled] = useState<boolean>(true);
  const [execSpeed, setExecSpeed] = useState<number>(1);
  const [codeMode, setCodeMode] = useState<'blocks' | 'js' | 'python'>('blocks');

  // Modal controls
  const [isTextbookOpen, setIsTextbookOpen] = useState<boolean>(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState<boolean>(false);
  const [isResultOpen, setIsResultOpen] = useState<boolean>(false);
  const [finalScore, setFinalScore] = useState<number>(50);

  // Execution State
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [activeLog, setActiveLog] = useState<ExecutionStepLog | null>(null);
  const [stepMessageTe, setStepMessageTe] = useState<string>('');

  // World Stage State
  const [worldState, setWorldState] = useState<WorldState>({
    health: 50,
    trees: 4,
    smokeLevel: 1,
    waterLevel: 2,
    cleanEnergy: 0,
    trashLevel: 1,
    weather: 'sunny',
    temperature: 30,
  });

  const levelConfig = LEVELS[currentLevel];

  // Load saved program for level
  useEffect(() => {
    const saved = localStorage.getItem(`climateGame_prog_${currentLevel}`);
    if (saved) {
      try {
        setProgram(JSON.parse(saved));
      } catch {
        setProgram([]);
      }
    } else {
      setProgram([]);
    }
    resetStage();
  }, [currentLevel]);

  // Sync Audio & Speech settings
  useEffect(() => {
    soundEngine.enabled = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    speechNarrator.enabled = speechEnabled;
  }, [speechEnabled]);

  const resetStage = () => {
    setWorldState({
      health: 50,
      trees: 4,
      smokeLevel: 1,
      waterLevel: 2,
      cleanEnergy: 0,
      trashLevel: 1,
      weather: 'sunny',
      temperature: 30,
    });
    setActiveStepIndex(null);
    setActiveLog(null);
    setStepMessageTe(`${levelConfig.teGoal} · Choose blocks and press RUN`);
  };

  const handleAddBlock = (blockId: string) => {
    if (isRunning || program.length >= levelConfig.maxBlocks) return;
    soundEngine.playClick();
    const updated = [...program, blockId];
    setProgram(updated);
    localStorage.setItem(`climateGame_prog_${currentLevel}`, JSON.stringify(updated));
  };

  const handleRemoveBlock = (index: number) => {
    if (isRunning) return;
    soundEngine.playClick();
    const updated = program.filter((_, i) => i !== index);
    setProgram(updated);
    localStorage.setItem(`climateGame_prog_${currentLevel}`, JSON.stringify(updated));
  };

  const handleMoveBlock = (index: number, dir: number) => {
    if (isRunning) return;
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= program.length) return;
    soundEngine.playClick();
    const updated = [...program];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setProgram(updated);
    localStorage.setItem(`climateGame_prog_${currentLevel}`, JSON.stringify(updated));
  };

  const handleClearProgram = () => {
    if (isRunning) return;
    soundEngine.playClick();
    setProgram([]);
    localStorage.setItem(`climateGame_prog_${currentLevel}`, JSON.stringify([]));
    resetStage();
  };

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms / execSpeed));

  // Core Program Execution Engine
  const runProgram = async () => {
    if (isRunning || program.length === 0) return;

    setIsRunning(true);
    resetStage();
    soundEngine.playClick();

    let currentHealth = 50;
    let currentTrees = 4;
    let currentSmoke = 1;
    let currentWater = 2;
    let currentCleanEnergy = 0;
    let currentTemp = 30;

    let i = 0;
    while (i < program.length) {
      const blockId = program[i];
      const b = ALL_BLOCKS[blockId];

      if (!b) {
        i++;
        continue;
      }

      setActiveStepIndex(i);

      if (b.category === 'loop') {
        const nextBlockId = program[i + 1];
        if (nextBlockId) {
          const nb = ALL_BLOCKS[nextBlockId];
          const msg = `🔁 ${nb.teTitle} — 3 సార్లు పునరావృతం! (Repeat 3 times)`;
          setStepMessageTe(msg);
          speechNarrator.speak(`${nb.teTitle}, మూడు సార్లు పునరావృతం`);

          for (let repeat = 1; repeat <= 3; repeat++) {
            setActiveStepIndex(i + 1);

            // Play sound effect
            playBlockSound(nb.soundType);

            // Update world metrics
            currentHealth = Math.max(0, Math.min(100, currentHealth + nb.healthImpact));
            currentTrees = Math.max(0, Math.min(8, currentTrees + nb.treeImpact));
            currentSmoke = Math.max(0, Math.min(5, currentSmoke + nb.smokeImpact));
            currentWater = Math.max(0, Math.min(5, currentWater + nb.waterImpact));
            if (nb.id === 'useSolar') currentCleanEnergy = Math.min(5, currentCleanEnergy + 1);

            currentTemp = Math.round(34 - (currentHealth - 50) * 0.15);

            setWorldState({
              health: currentHealth,
              trees: currentTrees,
              smokeLevel: currentSmoke,
              waterLevel: currentWater,
              cleanEnergy: currentCleanEnergy,
              trashLevel: 1,
              weather: currentHealth > 65 ? 'sunny' : currentHealth > 40 ? 'cloudy' : 'smog',
              temperature: currentTemp,
            });

            const targetPos = getTargetPosForBlock(nb.id, currentTrees);

            const log: ExecutionStepLog = {
              stepIndex: i + 1,
              block: nb,
              repeatIndex: repeat,
              totalRepeats: 3,
              messageTe: `${nb.emoji} ${nb.teTitle} (${repeat}/3)`,
              messageEn: `${nb.enTitle} (${repeat}/3)`,
              impactText: `${nb.healthImpact > 0 ? '+' : ''}${nb.healthImpact}% Health`,
              targetPosition: targetPos,
            };

            setActiveLog(log);
            await sleep(900);
            setActiveLog(null);
            await sleep(200);
          }
          i += 2;
          continue;
        }
      } else {
        // Normal block execution
        playBlockSound(b.soundType);

        currentHealth = Math.max(0, Math.min(100, currentHealth + b.healthImpact));
        currentTrees = Math.max(0, Math.min(8, currentTrees + b.treeImpact));
        currentSmoke = Math.max(0, Math.min(5, currentSmoke + b.smokeImpact));
        currentWater = Math.max(0, Math.min(5, currentWater + b.waterImpact));
        if (b.id === 'useSolar' || b.id === 'cycleSchool') currentCleanEnergy = Math.min(5, currentCleanEnergy + 1);

        currentTemp = Math.round(34 - (currentHealth - 50) * 0.15);

        setWorldState({
          health: currentHealth,
          trees: currentTrees,
          smokeLevel: currentSmoke,
          waterLevel: currentWater,
          cleanEnergy: currentCleanEnergy,
          trashLevel: 1,
          weather: currentHealth > 65 ? 'sunny' : currentHealth > 40 ? 'cloudy' : 'smog',
          temperature: currentTemp,
        });

        const targetPos = getTargetPosForBlock(b.id, currentTrees);

        const log: ExecutionStepLog = {
          stepIndex: i,
          block: b,
          messageTe: `${b.emoji} ${b.teTitle}`,
          messageEn: b.enTitle,
          impactText: `${b.healthImpact > 0 ? '+' : ''}${b.healthImpact}% Earth Health`,
          targetPosition: targetPos,
        };

        const alertMsg = `${b.emoji} ${b.teTitle} — ${b.healthImpact > 0 ? 'పరిశుభ్రమైన మార్పు!' : 'భూమికి హానికరం!'}`;
        setStepMessageTe(alertMsg);
        speechNarrator.speak(`${b.teTitle}. ${b.healthImpact > 0 ? 'మంచి పని' : 'హానికరమైన పని'}`);

        setActiveLog(log);
        await sleep(1100);
        setActiveLog(null);
        await sleep(250);
      }
      i++;
    }

    setActiveStepIndex(null);
    setIsRunning(false);
    setFinalScore(currentHealth);

    if (currentHealth >= levelConfig.targetHealth) {
      soundEngine.playSuccess();
      speechNarrator.speak('అభినందనలు! మీరు భూమిని కాపాడారు!');
    } else {
      soundEngine.playWarning();
      speechNarrator.speak('వాతావరణ సమతుల్యత దెబ్బతిన్నది. మళ్ళీ ప్రయత్నించండి.');
    }

    setIsResultOpen(true);
  };

  const playBlockSound = (soundType: string) => {
    switch (soundType) {
      case 'plant':
        soundEngine.playPlant();
        break;
      case 'chop':
        soundEngine.playChop();
        break;
      case 'solar':
        soundEngine.playSolar();
        break;
      case 'smoke':
      case 'car':
        soundEngine.playSmoke();
        break;
      case 'water':
        soundEngine.playWater();
        break;
      default:
        soundEngine.playClick();
        break;
    }
  };

  const getTargetPosForBlock = (blockId: string, currentTrees: number) => {
    if (blockId === 'plantTree' || blockId === 'cutTree') {
      const treeIdx = Math.max(0, Math.min(7, currentTrees - 1));
      const treePositions = [6, 17, 28, 39, 50, 61, 72, 83];
      return { x: treePositions[treeIdx], y: 80 };
    } else if (blockId === 'useSolar') {
      return { x: 10, y: 30 };
    } else if (blockId === 'burnCoal' || blockId === 'burnTrash') {
      return { x: 90, y: 30 };
    } else if (blockId === 'cycleSchool') {
      return { x: 40, y: 70 };
    }
    return { x: 50, y: 50 };
  };

  const handleNextLevel = () => {
    setIsResultOpen(false);
    if (currentLevel === 'beginner') setCurrentLevel('intermediate');
    else if (currentLevel === 'intermediate') setCurrentLevel('advanced');
    else if (currentLevel === 'advanced') setCurrentLevel('sandbox');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation Header */}
      <Header
        currentLevel={currentLevel}
        onSelectLevel={setCurrentLevel}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        speechEnabled={speechEnabled}
        onToggleSpeech={() => setSpeechEnabled(!speechEnabled)}
        onOpenTextbook={() => setIsTextbookOpen(true)}
        onOpenCodeView={() => setIsCodeModalOpen(true)}
        execSpeed={execSpeed}
        onChangeSpeed={setExecSpeed}
        onResetApp={() => resetStage()}
      />

      {/* Main 3-Column Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Column 1: Block Palette (3 cols) */}
        <div className="md:col-span-4 lg:col-span-3">
          <BlockPalette
            levelConfig={levelConfig}
            onAddBlock={handleAddBlock}
            disabled={isRunning}
            usedCount={program.length}
          />
        </div>

        {/* Column 2: Program Workspace & Code Viewer (4 cols) */}
        <div className="md:col-span-4 lg:col-span-4">
          <ProgramWorkspace
            program={program}
            levelConfig={levelConfig}
            onRemoveBlock={handleRemoveBlock}
            onMoveBlock={handleMoveBlock}
            onClearProgram={handleClearProgram}
            onRunProgram={runProgram}
            isRunning={isRunning}
            activeStepIndex={activeStepIndex}
            codeMode={codeMode}
            onChangeCodeMode={setCodeMode}
          />
        </div>

        {/* Column 3: World Stage & Environmental Gauges (5 cols) */}
        <div className="md:col-span-4 lg:col-span-5">
          <WorldStage
            worldState={worldState}
            activeLog={activeLog}
            isRunning={isRunning}
            stepMessageTe={stepMessageTe}
          />
        </div>
      </main>

      {/* Footer Notice */}
      <footer className="bg-white border-t border-slate-200 py-3 text-center text-xs text-slate-500">
        <p className="font-telugu">
          తరగతి - 5 : మన అద్భుత ప్రపంచం · పాఠం 2: వాతావరణ మార్పు (Sequence, Repeat & Cause-Effect Block Coding)
        </p>
      </footer>

      {/* Modals */}
      <TextbookModal isOpen={isTextbookOpen} onClose={() => setIsTextbookOpen(false)} />

      <CodeOutputModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
        program={program}
      />

      <ResultModal
        isOpen={isResultOpen}
        onClose={() => setIsResultOpen(false)}
        score={finalScore}
        levelConfig={levelConfig}
        onNextLevel={currentLevel !== 'sandbox' ? handleNextLevel : undefined}
        onRetry={() => {
          setIsResultOpen(false);
          resetStage();
        }}
      />
    </div>
  );
}
