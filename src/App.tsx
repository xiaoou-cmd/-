import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ARCHIVE_DATA, ArchiveCase } from './constants';
import { 
  Search, 
  Filter, 
  Maximize2, 
  MapPin, 
  Calendar, 
  Hash, 
  ChevronRight, 
  ChevronLeft,
  X,
  Info
} from 'lucide-react';

const Stamp = ({ text, color = "#4A5D4E" }: { text: string; color?: string }) => (
  <div 
    className="stamp-effect border-4 px-4 py-1 font-mono font-bold text-xl uppercase tracking-widest rotate-[-12deg] inline-block"
    style={{ borderColor: color, color: color }}
  >
    {text}
  </div>
);

interface ArchiveCardProps {
  item: ArchiveCase;
  isSelected: boolean;
  onClick: () => void;
  index: number;
  key?: string | number;
}

const ArchiveCard = ({ 
  item, 
  isSelected, 
  onClick, 
  index 
}: ArchiveCardProps) => {
  return (
    <motion.div
      layout
      onClick={onClick}
      initial={{ opacity: 0, y: 50 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        scale: isSelected ? 1.05 : 0.9,
        rotateY: isSelected ? 0 : index % 2 === 0 ? 5 : -5,
        z: isSelected ? 100 : 0
      }}
      whileHover={{ scale: isSelected ? 1.05 : 0.95, transition: { duration: 0.2 } }}
      className={`relative cursor-pointer transition-all duration-500 preserve-3d group ${
        isSelected ? 'z-50' : 'z-10'
      }`}
      style={{
        width: '320px',
        height: '480px',
      }}
    >
      {/* Card Shadow */}
      <div className="absolute inset-0 bg-black/10 blur-xl translate-y-4 scale-95 group-hover:scale-100 transition-transform duration-300" />
      
      {/* Main Card Body */}
      <div className="absolute inset-0 bg-white border border-archive-line p-6 flex flex-col shadow-sm overflow-hidden">
        {/* Archival Header */}
        <div className="flex justify-between items-start mb-4 border-b border-archive-line pb-2">
          <div>
            <span className="font-mono text-[10px] text-archive-accent block uppercase tracking-tighter">Case ID</span>
            <span className="font-mono font-bold text-lg">#{item.id}</span>
          </div>
          <div className="text-right">
            <span className="font-mono text-[10px] text-archive-accent block uppercase tracking-tighter">Status</span>
            <span className={`font-mono text-xs font-bold ${
              item.status === 'CRITICAL' ? 'text-red-600' : 'text-archive-accent'
            }`}>{item.status}</span>
          </div>
        </div>

        {/* Image Container */}
        <div className="relative aspect-[4/3] mb-4 overflow-hidden bg-archive-paper grayscale hover:grayscale-0 transition-all duration-700">
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 border-[12px] border-white/20 pointer-events-none" />
          {isSelected && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-2 right-2"
            >
              <Stamp text="ARCHIVED" />
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="font-sans font-bold text-xl leading-tight mb-2 uppercase tracking-tight">
            {item.title}
          </h3>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-archive-accent/60">
              <MapPin size={12} />
              <span className="font-mono text-[10px] truncate">{item.location}</span>
            </div>
            <div className="flex items-center gap-2 text-archive-accent/60">
              <Calendar size={12} />
              <span className="font-mono text-[10px]">{item.date}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-archive-line flex justify-between items-center">
          <div className="flex gap-1">
            {item.tags.slice(0, 2).map(tag => (
              <span key={tag} className="font-mono text-[8px] border border-archive-line px-1 py-0.5 uppercase">
                {tag}
              </span>
            ))}
          </div>
          <div className="w-8 h-8 rounded-full border border-archive-line flex items-center justify-center group-hover:bg-archive-ink group-hover:text-white transition-colors">
            <ChevronRight size={16} />
          </div>
        </div>

        {/* Decorative Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] archive-grid" />
      </div>
    </motion.div>
  );
};

const ArchiveDetail = ({ item, onClose }: { item: ArchiveCase; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-archive-paper/95 backdrop-blur-sm"
    >
      <motion.div
        initial={{ y: 100, scale: 0.9 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 100, scale: 0.9 }}
        className="bg-white w-full max-w-5xl h-full max-h-[800px] border border-archive-line shadow-2xl flex flex-col md:flex-row overflow-hidden relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 hover:bg-archive-paper rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        {/* Left: Visuals */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-archive-ink">
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-archive-ink/80 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <Stamp text="CLASSIFIED" color="#FFFFFF" />
            <h2 className="text-white font-sans font-bold text-4xl mt-4 uppercase tracking-tighter leading-none">
              {item.title}
            </h2>
          </div>
        </div>

        {/* Right: Data */}
        <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto archive-grid bg-opacity-5">
          <div className="space-y-8">
            <section>
              <h4 className="font-mono text-xs text-archive-accent uppercase tracking-widest mb-4 flex items-center gap-2">
                <Info size={14} /> Technical Specifications
              </h4>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="font-mono text-[10px] opacity-50 block uppercase">Catalog No.</label>
                  <p className="font-mono font-bold">UWR-{item.id}</p>
                </div>
                <div>
                  <label className="font-mono text-[10px] opacity-50 block uppercase">Coordinates</label>
                  <p className="font-mono font-bold text-xs">{item.coordinates}</p>
                </div>
                <div>
                  <label className="font-mono text-[10px] opacity-50 block uppercase">Discovery Date</label>
                  <p className="font-mono font-bold">{item.date}</p>
                </div>
                <div>
                  <label className="font-mono text-[10px] opacity-50 block uppercase">Symbiosis Status</label>
                  <p className="font-mono font-bold text-archive-accent">{item.status}</p>
                </div>
              </div>
            </section>

            <section className="border-t border-archive-line pt-8">
              <h4 className="font-mono text-xs text-archive-accent uppercase tracking-widest mb-4">Observation Log</h4>
              <p className="font-sans text-lg leading-relaxed text-archive-ink/80 italic">
                "{item.description}"
              </p>
            </section>

            <section className="border-t border-archive-line pt-8">
              <h4 className="font-mono text-xs text-archive-accent uppercase tracking-widest mb-4">Biological Markers</h4>
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-archive-accent text-white font-mono text-[10px] uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            <div className="pt-12 flex justify-end">
              <div className="text-right">
                <p className="font-mono text-[10px] opacity-30 uppercase">Authorized by</p>
                <p className="font-mono font-bold text-sm tracking-widest uppercase">Visual Archive Dept.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const selectedItem = ARCHIVE_DATA.find(item => item.id === selectedId);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-archive-accent selection:text-white">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-archive-paper/80 backdrop-blur-md border-b border-archive-line px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-archive-ink text-white flex items-center justify-center font-mono font-bold text-xl">
            UA
          </div>
          <div>
            <h1 className="font-sans font-bold text-sm uppercase tracking-widest leading-none">Urban Wild Rebirth</h1>
            <p className="font-mono text-[9px] text-archive-accent uppercase tracking-tighter">Visual Archive System v1.0.4</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {['Collection', 'Map', 'Analysis', 'About'].map(item => (
            <a key={item} href="#" className="font-mono text-[10px] uppercase tracking-widest hover:text-archive-accent transition-colors">
              {item}
            </a>
          ))}
          <div className="h-4 w-px bg-archive-line" />
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <Search size={18} />
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pt-32 pb-20 flex flex-col overflow-hidden">
        {/* Intro Section */}
        <section className="px-8 md:px-20 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <div className="inline-block mb-4">
              <Stamp text="TOP SECRET" color="#DC2626" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-sans font-bold tracking-[0.08em] leading-tight mb-6 whitespace-nowrap">
              《城市野性重生视觉档案》
            </h2>
            <p className="font-sans text-sm leading-relaxed text-archive-ink/60 max-w-md ml-4 md:ml-8 lg:ml-12">
              The project will visually interpret the damaged urban facilities with cracks and rust, as well as the plant symbiotic communities, by constructing a set of "Urban Wild Regeneration Visual Archives" and utilizing design methods such as simulated medical archives and data visualization.
            </p>
          </motion.div>
        </section>

        {/* Archive Belt Interaction */}
        <section className="relative flex-1 flex items-center overflow-x-auto no-scrollbar py-20 px-8 md:px-20" ref={scrollRef}>
          <div className="flex gap-8 perspective-1000">
            {ARCHIVE_DATA.map((item, index) => (
              <ArchiveCard 
                key={item.id}
                item={item}
                index={index}
                isSelected={selectedId === item.id}
                onClick={() => {
                  if (selectedId === item.id) {
                    setIsDetailOpen(true);
                  } else {
                    setSelectedId(item.id);
                  }
                }}
              />
            ))}
          </div>
          
          {/* Interaction Guide */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase opacity-40">
              <ChevronLeft size={12} /> Scroll to Browse <ChevronRight size={12} />
            </div>
            <div className="w-12 h-px bg-archive-line" />
            <div className="font-mono text-[10px] uppercase opacity-40">
              Click to Inspect
            </div>
          </div>
        </section>
      </main>

      {/* Footer Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-archive-ink text-white/40 px-8 py-2 font-mono text-[9px] flex justify-between items-center z-50">
        <div className="flex gap-6">
          <span>SYSTEM_STATUS: ACTIVE</span>
          <span>ENCRYPTION: AES-256</span>
          <span>LAST_UPDATE: {new Date().toISOString().split('T')[0]}</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-white/80">© 2026 URBAN WILD REBIRTH ARCHIVE</span>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </div>
      </footer>

      {/* Detail Modal */}
      <AnimatePresence>
        {isDetailOpen && selectedItem && (
          <ArchiveDetail 
            item={selectedItem} 
            onClose={() => setIsDetailOpen(false)} 
          />
        )}
      </AnimatePresence>

      {/* Global Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] archive-grid z-[-1]" />
    </div>
  );
}
