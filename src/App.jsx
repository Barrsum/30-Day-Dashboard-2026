import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, LayoutGrid, List, ArrowUp } from 'lucide-react';
import { projects2025, projects2026 } from './data/projects';

// Custom Icons
const GithubIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);
const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

// Fallback Image Handler
const getImg = (id, year) => `https://picsum.photos/seed/rambapat${id}${year}/800/600`;

// Glowing Link Component
const GlowingLink = ({ href, children }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noreferrer"
    className="text-[#ccff00] underline decoration-[#ccff00]/40 hover:decoration-[#ccff00] underline-offset-4 drop-shadow-[0_0_12px_rgba(204,255,0,0.6)] font-bold transition-all duration-300 mx-1"
  >
    {children}
  </a>
);

export default function App() {
  const[year, setYear] = useState(2026);
  const[viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' (1 to 30) or 'desc' (30 to 1)
  
  const rawProjects = year === 2026 ? projects2026 : projects2025;
  const projects = [...rawProjects].sort((a, b) => {
    return sortOrder === 'asc' ? a.day - b.day : b.day - a.day;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white font-['Inter',sans-serif] flex flex-col relative overflow-x-hidden selection:bg-[#ccff00] selection:text-black">
      
      {/* Background Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none z-0"></div>

      {/* ==========================================
          GLOBAL HEADER
      ========================================== */}
      <header className="w-full py-4 px-6 md:px-12 flex justify-between items-center z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-md sticky top-0">
        <div className="flex flex-col">
          <h1 className="font-display text-lg md:text-xl font-bold tracking-[0.2em] uppercase leading-none font-['Space_Grotesk',sans-serif]">
            30 Days Dashboard
          </h1>
          <span className="text-[10px] md:text-xs opacity-60 tracking-widest uppercase mt-1">
            Made by Ram Bapat
          </span>
        </div>
        <div className="flex gap-4 opacity-70">
          <a href="https://github.com/Barrsum/30-Day-Dashboard-2026.git" target="_blank" rel="noreferrer" className="hover:opacity-100 hover:scale-110 transition-all"><GithubIcon size={20} /></a>
          <a href="https://www.linkedin.com/in/ram-bapat-barrsum-diamos/" target="_blank" rel="noreferrer" className="hover:opacity-100 hover:scale-110 transition-all"><LinkedinIcon size={20} /></a>
        </div>
      </header>

      {/* ==========================================
          MAIN CONTENT AREA
      ========================================== */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-12 relative z-10 pb-24">
        
        {/* HERO SECTION */}
        <section className="text-center flex flex-col items-center pt-16 pb-12 md:pt-24 md:pb-20 border-b border-white/10">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold uppercase tracking-tighter mb-8 font-['Space_Grotesk',sans-serif] leading-tight">
            30 Days Dashboard <span className="text-[#ccff00]">2026</span>
          </h1>
          
          <p className="text-sm md:text-lg leading-relaxed mb-10 max-w-4xl opacity-90 text-center text-white/80">
            Welcome to the ultimate developer archive. 
            <GlowingLink href="https://www.linkedin.com/posts/ram-bapat-barrsum-diamos_vibecoding-ai-machinelearning-activity-7312839191153860608-wQ8y">
              Last year, I took on a challenge
            </GlowingLink> 
            that completely changed my trajectory: building and launching one complete project every single day for 30 days straight. It was a massive success.
            <br/><br/>
            This year, I returned to continue the legacy. I successfully completed the 
            <GlowingLink href="https://www.linkedin.com/posts/ram-bapat-barrsum-diamos_vibecoding-30daysofcode-buildinpublic-activity-7444713264380493824-ETU2">
              30 Days of Vibe Coding 2026 challenge
            </GlowingLink> 
            for a second time. 30 days, 30 full projects, maintaining a 100% success rate. Utilizing AI as my creative partner for rapid ideation, implementation, and debugging.
            <br/><br/>
            This dashboard showcases the culmination of these intense, consecutive April challenges. Explore the diverse collection of 60 total projects below. All are entirely open-source.
            <br/><br/>
            - By Ram Bapat -
          </p>

          <a href="https://www.linkedin.com/in/ram-bapat-barrsum-diamos/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-[#ccff00] text-black font-['Space_Grotesk',sans-serif] transition-all hover:scale-105 font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(204,255,0,0.3)]">
            <LinkedinIcon size={18} /> Connect on LinkedIn
          </a>
        </section>

        {/* CONTROLS (Year, Sort & View Mode) */}
        <section className="flex flex-col md:flex-row justify-between items-center py-6 gap-6 sticky top-[73px] z-40 bg-[#050505]/95 backdrop-blur-xl border-b border-white/5">
          
          <div className="flex bg-white/5 border border-white/10 p-1 rounded-lg w-full md:w-auto">
            {[2026, 2025].map(y => (
              <button key={y} onClick={() => setYear(y)} className={`flex-1 md:w-32 py-2 font-['Space_Grotesk',sans-serif] text-lg font-bold transition-all duration-300 rounded-md ${year === y ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white'}`}>
                {y}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button 
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')} 
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all text-white/60 font-['Space_Grotesk',sans-serif] font-bold text-sm uppercase tracking-wider"
              title="Reverse Order"
            >
              <span className="hidden md:inline">{sortOrder === 'asc' ? 'Day 1 → 30' : 'Day 30 → 1'}</span>
              <span className="md:hidden">Sort</span>
              <motion.div animate={{ rotate: sortOrder === 'asc' ? 0 : 180 }} transition={{ duration: 0.4, ease: "easeInOut" }}>
                <ArrowUp size={16} />
              </motion.div>
            </button>

            <div className="flex bg-white/5 border border-white/10 p-1 rounded-lg">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}>
                <LayoutGrid size={18} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}>
                <List size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* PROJECTS DISPLAY */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${year}-${viewMode}-${sortOrder}`}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
            className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6" : "flex flex-col gap-4 md:gap-6 pt-6"}
          >
            {projects.map((p, idx) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.03 }}
                /* MOBILE FIX: Flex-row forces list mode to be horizontal on mobile! */
                className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 md:p-4 hover:bg-white/10 transition-all group ${viewMode === 'list' ? 'flex flex-row gap-4 md:gap-6 items-center' : 'flex flex-col'}`}
              >
                {/* Image Section */}
                <div className={`overflow-hidden relative rounded-xl flex-shrink-0 ${viewMode === 'list' ? 'w-24 h-24 md:w-1/3 md:h-auto md:aspect-video' : 'w-full aspect-video mb-3 md:mb-4'}`}>
                  <img src={p.imageUrl} onError={(e) => { e.target.onerror = null; e.target.src = getImg(p.id, year); }} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={p.title} />
                  <div className={`absolute bg-black/60 backdrop-blur-md font-bold text-[#ccff00] border border-[#ccff00]/30 rounded-full ${viewMode === 'list' ? 'top-1 left-1 px-2 py-0.5 text-[8px] md:top-2 md:left-2 md:px-3 md:py-1 md:text-xs' : 'top-2 left-2 px-3 py-1 text-xs'}`}>
                    Day {p.day}
                  </div>
                </div>

                {/* Content Section */}
                <div className={`flex flex-col flex-1 min-w-0 ${viewMode === 'list' ? 'py-1 md:py-2' : ''}`}>
                  <h2 className={`font-bold font-['Space_Grotesk',sans-serif] group-hover:text-[#ccff00] transition-colors truncate md:whitespace-normal ${viewMode === 'list' ? 'text-base md:text-2xl mb-1' : 'text-xl md:text-2xl mb-2'}`}>
                    {p.title}
                  </h2>
                  <p className={`text-white/60 ${viewMode === 'list' ? 'text-xs md:text-sm line-clamp-1 md:line-clamp-2 mb-2 md:mb-6' : 'text-sm mb-4 md:mb-6 line-clamp-3'}`}>
                    {p.description}
                  </p>
                  
                  {/* Action Buttons */}
                  <div className={`flex gap-2 md:gap-3 mt-auto ${viewMode === 'list' ? 'mt-2 md:mt-auto' : ''}`}>
                    <a href={p.vercelLink || '#'} target="_blank" rel="noreferrer" className={`flex-1 text-center bg-white text-black rounded-lg font-bold hover:bg-[#ccff00] transition-colors flex items-center justify-center gap-1 md:gap-2 ${viewMode === 'list' ? 'py-1.5 md:py-2.5 text-[10px] md:text-sm' : 'py-2.5 text-sm'}`}>
                      <ExternalLink size={14} className="w-3 h-3 md:w-4 md:h-4"/> <span className="hidden md:inline">Live App</span><span className="md:hidden">Live</span>
                    </a>
                    <a href={p.githubLink || '#'} target="_blank" rel="noreferrer" className={`flex-1 flex justify-center items-center text-center bg-white/10 text-white rounded-lg font-bold hover:bg-white/20 transition-all border border-white/5 hover:border-white/20 ${viewMode === 'list' ? 'py-1.5 md:py-2.5 text-[10px] md:text-sm' : 'py-2.5 text-sm'}`}>
                      <GithubIcon size={14} className="mr-1 md:mr-2 w-3 h-3 md:w-4 md:h-4"/> Source
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </main>

      {/* ==========================================
          GLOBAL FOOTER
      ========================================== */}
      <footer className="w-full py-6 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center z-50 border-t border-white/10 bg-[#050505]/80 backdrop-blur-md gap-4">
        <span className="text-xs md:text-sm tracking-wide opacity-70">
          Engineered & designed by <span className="font-bold text-white">Ram Bapat</span>
        </span>
        
        <div className="flex items-center gap-4 opacity-80">
          <div className="flex items-center gap-2 px-3 py-1.5 border border-white/20 rounded-full text-[10px] tracking-widest uppercase bg-white/5">
            <span className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e] animate-pulse"></span>
            Open Source
          </div>
          <a href="https://github.com/Barrsum/30-Day-Dashboard-2026.git" target="_blank" rel="noreferrer" className="hover:opacity-100 hover:scale-110 transition-all"><GithubIcon size={18} /></a>
          <a href="https://www.linkedin.com/in/ram-bapat-barrsum-diamos/" target="_blank" rel="noreferrer" className="hover:opacity-100 hover:scale-110 transition-all"><LinkedinIcon size={18} /></a>
        </div>
      </footer>

    </div>
  );
}