import { GraduationCap, Plus, Trash2 } from 'lucide-react';
import type { Education } from '@/types/resume';

interface Props {
  education: Education[];
  onChange: (education: Education[]) => void;
}

const EducationForm = ({ education, onChange }: Props) => {
  const addEntry = () => {
    onChange([...education, { id: Date.now().toString(), degree: '', institution: '', year: '', description: '' }]);
  };

  const removeEntry = (id: string) => {
    onChange(education.filter((e) => e.id !== id));
  };

  const updateEntry = (id: string, field: keyof Education, value: string) => {
    onChange(education.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="section-title">
          <GraduationCap size={20} className="text-accent" />
          Education
        </h3>
        <button type="button" onClick={addEntry} className="btn-primary text-xs py-1.5 px-3">
          <Plus size={14} /> Add
        </button>
      </div>

      {education.length === 0 && (
        <p className="text-muted-foreground text-sm text-center py-6">No education entries yet. Click "Add" to start.</p>
      )}

      <div className="space-y-4">
        {education.map((entry, i) => (
          <div key={entry.id} className="p-4 rounded-lg bg-secondary/50 border border-border space-y-3 animate-scale-in">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Entry {i + 1}</span>
              <button type="button" onClick={() => removeEntry(entry.id)} className="btn-danger text-xs py-1 px-2">
                <Trash2 size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={entry.degree}
                onChange={(e) => updateEntry(entry.id, 'degree', e.target.value)}
                placeholder="Degree"
                className="input-field"
              />
              <input
                value={entry.institution}
                onChange={(e) => updateEntry(entry.id, 'institution', e.target.value)}
                placeholder="Institution"
                className="input-field"
              />
              <input
                value={entry.year}
                onChange={(e) => updateEntry(entry.id, 'year', e.target.value)}
                placeholder="Year"
                className="input-field"
              />
              <input
                value={entry.description}
                onChange={(e) => updateEntry(entry.id, 'description', e.target.value)}
                placeholder="Description"
                className="input-field"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationForm;
