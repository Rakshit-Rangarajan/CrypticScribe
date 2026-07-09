import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Plus, 
  Folder, 
  Folders, 
  Upload, 
  Sparkles, 
  Clock, 
  User, 
  Code, 
  Play, 
  Download, 
  Trash2, 
  Cpu, 
  CheckCircle, 
  Database, 
  FileJson,
  X,
  AlertCircle
} from 'lucide-react';
import { Presentation } from '../types';

interface DashboardProps {
  presentations: Presentation[];
  onSelect: (presentation: Presentation) => void;
  onAddPresentation: (newPres: Presentation) => void;
  onDeletePresentation: (id: string) => void;
}

export default function Dashboard({ 
  presentations, 
  onSelect, 
  onAddPresentation, 
  onDeletePresentation 
}: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFolder, setSelectedFolder] = useState<string>('All');
  const [showCreator, setShowCreator] = useState<boolean>(false);
  
  // Custom creator form fields
  const [formTitle, setFormTitle] = useState<string>('');
  const [formSubtitle, setFormSubtitle] = useState<string>('');
  const [formAuthor, setFormAuthor] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('Developer Productivity');
  const [formDuration, setFormDuration] = useState<string>('12 min');
  const [rawJson, setRawJson] = useState<string>('');
  const [jsonError, setJsonError] = useState<string | null>(null);

  // List of computed folder categories
  const folders = ['All', 'Developer Productivity', 'Agile Methodology', 'Custom Uploads'];

  // Filter presentations
  const filteredPresentations = presentations.filter((pres) => {
    const matchesSearch = 
      pres.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      pres.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pres.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    if (selectedFolder === 'All') return matchesSearch;
    if (selectedFolder === 'Custom Uploads') {
      // In our code state, let's flag custom ones, or assume any category other than standard
      return matchesSearch && pres.id.startsWith('custom-');
    }
    return matchesSearch && pres.category === selectedFolder;
  });

  // Handle direct custom upload pasting
  function handleImportJson() {
    setJsonError(null);
    try {
      if (!rawJson.trim()) {
        setJsonError("Please paste a valid JSON schema to import.");
        return;
      }
      const parsed = JSON.parse(rawJson);
      if (!parsed.title || !parsed.slides || !Array.isArray(parsed.slides)) {
        setJsonError("Validation failed: JSON must contain 'title' and a 'slides' array.");
        return;
      }

      const cleanPres: Presentation = {
        id: `custom-${Date.now()}`,
        title: parsed.title,
        subtitle: parsed.subtitle || "Custom Loaded Presentation Workspace",
        author: parsed.author || "Self Registered",
        role: parsed.role || "Developer Advocate",
        duration: parsed.duration || "10 min",
        category: parsed.category || "Custom Uploads",
        tags: parsed.tags || ["Custom", "JSON Load"],
        lastModified: "Just now",
        slideCount: parsed.slides.length,
        slides: parsed.slides
      };

      onAddPresentation(cleanPres);
      setShowCreator(false);
      setRawJson('');
      setSelectedFolder('Custom Uploads');
    } catch (err: any) {
      setJsonError(`Invalid JSON Syntax: ${err.message}`);
    }
  }

  // Prepopulate form generator to help coworkers
  function prepopulateTemplate() {
    const sample = {
      title: "Mastering CLI Utilities",
      subtitle: "Accelerate keyboard shortcuts and commands in terminal-centric workspaces",
      author: "Adoption Lead",
      role: "Platform Engineer",
      duration: "8 min",
      category: "Developer Productivity",
      tags: ["CLI", "Efficiency", "Custom"],
      slides: [
        {
          id: "cs-1",
          type: "hero",
          title: "Mastering CLI Utilities",
          subtitle: "How to automate custom recipes and bypass web GUI context fatigue."
        },
        {
          id: "cs-2",
          type: "features",
          title: "Speed Optimization Checklist",
          subtitle: "Essential local environments and setups",
          features: [
            { icon: "Terminal", title: "Shell Aliases", description: "Map 'cc' directly to 'claude' command blocks to shave seconds off prompts." },
            { icon: "FolderOpen", title: "Context Rules", description: "Declare global directory constraints inside local workspaces." },
            { icon: "GitBranch", title: "Pre-commit Mocks", description: "Automate syntax checking before pushes are registered." }
          ]
        },
        {
          id: "cs-3",
          type: "cta",
          title: "Get Productive Today",
          subtitle: "Three rules to optimize focus times",
          ctaData: {
            primaryBtnText: "Launch Checklist",
            secondaryBtnText: "Explore Documentation",
            steps: [
              { title: "Register Shell Aliases", description: "Add alias cc=claude into your local profile configurations." },
              { title: "Define Boundary Files", description: "Add exclusions in project configurations." }
            ]
          }
        }
      ]
    };
    setRawJson(JSON.stringify(sample, null, 2));
    setJsonError(null);
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden select-none bg-[#f8fafc] text-slate-800">
      
      {/* SIDEBAR: Slide Folders Navigator */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-200/60 bg-white p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900 font-display">Claude Presenter</h1>
              <span className="text-[9px] font-mono font-bold tracking-wider text-emerald-600 uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                Mastery Platform
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1 px-1">
              Folders Directory
            </span>
            <div className="space-y-1">
              {folders.map((folder) => {
                const isSelected = selectedFolder === folder;
                return (
                  <button
                    key={folder}
                    onClick={() => setSelectedFolder(folder)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all cursor-pointer group ${
                      isSelected 
                        ? 'bg-slate-900 text-white shadow-xs' 
                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {folder === 'All' ? (
                        <Folders className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`} />
                      ) : (
                        <Folder className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-600'}`} />
                      )}
                      <span className="truncate">{folder}</span>
                    </div>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isSelected ? 'bg-white/10 text-emerald-400' : 'bg-slate-100 text-slate-450'
                    }`}>
                      {folder === 'All' 
                        ? presentations.length 
                        : folder === 'Custom Uploads'
                          ? presentations.filter(p => p.id.startsWith('custom-')).length
                          : presentations.filter(p => p.category === folder).length
                      }
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom instructions bar */}
        <div className="hidden md:block p-3.5 bg-slate-50 border border-slate-150/60 rounded-xl space-y-1">
          <span className="text-[9px] font-mono uppercase tracking-wider text-indigo-700 font-bold block">
            💡 PRO TIP
          </span>
          <p className="text-[11px] text-slate-500 leading-normal">
            Click "Custom Uploads" folder to isolate presentations loaded dynamically from local JSON layouts.
          </p>
        </div>
      </aside>

      {/* MAIN CONTAINER: Workspace, search, library, actions */}
      <main className="flex-1 flex flex-col h-full overflow-hidden p-6 md:p-8 space-y-6">
        
        {/* Top Header Row with dynamic corporate metrics */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold font-display tracking-tight text-slate-900">
              Department Presentations
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Teach coworkers how to leverage agentic utilities for 10x code delivery.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            {/* Search Bar */}
            <div className="relative w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search files, branches or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xs transition-all"
              />
            </div>

            {/* Create presentation button */}
            <button
              onClick={() => setShowCreator(true)}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-mono tracking-wide flex items-center gap-1.5 transition-all cursor-pointer shadow-sm shadow-indigo-600/10 hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Import Presentation</span>
            </button>
          </div>
        </div>

        {/* METRICS WIDGET BANNER */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="p-2 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase font-medium tracking-wider">Teammates Trained</span>
            <p className="text-xl font-bold text-slate-900 font-display">42 Developers</p>
            <span className="text-[10px] text-emerald-600 font-mono flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" /> Core enablement active
            </span>
          </div>
          <div className="p-2 space-y-1 border-l border-slate-100">
            <span className="text-[10px] font-mono text-slate-400 uppercase font-medium tracking-wider">Average Focus Saved</span>
            <p className="text-xl font-bold text-slate-900 font-display">35% Saved</p>
            <span className="text-[10px] text-indigo-600 font-mono">Based on Q2 logs</span>
          </div>
          <div className="p-2 space-y-1 border-l border-slate-100">
            <span className="text-[10px] font-mono text-slate-400 uppercase font-medium tracking-wider">Library Size</span>
            <p className="text-xl font-bold text-slate-900 font-display">{presentations.length} Decks</p>
            <span className="text-[10px] text-slate-500 font-mono">Structured folders loaded</span>
          </div>
          <div className="p-2 space-y-1 border-l border-slate-100 font-sans">
            <span className="text-[10px] font-mono text-slate-400 uppercase font-medium tracking-wider">Deployment Status</span>
            <p className="text-xl font-bold text-emerald-600 font-display flex items-center gap-1.5">
              <span>Stable</span>
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
            </p>
            <span className="text-[10px] text-slate-500 font-mono">Vite Hot Module Ready</span>
          </div>
        </div>

        {/* PRESENTATION CARDS GRID */}
        <div className="flex-1 overflow-y-auto pr-1 no-scrollbar min-h-0">
          {filteredPresentations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
              {filteredPresentations.map((pres) => (
                <motion.div
                  key={pres.id}
                  layoutId={pres.id}
                  className="group relative bg-white rounded-2xl border border-slate-200/85 p-6 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-0.5"
                >
                  {/* Decorative corner tag glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <span className="bg-slate-100 text-slate-700 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full border border-slate-200/40 uppercase tracking-wide">
                        {pres.category}
                      </span>
                      
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-[11px] font-mono text-slate-400 font-semibold">{pres.duration}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-900 transition-colors duration-300 font-display leading-snug">
                        {pres.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {pres.subtitle}
                      </p>
                    </div>

                    {/* Metadata chips */}
                    <div className="flex flex-wrap gap-1">
                      {pres.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="bg-indigo-50/40 border border-indigo-100/40 text-indigo-800 font-mono text-[9px] font-semibold px-2 py-0.5 rounded-lg shadow-3xs">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between gap-3 relative z-10">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-800 truncate">{pres.author}</p>
                        <p className="text-[9px] text-slate-400 font-mono truncate">{pres.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Delete option if custom presentation */}
                      {pres.id.startsWith('custom-') && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeletePresentation(pres.id);
                          }}
                          className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                          title="Delete Deck"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}

                      {/* Launch presenter button */}
                      <button
                        onClick={() => onSelect(pres)}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold font-mono tracking-wide flex items-center gap-1 shadow-sm transition-all cursor-pointer hover:shadow-md"
                      >
                        <Play className="w-3 h-3 text-emerald-400 fill-emerald-400 animate-pulse" />
                        <span>Present</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-200/60 p-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-6 h-6 animate-pulse" />
              </div>
              <div className="max-w-sm mx-auto space-y-1">
                <h3 className="text-sm font-bold text-slate-800">No presentations found</h3>
                <p className="text-xs text-slate-500 leading-normal">
                  No slides match your active directory search filters. Click "Import Presentation" to load or drag in raw JSON decks.
                </p>
              </div>
              <button 
                onClick={() => setSearchQuery('')}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Clear Search Query
              </button>
            </div>
          )}
        </div>
      </main>

      {/* CREATOR PANEL OVERLAY */}
      <AnimatePresence>
        {showCreator && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreator(false)}
              className="fixed inset-0 bg-slate-950 z-40 cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed inset-x-4 md:inset-x-auto md:right-12 md:left-auto top-12 bottom-12 w-full max-w-xl bg-white border border-slate-200 z-50 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileJson className="w-5 h-5 text-indigo-600 animate-pulse" />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Dynamic Presentation Loader</h3>
                    <p className="text-[10px] text-slate-500">Inject raw JSON presentation file schemas</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCreator(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form Scroll Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
                
                {/* Visual Guidelines */}
                <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-700 font-bold block">
                    Dynamic Loader Blueprint
                  </span>
                  <p className="text-[11px] text-slate-600 leading-normal">
                    Pasting custom presentations lets coworkers dynamically test slide outputs, flowcharts, SVG velocity curves, or typewriter shell recipes instantly.
                  </p>
                  <button
                    onClick={prepopulateTemplate}
                    className="text-[10px] font-mono text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 underline"
                  >
                    Load Sample CLI Template Code
                  </button>
                </div>

                {/* Text area for raw json */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 font-mono uppercase tracking-wide block">
                    Paste Presentation Schema (JSON Format)
                  </label>
                  <textarea
                    rows={12}
                    value={rawJson}
                    onChange={(e) => setRawJson(e.target.value)}
                    placeholder="Enter presentation JSON blueprint structure..."
                    className="w-full p-3.5 bg-slate-950 text-slate-100 rounded-xl border border-slate-800 font-mono text-[11px] leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                {jsonError && (
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-mono flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{jsonError}</span>
                  </div>
                )}
              </div>

              {/* Action bar */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  onClick={() => setShowCreator(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleImportJson}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-mono tracking-wider uppercase shadow-xs cursor-pointer"
                >
                  Inject Presentation
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
