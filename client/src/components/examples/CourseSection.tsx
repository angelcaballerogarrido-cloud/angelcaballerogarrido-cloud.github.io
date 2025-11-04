import CourseSection from '../CourseSection';

export default function CourseSectionExample() {
  return (
    <div className="bg-sidebar p-8">
      <CourseSection 
        title="CURSO"
        course={{
          name: "AWS",
          institution: "DAVANTE | MEDAC",
          period: "NOV 2024 - FEB 2025"
        }}
      />
    </div>
  );
}
