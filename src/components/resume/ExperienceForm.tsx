import { Briefcase, Plus, Trash2 } from 'lucide-react';
import type { Experience } from '@/types/resume';

interface Props {
  experience: Experience[];
  onChange: (experience: Experience[]) => void;
}

const ExperienceForm = ({ experience, onChange }: Props) => {
  const addEntry = () => {
    onChange([...experience, { id: Date.now().toString(), jobTitle: '', company: '', duration: '', description: '' }]);
  };

  const removeEntry = (id: string) => {
    onChange(experience.filter((e) => e.id !== id));
  };

  const updateEntry = (id: string, field: keyof Experience, value: string) => {
    onChange(experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="section-title">
          <Briefcase size={20} className="text-accent" />
          Work Experience
        </h3>
        <button type="button" onClick={addEntry} className="btn-primary text-xs py-1.5 px-3">
          <Plus size={14} /> Add
        </button>
      </div>

      {experience.length === 0 && (
        <p className="text-muted-foreground text-sm text-center py-6">No experience entries yet. Click "Add" to start.</p>
      )}

      <div className="space-y-4">
        {experience.map((entry, i) => (
          <div key={entry.id} className="p-4 rounded-lg bg-secondary/50 border border-border space-y-3 animate-scale-in">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Entry {i + 1}</span>
              <button type="button" onClick={() => removeEntry(entry.id)} className="btn-danger text-xs py-1 px-2">
                <Trash2 size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={entry.jobTitle}
                onChange={(e) => updateEntry(entry.id, 'jobTitle', e.target.value)}
                placeholder="Job Title"
                className="input-field"
              />
              <input
                value={entry.company}
                onChange={(e) => updateEntry(entry.id, 'company', e.target.value)}
                placeholder="Company"
                className="input-field"
              />
              <input
                value={entry.duration}
                onChange={(e) => updateEntry(entry.id, 'duration', e.target.value)}
                placeholder="Duration (e.g., 2020 – Present)"
                className="input-field"
              />
              <input
                value={entry.description}
                onChange={(e) => updateEntry(entry.id, 'description', e.target.value)}
                placeholder="Brief description"
                className="input-field"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceForm;
