interface Course {
  name: string;
  institution: string;
  period: string;
}

interface CourseSectionProps {
  title: string;
  course: Course;
}

export default function CourseSection({ title, course }: CourseSectionProps) {
  return (
    <div className="space-y-4" data-testid="course-section">
      <div>
        <h2 className="text-lg font-semibold text-sidebar-foreground uppercase tracking-wide mb-2" data-testid="text-section-title">
          {title}
        </h2>
        <div className="w-16 h-0.5 bg-sidebar-accent"></div>
      </div>
      <div className="space-y-2">
        <h3 className="text-base font-bold text-sidebar-foreground" data-testid="text-course-name">
          {course.name}
        </h3>
        <p className="text-sm text-sidebar-foreground/80" data-testid="text-institution">
          {course.institution}
        </p>
        <p className="text-sm text-sidebar-foreground/70" data-testid="text-period">
          {course.period}
        </p>
      </div>
    </div>
  );
}
