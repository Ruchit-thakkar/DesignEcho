import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Upload, Sparkles, Wand2, Type, LayoutTemplate, 
  Layers, Lightbulb, PenTool, BrainCircuit, ArrowRight,
  CheckCircle2
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-32 py-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--color-stormy)]"
          >
            Turn Any Design Into An <span className="text-[var(--color-tangerine)]">Editable AI Prompt</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-[var(--color-stormy)]/80 max-w-xl leading-relaxed"
          >
            Instantly reverse-engineer any UI screenshot to uncover hidden design DNA, precise hex codes, and typography scales. Perfect for recreation and inspiration.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <button 
              onClick={() => navigate('/register')}
              className="flex items-center gap-2 bg-[var(--color-stormy)] text-white px-8 py-4 rounded-xl font-bold hover:bg-[var(--color-stormy)]/90 transition-all shadow-md hover:shadow-lg"
            >
              Try Free
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 bg-transparent text-[var(--color-stormy)] px-8 py-4 rounded-xl font-bold border border-[var(--color-stormy)]/20 hover:bg-white/40 transition-all shadow-sm">
              Watch Demo
            </button>
          </motion.div>
        </div>

        {/* Hero Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative lg:ml-auto w-full max-w-md"
        >
          <div className="glass-card p-6 rounded-3xl space-y-4 shadow-xl border border-white/60 bg-white/50 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 font-bold text-[var(--color-stormy)]">
                <Sparkles className="w-5 h-5 text-[var(--color-tangerine)]" />
                AI Analysis
              </div>
              <span className="bg-[var(--color-tangerine)]/20 text-[var(--color-stormy)] text-xs font-bold px-3 py-1 rounded-full">
                98% Match
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl border border-white/40">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-stormy)]" />
                <span className="text-sm font-semibold flex-1">Color Intelligence</span>
                <div className="flex gap-1">
                  <div className="w-4 h-4 rounded-full bg-[#1A3636]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#405D72]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#F5B59C]"></div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl border border-white/40">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-stormy)]" />
                <span className="text-sm font-semibold">Typography Scale</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl border border-white/40">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-stormy)]" />
                <span className="text-sm font-semibold">Brand DNA Extracted</span>
              </div>
            </div>

            <div className="mt-4 p-4 bg-[#1A3636] rounded-xl text-[var(--color-pearl)] text-xs font-mono leading-relaxed shadow-inner">
              // Final Prompt<br/>
              A premium glassmorphic dashboard with a #1A3636 primary theme, using Inter Semi-Bold for headlines and tight spacing...
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--color-stormy)]">Powerful Analysis Tools</h2>
          <p className="text-[var(--color-stormy)]/70 max-w-2xl mx-auto">
            Deep dive into the structural and visual components of any design with our comprehensive toolkit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Design Analysis', icon: Upload, desc: 'Global analysis of visual weight and composition balance.' },
            { title: 'Color Intelligence', icon: PenTool, desc: 'Extraction of precise primary, secondary, and accent palettes.' },
            { title: 'Typography', icon: Type, desc: 'Identify font families, weight scales, and leading values.' },
            { title: 'Layout', icon: LayoutTemplate, desc: 'Detection of grid systems, columns, and flex containers.' },
            { title: 'Hierarchy', icon: Layers, desc: 'Visual mapping of information architecture and flow.' },
            { title: 'DNA', icon: BrainCircuit, desc: 'The underlying logic and styling rules that define the brand.' },
            { title: 'Marketing Psychology', icon: Lightbulb, desc: 'Sentiment analysis and conversion-driving visual cues.' },
            { title: 'Prompt Generation', icon: Wand2, desc: 'Convert raw data into optimized prompts for Midjourney & DALL-E.' },
            { title: 'Builder', icon: Sparkles, desc: 'Live sandbox to tweak parameters and see prompt changes.' },
          ].map((feat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card p-8 flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform"
            >
              <div className="text-[var(--color-stormy)]">
                <feat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-stormy)]">{feat.title}</h3>
              <p className="text-[var(--color-stormy)]/70 leading-relaxed text-sm">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Workflow Mastery Section */}
      <section className="text-center space-y-16 py-12 border-t border-b border-white/20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--color-stormy)]">Workflow Mastery</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-8 relative">
           {[
             { step: 1, title: 'Upload', desc: 'Drag a PNG or JPG' },
             { step: 2, title: 'Analysis', desc: 'AI deep scanning' },
             { step: 3, title: 'Breakdown & Prompt', desc: 'Data extraction and contextual export' }
           ].map((item, idx) => (
             <div key={idx} className="flex-1 flex flex-col items-center gap-4 relative z-10 w-full max-w-xs">
               <div className="w-16 h-16 rounded-full bg-[var(--color-stormy)] text-white flex items-center justify-center font-bold text-2xl shadow-xl">
                 {item.step}
               </div>
               <h3 className="font-bold text-xl text-[var(--color-stormy)]">{item.title}</h3>
               <p className="text-[var(--color-stormy)]/70">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="space-y-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--color-stormy)]">Pricing Plans</h2>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="glass-card p-10 flex-1 w-full flex flex-col gap-6 bg-white/40">
            <h3 className="text-2xl font-bold text-[var(--color-stormy)]">Free</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-[var(--color-stormy)]">$0</span>
              <span className="text-[var(--color-stormy)]/60 font-medium">/month</span>
            </div>
            <ul className="space-y-4 my-4 flex-1">
              <li className="flex items-center gap-3 text-[var(--color-stormy)]/80"><CheckCircle2 className="w-5 h-5" /> 3 Tokens weekly</li>
              <li className="flex items-center gap-3 text-[var(--color-stormy)]/80"><CheckCircle2 className="w-5 h-5" /> Standard analysis</li>
              <li className="flex items-center gap-3 text-[var(--color-stormy)]/80"><CheckCircle2 className="w-5 h-5" /> Single export format</li>
            </ul>
            <button 
              onClick={() => navigate('/register')}
              className="w-full py-4 rounded-xl font-bold border-2 border-[var(--color-stormy)] text-[var(--color-stormy)] hover:bg-[var(--color-stormy)] hover:text-white transition-colors"
            >
              Start Free
            </button>
          </div>

          {/* Pro Plan */}
          <div className="glass-card p-10 flex-1 w-full flex flex-col gap-6 bg-white/70 border-2 border-[var(--color-stormy)] relative scale-105 shadow-2xl">
            <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-[var(--color-stormy)] text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
              RECOMMENDED
            </div>
            <h3 className="text-2xl font-bold text-[var(--color-stormy)]">Pro</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-[var(--color-stormy)]">$29</span>
              <span className="text-[var(--color-stormy)]/60 font-medium">/month</span>
            </div>
            <ul className="space-y-4 my-4 flex-1">
              <li className="flex items-center gap-3 font-bold text-[var(--color-stormy)]"><CheckCircle2 className="w-5 h-5" /> Unlimited Tokens</li>
              <li className="flex items-center gap-3 text-[var(--color-stormy)]/80"><CheckCircle2 className="w-5 h-5" /> Advanced DNA extraction</li>
              <li className="flex items-center gap-3 text-[var(--color-stormy)]/80"><CheckCircle2 className="w-5 h-5" /> Multi-engine prompts</li>
              <li className="flex items-center gap-3 text-[var(--color-stormy)]/80"><CheckCircle2 className="w-5 h-5" /> Batch processing</li>
            </ul>
            <button 
              onClick={() => navigate('/register')}
              className="w-full py-4 rounded-xl font-bold bg-[var(--color-stormy)] text-white hover:bg-[var(--color-stormy)]/90 transition-colors shadow-md"
            >
              Go Pro
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-12 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4 text-[var(--color-stormy)]/70 text-sm font-medium">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg text-[var(--color-stormy)]">Design<span className="text-[var(--color-tangerine)]">Echo</span></span>
        </div>
        <div className="flex gap-6">
          <button onClick={() => navigate('/')} className="hover:text-[var(--color-stormy)]">Home</button>
          <button onClick={() => navigate('/workspace')} className="hover:text-[var(--color-stormy)]">Workspace</button>
          <button onClick={() => navigate('/about')} className="hover:text-[var(--color-stormy)]">About</button>
          <button onClick={() => navigate('/contact')} className="hover:text-[var(--color-stormy)]">Contact</button>
        </div>
        <p>© 2024 DesignEcho AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
