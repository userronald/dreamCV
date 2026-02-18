import type { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Link } from 'lucide-react';

interface Props {
  data: ResumeData;
}

const CreativeModern = ({ data }: Props) => {
  const { summary, personalDetails: p, education, experience, skills, certifications } = data;

  return (
    <div className="bg-white min-h-[297mm] font-[Inter,sans-serif] flex" style={{ fontSize: '11px', lineHeight: '1.6' }}>
      {/* Sidebar */}
      <div className="w-[35%] bg-teal-700 text-white p-6 flex flex-col">
        <div className="mb-8">
          <div className="w-20 h-20 rounded-full bg-teal-600 flex items-center justify-center text-3xl font-bold mb-4 mx-auto">
            {p.fullName ? p.fullName.split(' ').map(n => n[0]).join('') : '?'}
          </div>
          <h1 className="text-xl font-bold text-center">{p.fullName || 'Your Name'}</h1>
        </div>

        {/* Summary in sidebar */}
        {summary && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-200 mb-2">About Me</h2>
            <p className="text-teal-100 text-xs leading-relaxed">{summary}</p>
          </div>
        )}

        <div className="space-y-3 text-teal-100 text-xs mb-8">
          {p.email && <div className="flex items-center gap-2"><Mail size={14} /><span className="break-all">{p.email}</span></div>}
          {p.phone && <div className="flex items-center gap-2"><Phone size={14} />{p.phone}</div>}
          {p.address && <div className="flex items-center gap-2"><MapPin size={14} />{p.address}</div>}
          {p.linkedin && <div className="flex items-center gap-2"><Link size={14} /><span className="break-all">{p.linkedin}</span></div>}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-200 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-full bg-teal-600 text-teal-100 text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-teal-200 mb-3">Certifications</h2>
            <ul className="space-y-1.5">
              {certifications.map((cert) => (
                <li key={cert} className="text-teal-100 text-xs flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-teal-300 mt-1.5 flex-shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 text-gray-800">
        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-teal-700 mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-teal-700" />
              Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-4 pl-4 border-l-2 border-teal-200">
                <h3 className="font-bold text-gray-900">{exp.jobTitle}</h3>
                <p className="text-teal-600 font-medium text-xs">{exp.company} · {exp.duration}</p>
                {exp.description && <p className="text-gray-600 mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="text-base font-bold text-teal-700 mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-teal-700" />
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-3 pl-4 border-l-2 border-teal-200">
                <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                <p className="text-teal-600 font-medium text-xs">{edu.institution} · {edu.year}</p>
                {edu.description && <p className="text-gray-600 mt-1">{edu.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreativeModern;
