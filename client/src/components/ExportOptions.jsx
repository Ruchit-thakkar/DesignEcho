import React from 'react';
import { Download, FileText, FileJson } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const ExportOptions = () => {
  const { analysisResult, editablePrompt } = useAppStore();

  if (!analysisResult) return null;

  const getExportData = () => {
    return {
      ...analysisResult,
      editablePrompt
    };
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(getExportData(), null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "design_echo_analysis.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const exportTXT = () => {
    const data = getExportData();
    let text = `DesignEcho Analysis\n\n`;
    text += `Design Type: ${data.designType?.type}\n\n`;
    text += `Colors:\nPrimary: ${data.colorAnalysis?.primaryColor}\nSecondary: ${data.colorAnalysis?.secondaryColor}\nAccent: ${data.colorAnalysis?.accentColor}\n\n`;
    text += `Typography:\nCategory: ${data.typographyAnalysis?.category}\nFamily: ${data.typographyAnalysis?.estimatedFamily}\n\n`;
    text += `Original Prompt:\n${data.recreationPrompt}\n\n`;
    text += `Editable Prompt:\n${data.editablePrompt}\n`;

    const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "design_echo_analysis.txt");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const exportMarkdown = () => {
    const data = getExportData();
    let md = `# DesignEcho Analysis\n\n`;
    md += `**Design Type:** ${data.designType?.type}\n\n`;
    md += `## Colors\n- Primary: ${data.colorAnalysis?.primaryColor}\n- Secondary: ${data.colorAnalysis?.secondaryColor}\n- Accent: ${data.colorAnalysis?.accentColor}\n\n`;
    md += `## Typography\n- Category: ${data.typographyAnalysis?.category}\n- Family: ${data.typographyAnalysis?.estimatedFamily}\n\n`;
    md += `## Original Prompt\n\`\`\`\n${data.recreationPrompt}\n\`\`\`\n\n`;
    md += `## Editable Prompt\n\`\`\`\n${data.editablePrompt}\n\`\`\`\n`;

    const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(md);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "design_echo_analysis.md");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="glass-card p-6 flex flex-col gap-4 mt-6">
      <div className="flex items-center gap-2 border-b border-[var(--color-stormy)]/10 pb-2">
        <Download className="w-5 h-5 text-[var(--color-tangerine)]" />
        <h3 className="font-bold text-[var(--color-stormy)]">Export Results</h3>
      </div>
      <div className="flex flex-wrap gap-3">
        <button onClick={exportJSON} className="flex items-center gap-2 px-4 py-2 bg-white/60 hover:bg-white border border-[var(--color-stormy)]/10 rounded-lg text-sm font-medium text-[var(--color-stormy)] transition-colors">
          <FileJson className="w-4 h-4" /> JSON
        </button>
        <button onClick={exportTXT} className="flex items-center gap-2 px-4 py-2 bg-white/60 hover:bg-white border border-[var(--color-stormy)]/10 rounded-lg text-sm font-medium text-[var(--color-stormy)] transition-colors">
          <FileText className="w-4 h-4" /> TXT
        </button>
        <button onClick={exportMarkdown} className="flex items-center gap-2 px-4 py-2 bg-white/60 hover:bg-white border border-[var(--color-stormy)]/10 rounded-lg text-sm font-medium text-[var(--color-stormy)] transition-colors">
          <FileText className="w-4 h-4" /> Markdown
        </button>
      </div>
    </div>
  );
};

export default ExportOptions;
