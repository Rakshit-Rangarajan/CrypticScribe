import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal as TerminalIcon, 
  Play, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  ChevronRight, 
  Clock, 
  Database, 
  GitBranch, 
  FolderOpen, 
  Eye, 
  Sparkles, 
  Cpu, 
  Layers, 
  ArrowRightLeft,
  Settings,
  X,
  Plus
} from 'lucide-react';
import { Slide, FeatureItem, DemographicsData, VelocityDataPoint, PromptToggleData, TerminalCommand, CtaData } from '../types';

interface SlideRendererProps {
  slide: Slide;
}

export default function SlideRenderer({ slide }: SlideRendererProps) {
  switch (slide.type) {
    case 'hero':
      return <HeroSlide title={slide.title} subtitle={slide.subtitle} />;
    case 'problem':
      return <ProblemSlide title={slide.title} subtitle={slide.subtitle} />;
    case 'features':
      return <FeaturesSlide title={slide.title} subtitle={slide.subtitle} features={slide.features || []} />;
    case 'charts':
      return (
        <ChartsSlide 
          title={slide.title} 
          subtitle={slide.subtitle} 
          demographics={slide.demographics || []} 
          velocityData={slide.velocityData || []} 
        />
      );
    case 'prompt-toggle':
      return <PromptToggleSlide title={slide.title} subtitle={slide.subtitle} prompts={slide.prompts} />;
    case 'terminal':
      return <TerminalSlide title={slide.title} subtitle={slide.subtitle} terminalData={slide.terminalData || []} />;
    case 'cta':
      return <CtaSlide title={slide.title} subtitle={slide.subtitle} ctaData={slide.ctaData} />;
    default:
      return (
        <div className="flex items-center justify-center h-full text-slate-400">
          Unknown Slide Type
        </div>
      );
  }
}

/* ==========================================
   1. HERO SLIDE
   ========================================== */
function HeroSlide({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col justify-center h-full px-6 md:px-16 max-w-5xl mx-auto relative select-none">
      {/* Background ambient light */}
      <div className="absolute -top-12 -left-12 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute -bottom-24 right-12 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-xs font-semibold tracking-wider uppercase font-mono shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          Masterclass Deck
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 font-display leading-[1.1] max-w-4xl">
          {title.split(':').map((part, index) => {
            if (index === 0) {
              return (
                <span key={index} className="block text-slate-900 mb-2">
                  {part}
                </span>
              );
            }
            return (
              <span key={index} className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-indigo-600 to-indigo-700 font-bold">
                {part.trim()}
              </span>
            );
          })}
        </h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg sm:text-xl text-slate-500 max-w-2xl font-sans font-light leading-relaxed"
        >
          {subtitle || "Simplifying daily workflows and maximizing AI output quality across the organization."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex items-center gap-4 pt-4 text-xs font-mono text-slate-400"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Terminal Native Agent</span>
          </div>
          <span className="text-slate-300">|</span>
          <div>Git Aware</div>
          <span className="text-slate-300">|</span>
          <div>Interactive Visualizer</div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ==========================================
   2. PROBLEM / FRICTION SLIDE (Interactive Flowchart)
   ========================================== */
function ProblemSlide({ title, subtitle }: { title: string; subtitle?: string }) {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [mode, setMode] = useState<'traditional' | 'agentic'>('traditional');

  const traditionalSteps = [
    { id: 1, label: "Friction Point 1", desc: "Identify Bug / Task", detail: "Read raw crash stack or product requirements in secondary dashboard." },
    { id: 2, label: "Friction Point 2", desc: "Open Browser & Copy", detail: "Highlight logs/code blocks, copy to clipboard, and navigate away from editor." },
    { id: 3, label: "Friction Point 3", desc: "Web Prompt Formulation", detail: "Manually write full file contexts and drag files into web chat interface." },
    { id: 4, label: "Friction Point 4", desc: "Copy Code Back", detail: "Read AI output, copy generated block, find file, paste, and fix format typos." },
    { id: 5, label: "Friction Point 5", desc: "Validate & Fail Loop", detail: "Run compiler, hit syntax errors, and re-copy new errors back to web model." }
  ];

  const agenticSteps = [
    { id: 1, label: "Agentic Step 1", desc: "High-level goal in Terminal", detail: "Run 'claude /bug' or 'claude /dev' directly inside your local repo terminal." },
    { id: 2, label: "Agentic Step 2", desc: "Autonomous File Read", detail: "Claude scans the workspace, matches file types, and pulls precise context lines." },
    { id: 3, label: "Agentic Step 3", desc: "Direct Local Modification", detail: "Claude edits files in place, respecting syntax, formatting, and line structures." },
    { id: 4, label: "Agentic Step 4", desc: "Integrated Code Test", detail: "Claude runs local linters and tests to verify compile checks automatically." },
    { id: 5, label: "Agentic Step 5", desc: "Instant Commit Ready", detail: "Review changes locally via git diff and draft a beautifully structured commit." }
  ];

  const activeSteps = mode === 'traditional' ? traditionalSteps : agenticSteps;

  return (
    <div className="flex flex-col h-full px-6 md:px-12 py-4 max-w-6xl mx-auto select-none justify-center">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="bg-slate-100 p-1 rounded-xl flex gap-1 border border-slate-200 shadow-inner">
          <button
            onClick={() => { setMode('traditional'); setActiveStep(null); }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 ${
              mode === 'traditional' 
                ? 'bg-white text-rose-600 shadow-sm border border-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Traditional Loop (12x Copy-Paste)
          </button>
          <button
            onClick={() => { setMode('agentic'); setActiveStep(null); }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 ${
              mode === 'agentic' 
                ? 'bg-white text-emerald-600 shadow-sm border border-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Claude Code Pipeline (Agentic)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
        {/* Animated backdrop light depending on state */}
        <div className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none transition-all duration-1000 ${
          mode === 'traditional' ? 'bg-rose-500' : 'bg-emerald-500'
        }`} />

        {/* Left Side: Interactive Flowchart Steps */}
        <div className="lg:col-span-7 space-y-4 relative">
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-100" />
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={mode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {activeSteps.map((step, idx) => {
                const isActive = activeStep === step.id;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setActiveStep(isActive ? null : step.id)}
                    className={`flex items-start gap-4 p-3 rounded-xl border cursor-pointer transition-all duration-300 relative z-10 ${
                      isActive 
                        ? mode === 'traditional'
                          ? 'bg-rose-50 border-rose-200 shadow-sm shadow-rose-100/50'
                          : 'bg-emerald-50 border-emerald-200 shadow-sm shadow-emerald-100/50'
                        : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-xs'
                    }`}
                  >
                    {/* Step Number Badge */}
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 transition-all duration-300 ${
                      isActive
                        ? mode === 'traditional'
                          ? 'bg-rose-600 text-white'
                          : 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {step.id}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-xs font-semibold tracking-wide uppercase font-mono ${
                          isActive 
                            ? mode === 'traditional' ? 'text-rose-700' : 'text-emerald-700'
                            : 'text-slate-400'
                        }`}>
                          {step.label}
                        </h4>
                        {isActive && (
                          <span className={`text-[10px] font-mono font-medium uppercase px-2 py-0.5 rounded-full ${
                            mode === 'traditional' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            Active Focus
                          </span>
                        )}
                      </div>
                      <p className={`text-sm font-medium transition-colors mt-0.5 ${
                        isActive ? 'text-slate-900' : 'text-slate-700'
                      }`}>
                        {step.desc}
                      </p>
                    </div>
                    
                    <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Visual Context explanation */}
        <div className="lg:col-span-5 h-full flex flex-col justify-center bg-slate-50 p-6 rounded-xl border border-slate-200/50 min-h-[250px] relative">
          <AnimatePresence mode="wait">
            {activeStep !== null ? (
              <motion.div
                key={`detail-${activeStep}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  <span className={`p-1.5 rounded-lg ${mode === 'traditional' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {mode === 'traditional' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    {activeSteps.find(s => s.id === activeStep)?.desc}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeSteps.find(s => s.id === activeStep)?.detail}
                </p>
                <div className="pt-3 border-t border-slate-200/50">
                  <span className="text-[11px] font-mono text-slate-400">
                    Click another step to compare.
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-4 py-8"
              >
                <div className="w-12 h-12 rounded-full bg-slate-200/60 flex items-center justify-center mx-auto text-slate-400">
                  <ArrowRightLeft className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Explore Interactive Steps</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-[280px] mx-auto">
                    Click any block on the left to inspect detailed friction points or speed-of-thought solutions.
                  </p>
                </div>
                {mode === 'traditional' && (
                  <div className="p-3 bg-rose-50/50 border border-rose-100 rounded-lg text-[11px] text-rose-700 font-mono flex items-center justify-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                    Estimated Context loss: 38% per cycle
                  </div>
                )}
                {mode === 'agentic' && (
                  <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-lg text-[11px] text-emerald-700 font-mono flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 animate-bounce" />
                    Zero context shifts required
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   3. WHAT IS CLAUDE CODE? (Features slide)
   ========================================== */
function FeaturesSlide({ title, subtitle, features }: { title: string; subtitle?: string; features: FeatureItem[] }) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <TerminalIcon className="w-5 h-5" />;
      case 'FolderOpen': return <FolderOpen className="w-5 h-5" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <div className="flex flex-col h-full px-6 md:px-12 py-4 max-w-6xl mx-auto justify-center select-none">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold tracking-wider uppercase font-mono shadow-xs mb-2">
          Pillars of Efficiency
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500 mt-1 max-w-3xl">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            {/* Glowing borders and gradients */}
            <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors duration-300">
                {getIcon(feature.icon)}
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-slate-400 group-hover:text-indigo-600 transition-colors duration-300 pt-4 mt-4 border-t border-slate-100">
              <span>View Module Spec</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   4. REAL-WORLD ROI (Charts slide)
   ========================================== */
function ChartsSlide({ 
  title, 
  subtitle, 
  demographics, 
  velocityData 
}: { 
  title: string; 
  subtitle?: string; 
  demographics: DemographicsData[]; 
  velocityData: VelocityDataPoint[];
}) {
  const [adoptionMultiplier, setAdoptionMultiplier] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'velocity' | 'demographics'>('velocity');

  return (
    <div className="flex flex-col h-full px-6 md:px-12 py-4 max-w-6xl mx-auto justify-center select-none">
      <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        </div>

        <div className="bg-slate-100 p-1 rounded-xl flex gap-1 border border-slate-200 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('velocity')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'velocity' 
                ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Adoption Velocity
          </button>
          <button
            onClick={() => setActiveTab('demographics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'demographics' 
                ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Developer Seniority Savings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: SVG Visualizer panel */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between min-h-[350px]">
          {activeTab === 'velocity' ? (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                  Feature Delivery Velocity Curve (12-Week adoption)
                </span>
                <span className="text-xs font-mono bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-medium">
                  y = Velocity Index
                </span>
              </div>

              {/* Responsive SVG Line Chart */}
              <div className="relative flex-1 w-full h-[220px]">
                <svg viewBox="0 0 600 200" className="w-full h-full">
                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="580" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="40" y1="70" x2="580" y2="70" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="40" y1="120" x2="580" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="40" y1="170" x2="580" y2="170" stroke="#e2e8f0" strokeWidth="1.5" />

                  {/* Traditional Curve Path */}
                  <motion.path
                    d="M 40 170 Q 200 160, 360 150 T 580 140"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5 }}
                  />

                  {/* Claude Code Pipeline Path (Agentic) */}
                  <motion.path
                    d={`M 40 170 Q 150 145, 300 100 T 580 ${170 - (150 * adoptionMultiplier)}`}
                    fill="none"
                    stroke="url(#emerald-grad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />

                  {/* Gradients */}
                  <defs>
                    <linearGradient id="emerald-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                  </defs>

                  {/* Labels and values */}
                  {/* Start Point */}
                  <circle cx="40" cy="170" r="5" fill="#10b981" />
                  <text x="40" y="192" textAnchor="middle" fill="#94a3b8" className="text-[10px] font-mono">W1</text>
                  
                  {/* Mid Point */}
                  <circle cx="300" cy="100" r="5" fill="#10b981" />
                  <text x="300" y="192" textAnchor="middle" fill="#94a3b8" className="text-[10px] font-mono">W6</text>
                  <text x="305" y="90" fill="#047857" className="text-[11px] font-mono font-bold">+60%</text>

                  {/* End Point */}
                  <circle cx="580" cy={170 - (150 * adoptionMultiplier)} r="6" fill="#4f46e5" />
                  <text x="580" y="192" textAnchor="middle" fill="#94a3b8" className="text-[10px] font-mono">W12</text>
                  <text x="550" y={170 - (150 * adoptionMultiplier) - 12} fill="#4f46e5" className="text-[11px] font-mono font-bold">
                    +{Math.round(140 * adoptionMultiplier)}% Velocity
                  </text>
                </svg>
              </div>

              {/* Legends */}
              <div className="flex justify-center items-center gap-6 mt-2 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-0.5 border-t border-dashed border-slate-400" />
                  <span className="text-xs text-slate-500 font-sans">Traditional Sprint Progression</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-1 bg-gradient-to-r from-emerald-500 to-indigo-600 rounded-full" />
                  <span className="text-xs text-slate-900 font-medium font-sans">Claude Code Assisted Workflow</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                  Weekly Saved Capacity / Focus Time Reclaimed
                </span>
                <span className="text-xs font-mono bg-emerald-50 border border-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full font-medium">
                  Department Aggregate
                </span>
              </div>

              {/* Demographics Horizontal Bars */}
              <div className="flex-1 flex flex-col justify-center space-y-5">
                {demographics.map((demo, idx) => {
                  const animatedWidth = demo.timeSaved * adoptionMultiplier;
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-slate-700">{demo.level}</span>
                        <span className="text-indigo-600 font-mono">
                          +{Math.round(animatedWidth)}% {demo.label}
                        </span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(100, animatedWidth)}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${
                            idx === 0 
                              ? 'from-emerald-400 to-emerald-600' 
                              : idx === 1 
                                ? 'from-teal-400 to-indigo-600' 
                                : 'from-indigo-400 to-violet-600'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between text-xs text-slate-400 font-mono">
                <span>Standard clearances based on internal cohort tracking.</span>
                <span>Active N=84 developers.</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Interactive Controls and details */}
        <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200/50 flex flex-col justify-between gap-6 min-h-[350px]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-200 border border-slate-300 text-slate-700 text-[10px] font-mono uppercase tracking-wider">
              Simulation Controller
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">
              Configure Organization Adoption Depth
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Use the slider below to model varying levels of team-wide familiarity and tool onboarding.
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-500">Adoption Level</span>
                <span className="text-indigo-700 font-bold">
                  {adoptionMultiplier === 0.5 ? 'Introductory' : adoptionMultiplier === 1 ? 'Standard (Stable)' : 'Advanced Mastery'}
                </span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="1.5" 
                step="0.5" 
                value={adoptionMultiplier}
                onChange={(e) => setAdoptionMultiplier(parseFloat(e.target.value))}
                className="w-full accent-emerald-600 bg-slate-200 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0.5x (Intro)</span>
                <span>1.0x (Optimal)</span>
                <span>1.5x (Expert)</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 font-bold block">
              💡 Strategic Takeaway
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              {adoptionMultiplier <= 0.5 && "Basic CLI onboarding is complete. Teams see immediate relief from manual syntax audits and boilerplate generations."}
              {adoptionMultiplier > 0.5 && adoptionMultiplier <= 1 && "Full alignment with project tests. Developers spend 30% more time on critical business logic, skipping repetitive typing cycles."}
              {adoptionMultiplier > 1 && "Agentic mastery. Teams coordinate multi-file changes entirely via high-level prompt workflows, driving sprint estimates to zero boilerplate."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   5. THE ANATOMY OF A PERFECT PROMPT
   ========================================== */
function PromptToggleSlide({ title, subtitle, prompts }: { title: string; subtitle?: string; prompts?: PromptToggleData }) {
  const [activePrompt, setActivePrompt] = useState<'bad' | 'good'>('good');

  if (!prompts) return null;

  const current = prompts[activePrompt];

  return (
    <div className="flex flex-col h-full px-6 md:px-12 py-4 max-w-6xl mx-auto justify-center select-none">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="flex justify-center mb-6">
        <div className="bg-slate-100 p-1 rounded-xl flex gap-1 border border-slate-200 shadow-inner">
          <button
            onClick={() => setActivePrompt('bad')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              activePrompt === 'bad' 
                ? 'bg-white text-rose-600 shadow-xs border border-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Friction-Prone Prompt
          </button>
          <button
            onClick={() => setActivePrompt('good')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              activePrompt === 'good' 
                ? 'bg-white text-emerald-600 shadow-xs border border-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            God-Tier Agentic Prompt
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Card: Prompt display */}
        <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${
                activePrompt === 'good' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}>
                {current.title}
              </span>
              <span className="text-xs font-mono text-slate-400">INPUT TO TERMINAL</span>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-200/60 font-mono text-xs bg-slate-950 text-slate-100 p-5 leading-relaxed min-h-[180px]">
              {activePrompt === 'good' ? (
                <div>
                  <span className="text-slate-400">claude /dev </span>
                  {current.prompt.split('\n').map((line, lidx) => {
                    // Check for highlights to underline or color code
                    return (
                      <span key={lidx} className="block mt-1">
                        {line.split(' ').map((word, widx) => {
                          const cleaned = word.replace(/[.,:()\-]/g, '');
                          const matches = prompts.good.highlights.some(h => h.toLowerCase().includes(cleaned.toLowerCase()) && cleaned.length > 2);
                          return (
                            <span 
                              key={widx} 
                              className={`mr-1 ${matches ? 'text-emerald-400 font-semibold border-b border-emerald-400/50 pb-0.5' : ''}`}
                            >
                              {word}
                            </span>
                          );
                        })}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <div>
                  <span className="text-slate-400">claude /dev </span>
                  <p className="mt-1 text-rose-300">{current.prompt}</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-[10px] font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span>Interactive Prompt Highlighting Enabled.</span>
          </div>
        </div>

        {/* Right Card: Critique & Analysis */}
        <div className={`md:col-span-5 p-6 rounded-2xl border flex flex-col justify-between gap-6 ${
          activePrompt === 'good' ? 'bg-emerald-50/40 border-emerald-100' : 'bg-rose-50/40 border-rose-100'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`p-1 rounded-lg ${activePrompt === 'good' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                {activePrompt === 'good' ? <Sparkles className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              </span>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide font-mono">
                {activePrompt === 'good' ? 'Structural Architecture' : 'Friction Critique'}
              </h3>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-sans font-light">
              {current.feedback}
            </p>
          </div>

          {activePrompt === 'good' && prompts.good.highlights && (
            <div className="space-y-3 pt-4 border-t border-emerald-200/40">
              <span className="text-[10px] font-mono uppercase font-bold text-emerald-800 block">
                Highlighted Anchors
              </span>
              <div className="flex flex-wrap gap-1.5">
                {prompts.good.highlights.map((h, hidx) => (
                  <span key={hidx} className="bg-white border border-emerald-200/50 text-emerald-800 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-lg shadow-2xs">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activePrompt === 'bad' && (
            <div className="bg-white border border-rose-200/50 p-4 rounded-xl shadow-2xs">
              <h4 className="text-xs font-bold text-rose-800 font-mono uppercase mb-1">Common Outcome</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Claude produces generic placeholders inside `src/components/MyComponent.tsx` and guesses styling configurations, resulting in compile-time layout breakages.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   6. DAILY WORKFLOWS SIMPLIFIED (Typewriter Terminal)
   ========================================== */
function TerminalSlide({ title, subtitle, terminalData }: { title: string; subtitle?: string; terminalData: TerminalCommand[] }) {
  const [activeCmdIdx, setActiveCmdIdx] = useState<number>(0);
  const [typedLine, setTypedLine] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showOutput, setShowOutput] = useState<boolean>(false);

  const currentData = terminalData[activeCmdIdx];

  // Run typewriter animation on change
  useEffect(() => {
    setIsTyping(true);
    setShowOutput(false);
    setTypedLine('');
    
    if (!currentData) return;

    let idx = 0;
    const fullText = currentData.command;
    const interval = setInterval(() => {
      setTypedLine((prev) => prev + fullText.charAt(idx));
      idx++;
      if (idx >= fullText.length) {
        clearInterval(interval);
        setIsTyping(false);
        // Delay output rendering
        setTimeout(() => {
          setShowOutput(true);
        }, 300);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [activeCmdIdx, currentData]);

  return (
    <div className="flex flex-col h-full px-6 md:px-12 py-4 max-w-6xl mx-auto justify-center select-none">
      <div className="mb-5">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Sidebar: Select commands */}
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-700 uppercase">
              <Cpu className="w-4 h-4 text-indigo-500" />
              Recipe Selector
            </div>

            <div className="flex flex-col gap-2.5">
              {terminalData.map((data, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (!isTyping) setActiveCmdIdx(idx);
                  }}
                  disabled={isTyping}
                  className={`text-left p-3 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                    activeCmdIdx === idx
                      ? 'bg-slate-900 border-slate-950 text-white shadow-sm font-semibold'
                      : 'bg-white border-slate-100 text-slate-700 hover:border-slate-300 disabled:opacity-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`w-2 h-2 rounded-full ${activeCmdIdx === idx ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                    <span className="font-mono text-xs truncate">{data.command.split(' ')[1]}</span>
                  </div>
                  <Play className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${activeCmdIdx === idx ? 'text-emerald-400' : 'text-slate-400'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Directory Explorer Mockup */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 font-mono text-[11px] text-slate-500 space-y-2">
            <div className="flex items-center gap-1.5 text-slate-700 font-semibold mb-1">
              <FolderOpen className="w-3.5 h-3.5 text-slate-500" />
              WORKSPACE EXPLORER
            </div>
            <div className="pl-2 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-700">
                <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
                <span>src/</span>
              </div>
              <div className="pl-4 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
                  <span className="text-[10px]">📄</span>
                  <span>App.tsx</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px]">📄</span>
                  <span className={currentData.fileModified !== 'None' ? 'text-indigo-600 font-bold' : ''}>
                    {currentData.fileModified === 'None' ? 'Search.tsx' : currentData.fileModified.split('/').pop()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Simulated Terminal / Visual file outcome */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          {/* Simulated UNIX Terminal */}
          <div className="bg-slate-950 border border-slate-900 rounded-2xl shadow-md p-5 flex flex-col justify-between font-mono text-xs text-slate-200 min-h-[220px]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-900 text-[10px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span>bash - claude - bash</span>
            </div>

            <div className="flex-1 space-y-2 pt-4 leading-relaxed min-h-[140px]">
              <div className="flex items-center gap-2">
                <span className="text-indigo-400">~/repo/masterclass</span>
                <span className="text-slate-500">$</span>
                <span>{typedLine}</span>
                {isTyping && <span className="w-2 h-4 bg-slate-400 animate-pulse inline-block align-middle" />}
              </div>

              {showOutput && currentData && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-1.5 text-slate-300 text-[11px] leading-relaxed"
                >
                  {currentData.output.map((outLine, oidx) => {
                    const isError = outLine.includes('✗');
                    const isSuccess = outLine.includes('✓') || outLine.includes('passed');
                    return (
                      <p 
                        key={oidx} 
                        className={isError ? 'text-rose-400' : isSuccess ? 'text-emerald-400' : 'text-slate-300'}
                      >
                        {outLine}
                      </p>
                    );
                  })}
                </motion.div>
              )}
            </div>
          </div>

          {/* Visual file modifications (Only if modified) */}
          {showOutput && currentData && currentData.fileModified !== 'None' && currentData.fileContent && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs space-y-2 font-mono text-xs"
            >
              <div className="flex items-center justify-between text-[10px] text-slate-400 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                  <span className="font-bold text-slate-700">FILE MODIFIED: {currentData.fileModified}</span>
                </div>
                <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-lg border border-emerald-100 font-bold uppercase tracking-wider text-[9px]">
                  Updated In-Place
                </span>
              </div>
              <pre className="text-[11px] text-slate-600 p-2.5 bg-slate-50 rounded-lg overflow-x-auto leading-normal">
                <code>{currentData.fileContent}</code>
              </pre>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   7. CTA / NEXT STEPS
   ========================================== */
function CtaSlide({ title, subtitle, ctaData }: { title: string; subtitle?: string; ctaData?: CtaData }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!ctaData) return null;

  return (
    <div className="flex flex-col h-full px-6 md:px-12 py-4 max-w-6xl mx-auto justify-center select-none">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Steps tracker */}
        <div className="md:col-span-7 space-y-4">
          {ctaData.steps.map((step, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex gap-4 items-start ${
                  isHovered 
                    ? 'bg-indigo-50/50 border-indigo-200 shadow-sm shadow-indigo-100/50 -translate-x-1' 
                    : 'bg-white border-slate-150'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 transition-all ${
                  isHovered ? 'bg-indigo-600 text-white shadow-xs' : 'bg-slate-100 text-slate-500'
                }`}>
                  {idx + 1}
                </div>
                <div className="space-y-0.5">
                  <h4 className={`text-sm font-bold ${isHovered ? 'text-indigo-950' : 'text-slate-800'}`}>
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Side: Visual launcher */}
        <div className="md:col-span-5 bg-gradient-to-tr from-slate-900 to-indigo-950 p-6 md:p-8 rounded-2xl text-white flex flex-col justify-between gap-6 relative overflow-hidden shadow-md min-h-[300px]">
          {/* Backdrop decorations */}
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-emerald-500/20 rounded-full blur-2xl" />
          
          <div className="space-y-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-display tracking-tight text-white">
              Launch Speed-of-Thought Workflows
            </h3>
            <p className="text-xs text-indigo-200/80 leading-relaxed font-sans font-light">
              Connect local configurations and transition your team sprints from static estimates to dynamic, automated file reviews.
            </p>
          </div>

          <div className="space-y-3 pt-6 relative z-10">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 rounded-xl text-xs tracking-wider uppercase font-mono shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
            >
              {ctaData.primaryBtnText}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold py-3 rounded-xl text-xs font-mono tracking-wide transition-all border border-white/10 cursor-pointer"
            >
              {ctaData.secondaryBtnText}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
