import { User, Mail, Phone, MapPin, Link } from 'lucide-react';
import type { PersonalDetails } from '@/types/resume';

interface Props {
  values: PersonalDetails;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
}

const fields = [
  { name: 'fullName', label: 'Full Name', icon: User, placeholder: 'Alexandra Chen', type: 'text' },
  { name: 'email', label: 'Email', icon: Mail, placeholder: 'alex@example.com', type: 'email' },
  { name: 'phone', label: 'Phone', icon: Phone, placeholder: '(555) 123-4567', type: 'tel' },
  { name: 'address', label: 'Address', icon: MapPin, placeholder: 'San Francisco, CA', type: 'text' },
  { name: 'linkedin', label: 'LinkedIn / Portfolio', icon: Link, placeholder: 'linkedin.com/in/yourname', type: 'text' },
] as const;

const PersonalDetailsForm = ({ values, errors, touched, onChange, onBlur }: Props) => {
  return (
    <div className="form-section animate-fade-in">
      <h3 className="section-title">
        <User size={20} className="text-accent" />
        Personal Details
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map(({ name, label, icon: Icon, placeholder, type }) => {
          const fieldName = `personalDetails.${name}`;
          const error = (errors as any)?.[name];
          const isTouched = (touched as any)?.[name];
          return (
            <div key={name} className={name === 'fullName' ? 'md:col-span-2' : ''}>
              <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
              <div className="relative">
                <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  name={fieldName}
                  type={type || 'text'}
                  value={(values as any)[name]}
                  onChange={onChange}
                  onBlur={onBlur}
                  placeholder={placeholder}
                  className={`input-field pl-10 ${error && isTouched ? 'input-error' : ''}`}
                />
              </div>
              {error && isTouched && (
                <p className="text-destructive text-xs mt-1">{error}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonalDetailsForm;
