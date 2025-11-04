interface EducationItem {
  institution: string;
  location: string;
  year: string;
  degree: string;
  details: string[];
}

interface EducationSectionProps {
  title: string;
  education: EducationItem;
}

export default function EducationSection({ title, education }: EducationSectionProps) {
  return (
    <div className="space-y-4" data-testid="education-section">
      <div>
        <h2 className="text-2xl font-semibold text-foreground uppercase tracking-wide mb-2" data-testid="text-section-title">
          {title}
        </h2>
        <div className="w-16 h-0.5 bg-primary"></div>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-start gap-4 flex-wrap">
          <div>
            <h3 className="text-lg font-semibold text-foreground" data-testid="text-institution">
              {education.institution}
            </h3>
            <p className="text-sm text-muted-foreground" data-testid="text-location">
              {education.location}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-sm font-medium text-foreground" data-testid="text-year">
              {education.degree}
            </span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground" data-testid="text-year-info">
          {education.year}
        </p>
        <ul className="space-y-2 ml-5">
          {education.details.map((detail, index) => (
            <li 
              key={index} 
              className="text-sm text-foreground list-disc"
              data-testid={`text-detail-${index}`}
            >
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
