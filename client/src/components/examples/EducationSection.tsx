import EducationSection from '../EducationSection';

export default function EducationSectionExample() {
  return (
    <div className="bg-background p-8">
      <EducationSection 
        title="EDUCACIÓN"
        education={{
          institution: "IES PADRE SUÁREZ",
          location: "Granada",
          year: "2025",
          degree: "Grado",
          details: [
            "Grado Superior en Desarrollo de Aplicaciones Multimedia",
            "Amplios conocimientos en tecnologías Full Stack",
            "Grado Superior especializado"
          ]
        }}
      />
    </div>
  );
}
