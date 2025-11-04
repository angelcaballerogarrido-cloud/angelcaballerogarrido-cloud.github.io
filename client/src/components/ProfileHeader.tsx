interface ProfileHeaderProps {
  name: string;
  title: string;
  imageSrc: string;
}

export default function ProfileHeader({ name, title, imageSrc }: ProfileHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-4" data-testid="profile-header">
      <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-sidebar-border">
        <img 
          src={imageSrc} 
          alt={name}
          className="w-full h-full object-cover"
          data-testid="img-profile"
        />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-sidebar-foreground" data-testid="text-name">
          {name}
        </h1>
        <p className="text-sm text-sidebar-foreground/80 mt-1" data-testid="text-title">
          {title}
        </p>
      </div>
    </div>
  );
}
