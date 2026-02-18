import { useState } from 'react';
import { Lightbulb, Award, Plus, X } from 'lucide-react';

interface Props {
  skills: string[];
  certifications: string[];
  onSkillsChange: (skills: string[]) => void;
  onCertificationsChange: (certifications: string[]) => void;
}

const SkillsForm = ({ skills, certifications, onSkillsChange, onCertificationsChange }: Props) => {
  const [skillInput, setSkillInput] = useState('');
  const [certInput, setCertInput] = useState('');

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      onSkillsChange([...skills, trimmed]);
      setSkillInput('');
    }
  };

  const addCert = () => {
    const trimmed = certInput.trim();
    if (trimmed && !certifications.includes(trimmed)) {
      onCertificationsChange([...certifications, trimmed]);
      setCertInput('');
    }
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); addSkill(); }
  };

  const handleCertKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); addCert(); }
  };

  return (
    <div className="form-section animate-fade-in space-y-6">
      {/* Skills */}
      <div>
        <h3 className="section-title mb-3">
          <Lightbulb size={20} className="text-accent" />
          Skills
        </h3>
        <div className="flex gap-2 mb-3">
          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
            placeholder="Type a skill and press Enter"
            className="input-field flex-1"
          />
          <button type="button" onClick={addSkill} className="btn-primary px-3">
            <Plus size={16} />
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="tag-input animate-scale-in">
              {skill}
              <button type="button" onClick={() => onSkillsChange(skills.filter((s) => s !== skill))} className="hover:text-destructive transition-colors">
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div>
        <h3 className="section-title mb-3">
          <Award size={20} className="text-accent" />
          Certifications
        </h3>
        <div className="flex gap-2 mb-3">
          <input
            value={certInput}
            onChange={(e) => setCertInput(e.target.value)}
            onKeyDown={handleCertKeyDown}
            placeholder="Add a certification"
            className="input-field flex-1"
          />
          <button type="button" onClick={addCert} className="btn-primary px-3">
            <Plus size={16} />
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {certifications.map((cert) => (
            <span key={cert} className="tag-input animate-scale-in">
              {cert}
              <button type="button" onClick={() => onCertificationsChange(certifications.filter((c) => c !== cert))} className="hover:text-destructive transition-colors">
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsForm;
