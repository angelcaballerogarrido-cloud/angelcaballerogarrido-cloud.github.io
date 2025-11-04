import ProfileHeader from '../ProfileHeader';
import profileImage from '@assets/image_1762112838825.png';

export default function ProfileHeaderExample() {
  return (
    <div className="bg-sidebar p-8">
      <ProfileHeader 
        name="ANGEL CABALLERO GARRIDO"
        title="Desarrollador Full Stack"
        imageSrc={profileImage}
      />
    </div>
  );
}
