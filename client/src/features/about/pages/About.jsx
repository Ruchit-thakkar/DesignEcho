import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="flex flex-col gap-16 py-12 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold text-[var(--color-stormy)]"
        >
          About <span className="text-[var(--color-tangerine)]">DesignEcho</span>
        </motion.h1>
        <p className="text-xl text-[var(--color-stormy)]/70">
          Reverse-engineering beauty into actionable intelligence.
        </p>
      </div>

      <div className="glass-card p-10 space-y-6">
        <h2 className="text-3xl font-bold text-[var(--color-stormy)] border-b border-white/40 pb-4">Product Mission</h2>
        <p className="text-lg text-[var(--color-stormy)]/80 leading-relaxed">
          Our mission is to bridge the gap between visual inspiration and technical execution. We believe that every great design has a structural DNA that can be decoded, learned from, and adapted. DesignEcho exists to instantly translate pixels into logic.
        </p>
      </div>

      <div className="glass-card p-10 space-y-6">
        <h2 className="text-3xl font-bold text-[var(--color-stormy)] border-b border-white/40 pb-4">Product Vision</h2>
        <p className="text-lg text-[var(--color-stormy)]/80 leading-relaxed">
          We envision a future where designers and developers never have to guess typography scales, color psychology, or grid systems. DesignEcho will become the universal translator for visual language—enabling anyone to perfectly prompt AI generation tools using real-world references.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8 space-y-4">
          <h3 className="text-2xl font-bold text-[var(--color-stormy)]">Why DesignEcho Exists</h3>
          <p className="text-[var(--color-stormy)]/80">
            Finding inspiration is easy; executing it is hard. We built DesignEcho because we were tired of manually extracting hex codes and guessing font weights. It's the tool we needed to reverse-engineer our favorite interfaces effortlessly.
          </p>
        </div>
        <div className="glass-card p-8 space-y-4">
          <h3 className="text-2xl font-bold text-[var(--color-stormy)]">AI-Powered Intelligence</h3>
          <p className="text-[var(--color-stormy)]/80">
            Powered by advanced multimodal LLMs, DesignEcho doesn't just pick colors—it understands context, layout architecture, and marketing sentiment to generate the ultimate generative AI prompts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
