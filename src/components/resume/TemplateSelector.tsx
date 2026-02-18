import type { TemplateType } from '@/types/resume';
import { Layout, Columns, Palette } from 'lucide-react';

interface Props {
  selected: TemplateType;
  onSelect: (template: TemplateType) => void;
}

const templates: { id: TemplateType; name: string; description: string; icon: typeof Layout }[] = [
  { id: 'modern', name: 'Modern Minimal', description: 'Clean & elegant', icon: Layout },
  { id: 'corporate', name: 'Corporate', description: 'Professional & bold', icon: Columns },
  { id: 'creative', name: 'Creative', description: 'Sidebar layout', icon: Palette },
];

const TemplateSelector = ({ selected, onSelect }: Props) => {
  return (
    <div className="flex gap-3">
      {templates.map(({ id, name, description, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onSelect(id)}
          className={`template-card flex-1 p-4 text-left ${selected === id ? 'active' : ''}`}
        >
          <Icon size={20} className={selected === id ? 'text-accent' : 'text-muted-foreground'} />
          <p className="text-sm font-semibold mt-2 text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </button>
      ))}
    </div>
  );
};

export default TemplateSelector;
