/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Presenter from './components/Presenter';
import { Presentation } from './types';
import { importDeck } from './deckImport';

// Default preloaded Presentations to guarantee instant offline loading and avoid fetch race conditions
const DEFAULT_CLAUDE_MASTERY: Presentation = {
  id: "claude-code-mastery",
  title: "Engineering at the Speed of Thought: Mastering Claude Code",
  subtitle: "Simplifying daily workflows and maximizing AI output quality.",
  author: "Engineering Enablement Team",
  role: "Staff Developer Relations",
  duration: "15 min",
  category: "Developer Productivity",
  tags: ["AI Tools", "Terminal", "Workflows", "Claude Code"],
  lastModified: "July 2026",
  slideCount: 7,
  slides: [
    {
      id: "slide-1",
      type: "hero",
      title: "Engineering at the Speed of Thought: Mastering Claude Code",
      subtitle: "Simplifying daily workflows and maximizing AI output quality across the organization."
    },
    {
      id: "slide-2",
      type: "problem",
      title: "The Core Problem: Context & Friction",
      subtitle: "How traditional developer tool loops fragment focus and slow down delivery velocity."
    },
    {
      id: "slide-3",
      type: "features",
      title: "What is Claude Code? (The Paradigm Shift)",
      subtitle: "Moving from visual text-assistants to a terminal-native, action-oriented agentic partner.",
      features: [
        {
          icon: "Terminal",
          title: "Terminal-Native Integration",
          description: "No web tabs, no copy-pasting. Claude runs inside your development environment, aware of your active terminal state and git branch."
        },
        {
          icon: "FolderOpen",
          title: "Agentic File System Access",
          description: "Claude doesn't just suggest lines; it can search, create, and refactor complete directories. Give high-level goals, and let it execute."
        },
        {
          icon: "GitBranch",
          title: "Git & Tool Alignment",
          description: "Inspect changes, run build scripts, or auto-generate complete git commit messages matching the project's exact contribution guidelines."
        }
      ]
    },
    {
      id: "slide-4",
      type: "charts",
      title: "Real-World ROI: Focus & Velocity",
      subtitle: "Office-wide adoption statistics showing measurable improvements in delivery cycles and deep focus hours.",
      demographics: [
        { level: "Junior Engineers", timeSaved: 40, label: "Time Saved" },
        { level: "Mid-level Engineers", timeSaved: 30, label: "Time Saved" },
        { level: "Senior Staff", timeSaved: 15, label: "Focus Gained" }
      ],
      velocityData: [
        { week: 1, traditional: 100, claudeCode: 100 },
        { week: 2, traditional: 105, claudeCode: 115 },
        { week: 4, traditional: 110, claudeCode: 135 },
        { week: 6, traditional: 112, claudeCode: 160 },
        { week: 8, traditional: 115, claudeCode: 190 },
        { week: 10, traditional: 118, claudeCode: 215 },
        { week: 12, traditional: 120, claudeCode: 240 }
      ]
    },
    {
      id: "slide-5",
      type: "prompt-toggle",
      title: "The Anatomy of a Perfect Prompt",
      subtitle: "Understanding how framing, role, context, and explicit rules make the difference between AI hallucination and production-grade code.",
      prompts: {
        bad: {
          title: "The Casual Standard Prompt",
          prompt: "Write a fast React table that shows a list of users, with search filtering and sorting. Use tailwind.",
          feedback: "Ambiguous requirements. Claude will guess the data structure, create placeholder state, and write generic components without considering performance, custom styling variables, or error-handling limits."
        },
        good: {
          title: "The God-Tier Agentic Prompt",
          prompt: "Act as a Senior Frontend Architect. Implement a React 18 UserTable component. Read 'types/user.ts' first to match our TypeScript schema. Constraints:\n- Use absolute imports (@/components)\n- Implement pagination in-memory\n- Add full typescript types for table sorting state\n- Style with custom slate-900 border lines\n- Avoid inline styles; use Tailwind ONLY\n- Do not rewrite existing user services.",
          feedback: "Outstanding prompt design! Specifying the Role sets professional standards, providing concrete Constraints prevents architectural deviations, and Referencing existing files enforces strict coherence.",
          highlights: ["Senior Frontend Architect", "types/user.ts", "Pagination in-memory", "Tailwind ONLY"]
        }
      }
    },
    {
      id: "slide-6",
      type: "terminal",
      title: "Daily Workflows Simplified",
      subtitle: "Interactive sandbox demonstrating high-frequency terminal tasks handled directly in place.",
      terminalData: [
        {
          command: "claude /explain src/App.tsx",
          output: [
            "[Claude Code v1.2.0]",
            " Analyzing /src/App.tsx...",
            " Found 1 central layout component using React 19.",
            " This file mounts our Presenter and Dashboard components.",
            " No side effects detected. It is highly optimized with clean imports."
          ],
          fileModified: "None"
        },
        {
          command: "claude /dev \"Implement a search bar with clear button\"",
          output: [
            " Working on src/components/Search.tsx...",
            " Searching files...",
            " Created /src/components/Search.tsx with input field and clear icon.",
            " Integrated standard SVG icons from lucide-react.",
            " Running local tests...",
            " ✓ Search.test.tsx passed!"
          ],
          fileModified: "src/components/Search.tsx",
          "fileContent": "export default function Search({ query, setQuery }) {\n  return (\n    <div className=\"relative\">\n      <input value={query} onChange={e => setQuery(e.target.value)} className=\"px-4 py-2 bg-slate-100 rounded-lg w-full\" />\n      {query && <button onClick={() => setQuery('')} className=\"absolute right-3 top-3 text-slate-400\">×</button>}\n    </div>\n  );\n}"
        },
        {
          command: "claude /bug \"Fixing navigation alignment and state lagging\"",
          output: [
            " Examining state triggers in src/components/Dashboard.tsx...",
            " Found race condition in presentation loader useEffect hook.",
            " Added memoized dependency array and cancellation token.",
            " ✓ State is now synchronized. Lagging completely resolved."
          ],
          fileModified: "src/components/Dashboard.tsx",
          "fileContent": "// State bug fix applied:\nuseEffect(() => {\n  let active = true;\n  fetch(url).then(res => res.json()).then(data => {\n    if (active) setPresentation(data);\n  });\n  return () => { active = false; };\n}, [url]);"
        }
      ]
    },
    {
      id: "slide-7",
      type: "cta",
      title: "Next Steps: Accelerate Your Code",
      subtitle: "Transitioning your team to speed-of-thought development with structured adoption.",
      ctaData: {
        primaryBtnText: "Access Enablement Workspace",
        secondaryBtnText: "Read Docs & CLI Cheatsheet",
        steps: [
          {
            title: "1. Local CLI Onboarding",
            "description": "Install Claude CLI locally. Link with your corporate enterprise security token."
          },
          {
            title: "2. Join the Slack Channel",
            "description": "Collaborate in #eng-claude-mastery to exchange custom system recipes and prompts."
          },
          {
            title: "3. Pair Sprints Weekly",
            "description": "Organize 1-hour co-working blocks to write complex refactoring goals side-by-side with Claude."
          }
        ]
      }
    }
  ]
};

const DEFAULT_AGILE_SPRINTS: Presentation = {
  id: "ai-driven-sprints",
  title: "AI-Driven Agile Sprints: Shipping Features 10x Faster",
  subtitle: "Reimagining story point estimates and PR cycles using Agentic AI.",
  author: "Agile Center of Excellence",
  role: "Agile Coach",
  duration: "10 min",
  category: "Agile Methodology",
  tags: ["Sprints", "Agile", "PR Review", "Delivery"],
  lastModified: "June 2026",
  slideCount: 4,
  slides: [
    {
      id: "slide-1",
      type: "hero",
      title: "AI-Driven Agile Sprints: Shipping Features 10x Faster",
      subtitle: "How to plan, review, and ship complex sprint deliverables using automated codebase agents."
    },
    {
      id: "slide-2",
      type: "features",
      title: "Realigning Story Point Estimations",
      subtitle: "How AI tools compress complex tasks, reducing boilerplate from days to minutes.",
      features: [
        {
          icon: "Gauge",
          title: "Estimate Adjustments",
          description: "Adjust boilerplate tasks from 3 story points down to 1, focusing human review on architectural guardrails and critical security vectors."
        },
        {
          icon: "FileCheck",
          title: "Automated Unit Tests",
          description: "Instruct AI agents to generate standard unit test mocks alongside code changes. Keep test coverage at 100% effortlessly."
        },
        {
          icon: "Sparkles",
          title: "Smart PR Drafts",
          description: "Generate comprehensive PR descriptions highlighting specific changes, architectural dependencies, and manual testing checklists."
        }
      ]
    },
    {
      id: "slide-3",
      type: "prompt-toggle",
      title: "Sprint Task Prompts That Deliver",
      subtitle: "Guidelines for framing sprint task definitions so Claude Code can implement them right first time.",
      prompts: {
        bad: {
          title: "Vague Sprint Ticket",
          prompt: "Create an automated report generator that emails users a weekly summary of their account statistics.",
          feedback: "Fails to specify trigger times, database schemas, email server proxies, attachment formats, or logging. Claude will write generic mockups that do not run."
        },
        good: {
          title: "Agentic Sprint Instructions",
          prompt: "Implement a node script in 'scripts/weeklyReport.ts'. Requirements:\n1. Pull metrics from Firestore using 'db/metrics.ts'\n2. Aggregate points earned, active hours, and completed tasks\n3. Use SendGrid SDK (using standard env key SENDGRID_API_KEY) to dispatch an HTML report\n4. Write execution success logs into 'logs/reports.log'\n5. Run locally to verify no uncaught errors.",
          feedback: "Outstanding specification! Directing files to read/write, listing precise parameters, and specifying standard environment setups guarantee direct compilation.",
          highlights: ["scripts/weeklyReport.ts", "SendGrid SDK", "logs/reports.log", "db/metrics.ts"]
        }
      }
    },
    {
      id: "slide-4",
      type: "cta",
      title: "Revamp Your Sprint Lifecycle",
      subtitle: "Get started with AI-driven agile templates.",
      ctaData: {
        primaryBtnText: "Import Sprint Templates",
        secondaryBtnText: "View Story Estimation Guide",
        steps: [
          {
            title: "1. Set Up CLI Integrations",
            description: "Incorporate AI CLI commands inside standard git pre-commit hooks to automate styling audits."
          },
          {
            title: "2. Update Story Point Estimates",
            description: "Align with your Product Managers to reset baseline story points for boilerplate feature sets."
          },
          {
            title: "3. Launch Weekly Sprints",
            description: "Host live pairing workshops during retro or planning to review code created in real-time."
          }
        ]
      }
    }
  ]
};

export default function App() {
  const [presentations, setPresentations] = useState<Presentation[]>([
    DEFAULT_CLAUDE_MASTERY,
    DEFAULT_AGILE_SPRINTS
  ]);
  const [activePresentation, setActivePresentation] = useState<Presentation | null>(null);

  // Load custom uploads from localStorage on initial render
  useEffect(() => {
    try {
      const saved = localStorage.getItem('custom-presentations');
      if (saved) {
        const stored: unknown = JSON.parse(saved);
        if (Array.isArray(stored)) {
          const customDecks = stored.flatMap((deck, index) => {
            const id = typeof deck?.id === 'string' && deck.id.startsWith('custom-') ? deck.id : `custom-recovered-${index}`;
            try { return [importDeck(deck, id)]; } catch { return []; }
          });
          // Merge custom decks with our hardcoded static default ones
          setPresentations(prev => {
            const filteredPrev = prev.filter(p => !p.id.startsWith('custom-'));
            return [...filteredPrev, ...customDecks];
          });
        }
      }
    } catch (err) {
      console.error("Failed to parse custom presentations from localStorage:", err);
    }
  }, []);

  // Add new presentation and save to localStorage
  const handleAddPresentation = (newPres: Presentation) => {
    setPresentations(prev => {
      const updated = [...prev, newPres];
      // Save only custom-created ones to local storage to avoid duplicating defaults
      const customsOnly = updated.filter(p => p.id.startsWith('custom-'));
      localStorage.setItem('custom-presentations', JSON.stringify(customsOnly));
      return updated;
    });
  };

  // Delete custom presentation from state and localStorage
  const handleDeletePresentation = (id: string) => {
    setPresentations(prev => {
      const updated = prev.filter(p => p.id !== id);
      const customsOnly = updated.filter(p => p.id.startsWith('custom-'));
      localStorage.setItem('custom-presentations', JSON.stringify(customsOnly));
      return updated;
    });
  };

  return (
    <div className="w-full h-full bg-[#f8fafc] text-slate-800">
      {activePresentation ? (
        <Presenter 
          presentation={activePresentation} 
          onExit={() => setActivePresentation(null)} 
        />
      ) : (
        <Dashboard 
          presentations={presentations}
          onSelect={(pres) => setActivePresentation(pres)}
          onAddPresentation={handleAddPresentation}
          onDeletePresentation={handleDeletePresentation}
        />
      )}
    </div>
  );
}
