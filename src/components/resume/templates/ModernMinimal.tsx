import type { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Link } from 'lucide-react';

interface Props {
  data: ResumeData;
}

const ModernMinimal = ({ data }: Props) => {
  const { summary, personalDetails: p, education, experience, skills, certifications } = data;

  return (
    <div className="bg-white text-gray-800 p-8 min-h-[297mm] font-[Inter,sans-serif]" style={{ fontSize: '11px', lineHeight: '1.6' }}>
      {/* Header */}
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
          {p.fullName || 'Your Name'}
        </h1>
        <div className="flex items-center justify-center gap-4 mt-2 text-gray-500 flex-wrap">
          {p.email && <span className="flex items-center gap-1"><Mail size={12} />{p.email}</span>}
          {p.phone && <span className="flex items-center gap-1"><Phone size={12} />{p.phone}</span>}
          {p.address && <span className="flex items-center gap-1"><MapPin size={12} />{p.address}</span>}
          {p.linkedin && <span className="flex items-center gap-1"><Link size={12} />{p.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Profile Summary</h2>
          <p className="text-gray-600">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">{exp.jobTitle}</h3>
                <span className="text-gray-400 text-xs">{exp.duration}</span>
              </div>
              <p className="text-gray-600 font-medium">{exp.company}</p>
              {exp.description && <p className="text-gray-500 mt-1">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                <span className="text-gray-400 text-xs">{edu.year}</span>
              </div>
              <p className="text-gray-600">{edu.institution}</p>
              {edu.description && <p className="text-gray-500 mt-1">{edu.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Certifications</h2>
          <ul className="list-disc list-inside text-gray-600">
            {certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ModernMinimal;
