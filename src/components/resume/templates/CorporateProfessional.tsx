import type { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Link } from 'lucide-react';

interface Props {
  data: ResumeData;
}

const CorporateProfessional = ({ data }: Props) => {
  const { summary, personalDetails: p, education, experience, skills, certifications } = data;

  return (
    <div className="bg-white text-gray-800 min-h-[297mm] font-[Inter,sans-serif]" style={{ fontSize: '11px', lineHeight: '1.6' }}>
      {/* Header */}
      <div className="bg-slate-800 text-white px-8 py-6">
        <h1 className="text-3xl font-bold tracking-tight">{p.fullName || 'Your Name'}</h1>
        {summary && <p className="text-slate-300 mt-2 text-xs leading-relaxed">{summary}</p>}
        <div className="flex items-center gap-4 mt-2 text-slate-300 flex-wrap text-xs">
          {p.email && <span className="flex items-center gap-1"><Mail size={12} />{p.email}</span>}
          {p.phone && <span className="flex items-center gap-1"><Phone size={12} />{p.phone}</span>}
          {p.address && <span className="flex items-center gap-1"><MapPin size={12} />{p.address}</span>}
          {p.linkedin && <span className="flex items-center gap-1"><Link size={12} />{p.linkedin}</span>}
        </div>
      </div>

      <div className="p-8">
        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-800 mb-3 pb-1 border-b-2 border-slate-800">PROFESSIONAL EXPERIENCE</h2>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900">{exp.jobTitle}</h3>
                  <span className="text-slate-500 text-xs font-medium">{exp.duration}</span>
                </div>
                <p className="text-slate-600 italic">{exp.company}</p>
                {exp.description && <p className="text-slate-600 mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-800 mb-3 pb-1 border-b-2 border-slate-800">EDUCATION</h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                  <span className="text-slate-500 text-xs">{edu.year}</span>
                </div>
                <p className="text-slate-600">{edu.institution}</p>
                {edu.description && <p className="text-slate-500 mt-1">{edu.description}</p>}
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-slate-800 mb-3 pb-1 border-b-2 border-slate-800">SKILLS</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span key={skill} className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-slate-800 mb-3 pb-1 border-b-2 border-slate-800">CERTIFICATIONS</h2>
              <ul className="space-y-1">
                {certifications.map((cert) => (
                  <li key={cert} className="text-slate-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CorporateProfessional;
