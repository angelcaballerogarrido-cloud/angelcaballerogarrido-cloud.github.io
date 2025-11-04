import SkillsSection from '../SkillsSection';

export default function SkillsSectionExample() {
  return (
    <div className="bg-background p-8">
      <SkillsSection 
        title="HABILIDADES"
        skills={[
          { name: "Conocimiento mixto Back End y Front End", level: 85 },
          { name: "Experiencia en AWS", level: 75 },
          { name: "Excelente comunicación con compañeros de equipo", level: 90 },
          { name: "Conocimientos en diseño gráfico y arte", level: 80 },
          { name: "Gran capacidad de resolución de problemas y adaptabilidad a nuevas situaciones", level: 85 }
        ]}
      />
    </div>
  );
}
