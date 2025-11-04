interface Skill {
  name: string;
  level: number;
}

interface SkillsSectionProps {
  title: string;
  skills: Skill[];
}

export default function SkillsSection({ title, skills }: SkillsSectionProps) {
  return (
    <div className="space-y-4" data-testid="skills-section">
      <div>
        <h2 className="text-2xl font-semibold text-foreground uppercase tracking-wide mb-2" data-testid="text-section-title">
          {title}
        </h2>
        <div className="w-16 h-0.5 bg-primary"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-2" data-testid={`skill-${index}`}>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground uppercase" data-testid={`text-skill-name-${index}`}>
                {skill.name}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${skill.level}%` }}
                data-testid={`progress-skill-${index}`}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
