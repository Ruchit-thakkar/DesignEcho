import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { Palette, Type, Layout, Eye, Brain, Dna, Activity, BarChart } from 'lucide-react';

const Section = ({ title, icon: Icon, children }) => (
  <div className="glass-card p-6 space-y-4">
    <div className="flex items-center gap-2 border-b border-[var(--color-stormy)]/10 pb-2">
      <Icon className="w-5 h-5 text-[var(--color-tangerine)]" />
      <h3 className="font-bold text-[var(--color-stormy)]">{title}</h3>
    </div>
    <div className="text-sm text-[var(--color-stormy)]/80">
      {children}
    </div>
  </div>
);

const AnalysisResults = () => {
  const { analysisResult } = useAppStore();

  if (!analysisResult) return null;

  const {
    designType,
    colorAnalysis,
    typographyAnalysis,
    layoutAnalysis,
    visualHierarchy,
    marketingPsychology,
    designDNA,
    similarityScore,
    recreationDifficulty
  } = analysisResult;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-[var(--color-stormy)]/60 uppercase font-bold">Design Type</p>
          <p className="font-bold text-[var(--color-stormy)]">{designType?.type}</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-[var(--color-stormy)]/60 uppercase font-bold">Confidence</p>
          <p className="font-bold text-[var(--color-stormy)]">{designType?.confidenceScore}%</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-[var(--color-stormy)]/60 uppercase font-bold">Similarity</p>
          <p className="font-bold text-[var(--color-stormy)]">{similarityScore?.score}</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-[var(--color-stormy)]/60 uppercase font-bold">Difficulty</p>
          <p className="font-bold text-[var(--color-stormy)]">{recreationDifficulty?.level}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section title="Color Intelligence" icon={Palette}>
          <div className="space-y-3">
            <div className="flex gap-4">
              {[colorAnalysis?.primaryColor, colorAnalysis?.secondaryColor, colorAnalysis?.accentColor].map((color, i) => (
                color && (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full shadow-inner border border-white/40" style={{ backgroundColor: color }}></div>
                    <span className="text-xs uppercase">{color}</span>
                  </div>
                )
              ))}
            </div>
            <p><strong className="font-semibold text-[var(--color-stormy)]">Psychology:</strong> {colorAnalysis?.psychology}</p>
          </div>
        </Section>

        <Section title="Typography Detection" icon={Type}>
           <ul className="space-y-1">
             <li><strong>Category:</strong> {typographyAnalysis?.category}</li>
             <li><strong>Family:</strong> {typographyAnalysis?.estimatedFamily}</li>
             <li><strong>Style:</strong> {typographyAnalysis?.style} ({typographyAnalysis?.weight})</li>
             <li><strong>Personality:</strong> {typographyAnalysis?.personality}</li>
           </ul>
        </Section>

        <Section title="Layout Mapping" icon={Layout}>
           <ul className="space-y-1">
             <li><strong>Grid:</strong> {layoutAnalysis?.gridStructure}</li>
             <li><strong>Alignment:</strong> {layoutAnalysis?.alignment}</li>
             <li><strong>Composition:</strong> {layoutAnalysis?.composition}</li>
             <li><strong>Spacing:</strong> {layoutAnalysis?.spacing}</li>
           </ul>
        </Section>

        <Section title="Visual Hierarchy" icon={Eye}>
           <ul className="space-y-1">
             <li><strong>Primary Focus:</strong> {visualHierarchy?.primaryFocus}</li>
             <li><strong>Secondary Focus:</strong> {visualHierarchy?.secondaryFocus}</li>
             <li><strong>CTA Location:</strong> {visualHierarchy?.ctaLocation}</li>
             <li><strong>Eye Path:</strong> {visualHierarchy?.eyeMovementPath}</li>
           </ul>
        </Section>

        <Section title="Marketing Psychology" icon={Brain}>
           <div className="space-y-2">
             <p><strong>Strategy:</strong> {marketingPsychology?.conversionStrategy}</p>
             <div>
               <strong>Triggers:</strong>
               <div className="flex flex-wrap gap-1 mt-1">
                 {marketingPsychology?.emotionalTriggers?.map((t, i) => (
                   <span key={i} className="px-2 py-1 bg-[var(--color-pearl)]/20 rounded-md text-xs">{t}</span>
                 ))}
               </div>
             </div>
           </div>
        </Section>

        <Section title="Design DNA" icon={Dna}>
           <ul className="space-y-1">
             <li><strong>Industry:</strong> {designDNA?.industry}</li>
             <li><strong>Audience:</strong> {designDNA?.audience}</li>
             <li><strong>Style:</strong> {designDNA?.style}</li>
             <li><strong>Tone:</strong> {designDNA?.tone}</li>
             <li><strong>Energy:</strong> {designDNA?.visualEnergy}</li>
           </ul>
        </Section>
      </div>
    </div>
  );
};

export default AnalysisResults;
