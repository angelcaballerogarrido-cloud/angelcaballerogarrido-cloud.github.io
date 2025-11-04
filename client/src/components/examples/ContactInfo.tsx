import ContactInfo from '../ContactInfo';

export default function ContactInfoExample() {
  return (
    <div className="bg-background p-8">
      <ContactInfo 
        location="Granada, 18179"
        phone="681292178"
        email="angelcaballerogarrido@gmail.com"
      />
    </div>
  );
}
