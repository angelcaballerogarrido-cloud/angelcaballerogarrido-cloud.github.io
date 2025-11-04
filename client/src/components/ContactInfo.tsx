import { MapPin, Phone, Mail } from 'lucide-react';

interface ContactInfoProps {
  location: string;
  phone: string;
  email: string;
}

export default function ContactInfo({ location, phone, email }: ContactInfoProps) {
  return (
    <div className="flex flex-col gap-3" data-testid="contact-info">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <MapPin className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-foreground text-sm" data-testid="text-location">{location}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <Phone className="w-5 h-5 text-primary-foreground" />
        </div>
        <a 
          href={`tel:${phone}`} 
          className="text-foreground text-sm hover:text-primary transition-colors"
          data-testid="link-phone"
        >
          {phone}
        </a>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <Mail className="w-5 h-5 text-primary-foreground" />
        </div>
        <a 
          href={`mailto:${email}`} 
          className="text-foreground text-sm hover:text-primary transition-colors break-all"
          data-testid="link-email"
        >
          {email}
        </a>
      </div>
    </div>
  );
}
