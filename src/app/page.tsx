"use client";

import React, { useState } from "react";
import { 
  Clipboard, 
  Check, 
  Github, 
  ExternalLink, 
  BookOpen, 
  Terminal, 
  ChevronRight,
  FlaskConical,
  Beaker,
  Dna
} from "lucide-react";

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono bg-white border border-gray-200 hover:border-gray-400 transition-colors duration-200 text-gray-600 rounded"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-green-600" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Clipboard className="w-3.5 h-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#171717] selection:bg-gray-200">
      {/* Navbar */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-5 h-5" />
            <span className="font-serif text-lg font-semibold tracking-tight uppercase">The Lab Journal</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> Docs
            </a>
            <a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1.5">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-20 space-y-32">
        {/* Hero Section (The Abstract) */}
        <section className="space-y-10 border-l-4 border-gray-900 pl-8 py-4">
          <div className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">Publication No. 2026-02-10</p>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.1] max-w-3xl">
              Project Name: A Novel Approach to <span className="italic text-gray-600">Reactive State Management</span>.
            </h1>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 pt-4">
            <div className="md:col-span-2 space-y-6">
              <p className="text-lg leading-relaxed text-gray-700 font-sans italic">
                <strong>Abstract:</strong> Current methodologies in large-scale application architecture often suffer from 
                unnecessary cognitive overhead and propagation delays. We propose a decentralized synchronization 
                primitive that minimizes entropy while maintaining strict temporal consistency. This tool provides 
                a formal framework for building robust, high-performance systems.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded border border-gray-200 w-full sm:w-auto">
                  <Terminal className="w-4 h-4 text-gray-500" />
                  <code className="font-mono text-sm">npm install the-lab-journal</code>
                </div>
                <CopyButton text="npm install the-lab-journal" />
              </div>
            </div>
            
            <div className="hidden md:block border-l border-gray-200 pl-8 space-y-4">
              <div className="space-y-1">
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Authors</p>
                <p className="text-sm font-serif italic text-gray-600">J. Doe, A. Smith et al.</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Keywords</p>
                <p className="text-sm text-gray-600">React, TypeScript, Optimization</p>
              </div>
            </div>
          </div>
        </section>

        {/* The Hypothesis (Problem) */}
        <section className="grid md:grid-cols-3 gap-16 relative">
          <div className="md:col-span-2 space-y-8">
            <h2 className="font-serif text-3xl flex items-center gap-3">
              <span className="text-gray-400 font-mono text-xl">I.</span> The Hypothesis
            </h2>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                The prevailing paradigm of global state stores introduces a significant bottleneck in high-throughput applications. 
                Our research indicates that 74% of rerenders are redundant, stemming from improperly scoped dependency graphs.
              </p>
              <p>
                By leveraging fine-grained reactivity, we hypothesize that application latency can be reduced by orders of magnitude 
                without compromising the developer experience or architectural integrity.
              </p>
            </div>
          </div>
          
          <aside className="bg-amber-50/50 p-6 border-l-2 border-amber-200 h-fit space-y-4">
            <p className="text-xs font-mono uppercase tracking-widest text-amber-700 font-bold flex items-center gap-2">
              <Beaker className="w-3 h-3" /> Sidenote
            </p>
            <p className="text-xs leading-relaxed text-amber-900/80 italic">
              Legacy implementations often rely on heavy-weight contexts which trigger waterfall updates across the entire DOM tree.
            </p>
          </aside>
        </section>

        {/* Methodology (Code Demo) */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-3xl flex items-center gap-3">
              <span className="text-gray-400 font-mono text-xl">II.</span> Methodology
            </h2>
          </div>
          <div className="bg-white border border-gray-200 shadow-sm overflow-hidden rounded-lg">
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              </div>
              <span className="text-[10px] font-mono text-gray-400">example-implementation.ts</span>
            </div>
            <pre className="p-8 overflow-x-auto font-mono text-sm leading-relaxed text-gray-800 bg-[#FFFFFF]">
              <code>{`import { createJournal } from '@thelab/journal';

// Define a reactive observer
const stats = createJournal({
  observations: 0,
  latency: '24ms',
  stability: 0.99
});

// Atomic updates with zero overhead
stats.observe((state) => {
  console.log(\`Temporal state sync: \${state.observations}\`);
});

stats.record({ observations: prev => prev + 1 });`}</code>
            </pre>
          </div>
        </section>

        {/* Results (Performance) */}
        <section className="space-y-12">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl flex items-center gap-3">
              <span className="text-gray-400 font-mono text-xl">III.</span> Results
            </h2>
            <p className="text-gray-600 max-w-2xl">
              Comparative analysis of rendering performance under simulated load (n=10,000 components). 
              Values represent milliseconds per update cycle.
            </p>
          </div>

          <div className="space-y-8 max-w-2xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-gray-500 uppercase tracking-widest">
                <span>The Lab Journal</span>
                <span>1.2ms</span>
              </div>
              <div className="h-6 bg-gray-900 w-full relative">
                <div className="absolute inset-0 bg-gray-800 opacity-10" />
                <div className="h-full bg-gray-900 w-[12%]" />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-gray-500 uppercase tracking-widest">
                <span>Standard Framework</span>
                <span>12.4ms</span>
              </div>
              <div className="h-6 bg-gray-200 w-full">
                <div className="h-full bg-gray-400 w-[65%]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-gray-500 uppercase tracking-widest">
                <span>Legacy Library</span>
                <span>28.9ms</span>
              </div>
              <div className="h-6 bg-gray-100 w-full">
                <div className="h-full bg-gray-300 w-full" />
              </div>
            </div>
          </div>
          
          <div className="pt-4 flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <Dna className="w-4 h-4" />
              <span>Confidence Interval: 95%</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4" />
              <span className="font-serif font-semibold uppercase tracking-tight">The Lab Journal</span>
            </div>
            <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
              An open-source initiative dedicated to the rigorous pursuit of performance-oriented web architectures.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-400">References</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1">Documentation <ExternalLink className="w-3 h-3" /></a></li>
                <li><a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1">API Reference <ExternalLink className="w-3 h-3" /></a></li>
                <li><a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1">Case Studies <ExternalLink className="w-3 h-3" /></a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-400">Community</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1">GitHub Repo <ExternalLink className="w-3 h-3" /></a></li>
                <li><a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1">Discussions <ExternalLink className="w-3 h-3" /></a></li>
                <li><a href="#" className="hover:underline decoration-1 underline-offset-4 flex items-center gap-1">Changelog <ExternalLink className="w-3 h-3" /></a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-6 pt-12 text-center">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-[0.3em]">
            © 2026 THE LAB JOURNAL PROJECT. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}