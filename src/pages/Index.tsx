import { useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { defaultResumeData } from '@/types/resume';
import type { ResumeData, TemplateType } from '@/types/resume';
import ResumeForm from '@/components/resume/ResumeForm';
import ResumePreview from '@/components/resume/ResumePreview';
import TemplateSelector from '@/components/resume/TemplateSelector';
import { exportToPDF } from '@/utils/pdfExport';
import { Download, Eye, Edit3, FileText } from 'lucide-react';

const Index = () => {
  const [data, setData, clearData] = useLocalStorage<ResumeData>('resume-data', defaultResumeData);
  const [template, setTemplate] = useLocalStorage<TemplateType>('resume-template', 'modern');
  const [view, setView] = useState<'edit' | 'preview'>('edit');

  const handleExport = () => {
    exportToPDF('resume-preview', `${data.personalDetails.fullName || 'resume'}.pdf`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={24} className="text-accent" />
            <h1 className="text-lg font-bold font-heading text-foreground">ResumeBuilder</h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile view toggle */}
            <div className="flex lg:hidden rounded-lg bg-secondary p-0.5">
              <button
                onClick={() => setView('edit')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${view === 'edit' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}
              >
                <Edit3 size={14} className="inline mr-1" />Edit
              </button>
              <button
                onClick={() => setView('preview')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${view === 'preview' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}
              >
                <Eye size={14} className="inline mr-1" />Preview
              </button>
            </div>

            <button onClick={handleExport} className="btn-primary">
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Template Selector */}
        <div className="mb-6">
          <TemplateSelector selected={template} onSelect={setTemplate} />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form */}
          <div className={`${view === 'preview' ? 'hidden lg:block' : ''}`}>
            <ResumeForm data={data} onChange={setData} onClear={clearData} />
          </div>

          {/* Preview */}
          <div className={`${view === 'edit' ? 'hidden lg:block' : ''}`}>
            <div className="sticky top-20">
              <div className="glass-card p-2 overflow-hidden">
                <div className="flex items-center justify-between px-3 py-2 mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Live Preview</span>
                  <Eye size={14} className="text-muted-foreground" />
                </div>
                <div
                  id="resume-preview"
                  className="rounded-lg overflow-hidden shadow-sm"
                  style={{ transform: 'scale(0.65)', transformOrigin: 'top left', width: '153.8%', marginBottom: '-35%' }}
                >
                  <ResumePreview data={data} template={template} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
