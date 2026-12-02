import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Menu, 
  Maximize2, 
  Layout, 
  Clock, 
  Layers, 
  ArrowLeft,
  Settings,
  Tv,
  ListCollapse
} from 'lucide-react';
import { Presentation } from '../types';
import SlideRenderer from './SlideRenderer';

interface PresenterProps {
  presentation: Presentation;
  onExit: () => void;
}

export default function Presenter({ presentation, onExit }: PresenterProps) {
  const [currentSlideIdx, setCurrentSlideIdx] = useState<number>(0);
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const slides = presentation.slides;
  const currentSlide = slides[currentSlideIdx];

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target instanceof Element ? e.target : null;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key === ' ' && target?.closest('button, a, [role="button"]')) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentSlideIdx(index => Math.min(index + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        e.preventDefault();
        setCurrentSlideIdx(index => Math.max(index - 1, 0));
      } else if (e.key === 'Escape') {
        onExit();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit, slides.length]);

  function nextSlide() {
    if (currentSlideIdx < slides.length - 1) {
      setCurrentSlideIdx(currentSlideIdx + 1);
    }
  }

  function prevSlide() {
    if (currentSlideIdx > 0) {
      setCurrentSlideIdx(currentSlideIdx - 1);
    }
  }

  // Handle slide select from drawer
  function selectSlide(idx: number) {
    setCurrentSlideIdx(idx);
    setShowDrawer(false);
  }

  // Toggle full screen in browser iframe safe way
  function toggleFullScreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }

  return (
    <div className="fixed inset-0 bg-[#f8fafc] z-50 flex flex-col h-full w-full select-none text-slate-800 overflow-hidden font-sans">
      
      {/* 1. TOP BAR PROGRESS & META */}
      <header className="h-16 border-b border-slate-200/60 bg-white/80 backdrop-blur-md px-6 flex items-center justify-between relative z-30">
        <div className="flex items-center gap-3">
          <button 
            onClick={onExit}
            aria-label="Exit to Dashboard"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer flex items-center gap-1 text-xs font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Exit to Dashboard</span>
          </button>
          <span className="text-slate-300">/</span>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-mono font-medium uppercase tracking-wider">Presenting</span>
            <span className="text-sm font-bold text-slate-800 max-w-[200px] md:max-w-md truncate">{presentation.title}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDrawer(!showDrawer)}
            className={`p-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-xs font-mono font-semibold ${
              showDrawer 
                ? 'bg-slate-900 text-white' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
            title="Slide Navigator"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">Slide Deck Map</span>
          </button>

          <button
            onClick={toggleFullScreen}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Fullscreen Mode"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          <button 
            onClick={onExit}
            className="p-2 rounded-lg bg-rose-50 border border-rose-100 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer ml-1"
            title="Close presentation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Animated Progress bar at bottom of header */}
        <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-slate-100">
          <motion.div 
            className="h-full bg-gradient-to-r from-emerald-500 to-indigo-600"
            initial={{ width: 0 }}
            animate={{ width: `${((currentSlideIdx + 1) / slides.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </header>

      {/* 2. MAIN CENTER STAGE */}
      <main className="flex-1 relative bg-[#f8fafc] overflow-hidden flex items-center justify-center p-4">
        
        {/* Slide Window Frame */}
        <div className="w-full h-full max-w-7xl max-h-[750px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <SlideRenderer slide={currentSlide} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ONSCREEN NAVIGATION OVERLAYS */}
        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-20 pointer-events-none">
          {/* Progress Indicator Dots */}
          <div className="bg-white/80 backdrop-blur-xs border border-slate-200/80 px-4 py-2.5 rounded-full flex items-center gap-2 pointer-events-auto shadow-xs">
            <span aria-live="polite" className="text-xs font-mono font-bold text-indigo-700 min-w-[32px] text-center">
              {currentSlideIdx + 1} / {slides.length}
            </span>
            <div className="flex gap-1">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Slide ${idx + 1}`}
                  aria-current={idx === currentSlideIdx ? 'step' : undefined}
                  onClick={() => selectSlide(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentSlideIdx 
                      ? 'w-4 bg-indigo-600' 
                      : 'bg-slate-250 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Next/Prev Floating Arrows */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={prevSlide}
              disabled={currentSlideIdx === 0}
              className="p-3 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:hover:text-slate-400 transition-all cursor-pointer shadow-xs hover:shadow-sm"
              title="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentSlideIdx === slides.length - 1}
              className="p-3 rounded-full border border-slate-200 bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-slate-900 transition-all cursor-pointer shadow-sm hover:shadow-md"
              title="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </main>

      {/* 3. SLIDE MAP DRAWER OVERLAY */}
      <AnimatePresence>
        {showDrawer && (
          <>
            {/* Backdrop lock */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDrawer(false)}
              className="fixed inset-0 bg-slate-950 z-40 cursor-pointer"
            />

            {/* Sidebar content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white border-l border-slate-200 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ListCollapse className="w-5 h-5 text-indigo-600" />
                  <span className="font-bold text-slate-900">Presentation Outline</span>
                </div>
                <button
                  onClick={() => setShowDrawer(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Slide List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2.5 no-scrollbar">
                {slides.map((slide, idx) => {
                  const isActive = currentSlideIdx === idx;
                  return (
                    <div
                      key={slide.id}
                      onClick={() => selectSlide(idx)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                        isActive
                          ? 'bg-indigo-50/50 border-indigo-200 shadow-xs'
                          : 'bg-slate-50 border-transparent hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono font-bold text-indigo-600">
                          SLIDE {idx + 1}
                        </span>
                        <span className="text-[10px] font-mono uppercase bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                          {slide.type}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{slide.title}</h4>
                      {slide.subtitle && (
                        <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{slide.subtitle}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Drawer details */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                  <span>Author</span>
                  <span className="font-semibold text-slate-800">{presentation.author}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                  <span>Duration</span>
                  <span className="font-semibold text-slate-800">{presentation.duration}</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
