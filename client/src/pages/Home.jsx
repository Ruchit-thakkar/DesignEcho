import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, Sparkles, Wand2, ArrowRight } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-24 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-8 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 text-[var(--color-stormy)] text-sm font-medium shadow-sm backdrop-blur-sm"
        >
          <Sparkles className="w-4 h-4 text-[var(--color-tangerine)]" />
          <span>Design Intelligence Platform MVP</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-[var(--color-stormy)] max-w-4xl"
        >
          Turn Any Design Into An <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-stormy)] to-[var(--color-pearl)]">Editable AI Prompt</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--color-stormy)]/80 max-w-2xl"
        >
          Upload any design and instantly uncover colors, typography, layouts, marketing psychology, and recreation-ready AI prompts.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-4 pt-4"
        >
          <button 
            onClick={() => navigate('/analysis')}
            className="flex items-center gap-2 bg-[var(--color-stormy)] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[var(--color-stormy)]/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Analyze Design
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 bg-white/60 text-[var(--color-stormy)] px-8 py-4 rounded-xl font-semibold hover:bg-white/80 transition-all shadow-sm border border-white/40 backdrop-blur-sm">
            Watch Demo
          </button>
        </motion.div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Design Analysis', icon: Upload, desc: 'Extract deep insights from any uploaded image.' },
          { title: 'Typography & Layout', icon: Sparkles, desc: 'Identify fonts, structure, alignment and spacing.' },
          { title: 'Marketing Psychology', icon: Wand2, desc: 'Understand emotional triggers and conversion tactics.' },
        ].map((feat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + idx * 0.1 }}
            className="glass-card p-8 flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform"
          >
            <div className="p-3 bg-[var(--color-almond)] rounded-xl text-[var(--color-tangerine)]">
              <feat.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-stormy)]">{feat.title}</h3>
            <p className="text-[var(--color-stormy)]/70">{feat.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* How it Works */}
      <section className="glass-card p-12 text-center space-y-12">
        <h2 className="text-3xl font-bold text-[var(--color-stormy)]">How It Works</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-4 relative">
           {['Upload Design', 'AI Analysis', 'Prompt Generation', 'Recreate & Customize'].map((step, idx) => (
             <div key={idx} className="flex-1 flex flex-col items-center gap-4 relative z-10">
               <div className="w-12 h-12 rounded-full bg-[var(--color-pearl)] text-white flex items-center justify-center font-bold text-xl shadow-md">
                 {idx + 1}
               </div>
               <span className="font-semibold text-[var(--color-stormy)]">{step}</span>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
