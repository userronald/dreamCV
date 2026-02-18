import type { ResumeData, TemplateType } from '@/types/resume';
import ModernMinimal from './templates/ModernMinimal';
import CorporateProfessional from './templates/CorporateProfessional';
import CreativeModern from './templates/CreativeModern';

interface Props {
  data: ResumeData;
  template: TemplateType;
}

const templateMap: Record<TemplateType, React.ComponentType<{ data: ResumeData }>> = {
  modern: ModernMinimal,
  corporate: CorporateProfessional,
  creative: CreativeModern,
};

const ResumePreview = ({ data, template }: Props) => {
  const Template = templateMap[template];

  return (
    <div className="animate-scale-in" key={template}>
      <Template data={data} />
    </div>
  );
};

export default ResumePreview;
