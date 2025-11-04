interface AboutSectionProps {
  title: string;
  description: string;
}

export default function AboutSection({ title, description }: AboutSectionProps) {
  return (
    <div className="space-y-4" data-testid="about-section">
      <div>
        <h2 className="text-lg font-semibold text-sidebar-foreground uppercase tracking-wide mb-2" data-testid="text-section-title">
          {title}
        </h2>
        <div className="w-16 h-0.5 bg-sidebar-accent"></div>
      </div>
      <p className="text-sidebar-foreground/90 text-sm leading-relaxed" data-testid="text-description">
        {description}
      </p>
    </div>
  );
}
