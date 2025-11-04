import ProfileHeader from '@/components/ProfileHeader';
import ContactInfo from '@/components/ContactInfo';
import AboutSection from '@/components/AboutSection';
import EducationSection from '@/components/EducationSection';
import SkillsSection from '@/components/SkillsSection';
import CourseSection from '@/components/CourseSection';
import profileImage from '@assets/image_1762112838825.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-80 bg-sidebar p-8 space-y-8">
          <ProfileHeader 
            name="ANGEL CABALLERO GARRIDO"
            title="Desarrollador Full Stack"
            imageSrc={profileImage}
          />
          
          <AboutSection 
            title="SOBRE MÍ"
            description="Profesional en Desarrollo de Aplicaciones Multiplataforma (DAM) especializado en AWS, con un enfoque creativo en Front-End y habilidades Full Stack. Comprometido y resiliente, busco integrarme a un equipo dinámico donde pueda aportar mi pasión por la innovación y mi experiencia en soluciones tecnológicas."
          />
          
          <CourseSection 
            title="CURSO"
            course={{
              name: "AWS",
              institution: "DAVANTE | MEDAC",
              period: "NOV 2024 - FEB 2025"
            }}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Header with Contact */}
          <div className="border-b border-border p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-1">
                  ANGEL
                </h1>
                <h1 className="text-4xl font-bold text-foreground">
                  CABALLERO GARRIDO
                </h1>
              </div>
              <ContactInfo 
                location="Granada, 18179"
                phone="681292178"
                email="angelcaballerogarrido@gmail.com"
              />
            </div>
          </div>

          {/* Content Sections */}
          <div className="p-8 space-y-12">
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
        </main>
      </div>
    </div>
  );
}
