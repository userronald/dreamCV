import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import type { ResumeData } from '@/types/resume';
import PersonalDetailsForm from './PersonalDetailsForm';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import SkillsForm from './SkillsForm';
import { FileText, RotateCcw, Sparkles, AlignLeft } from 'lucide-react';
import { sampleResumeData } from '@/types/resume';
import { Textarea } from '@/components/ui/textarea';

interface Props {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  onClear: () => void;
}

const validationSchema = Yup.object().shape({
  summary: Yup.string(),
  personalDetails: Yup.object().shape({
    fullName: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    phone: Yup.string().required('Phone is required'),
    address: Yup.string(),
    linkedin: Yup.string(),
  }),
});

const ResumeForm = ({ data, onChange, onClear }: Props) => {
  const loadSample = () => onChange(sampleResumeData);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-heading text-foreground flex items-center gap-2">
          <FileText size={24} className="text-accent" />
          Resume Builder
        </h2>
        <div className="flex gap-2">
          <button onClick={loadSample} className="btn-ghost text-xs">
            <Sparkles size={14} /> Sample
          </button>
          <button onClick={onClear} className="btn-ghost text-xs">
            <RotateCcw size={14} /> Clear
          </button>
        </div>
      </div>

      <Formik
        initialValues={data}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={() => {}}
        validate={(values) => {
          onChange(values);
          return {};
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur, setFieldValue }) => (
          <Form className="space-y-5">
            {/* Summary / Objective */}
            <div className="form-section animate-fade-in">
              <h3 className="section-title">
                <AlignLeft size={20} className="text-accent" />
                Profile Summary / Objective
              </h3>
              <Textarea
                name="summary"
                value={values.summary}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Write a brief professional summary or career objective..."
                className="min-h-[100px]"
              />
            </div>
            <PersonalDetailsForm
              values={values.personalDetails}
              errors={(errors.personalDetails as any) || {}}
              touched={(touched.personalDetails as any) || {}}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <EducationForm
              education={values.education}
              onChange={(edu) => { setFieldValue('education', edu); onChange({ ...values, education: edu }); }}
            />
            <ExperienceForm
              experience={values.experience}
              onChange={(exp) => { setFieldValue('experience', exp); onChange({ ...values, experience: exp }); }}
            />
            <SkillsForm
              skills={values.skills}
              certifications={values.certifications}
              onSkillsChange={(s) => { setFieldValue('skills', s); onChange({ ...values, skills: s }); }}
              onCertificationsChange={(c) => { setFieldValue('certifications', c); onChange({ ...values, certifications: c }); }}
            />
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ResumeForm;
