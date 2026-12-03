import Seo from '../components/Seo';
import { ContactSection, Maps } from '../sections/Contact';

export default function Contact() {
  return (
    <div className="pt-24">
      <Seo title="Contact — Avenquo" description="Contact Avenquo in Sri Lanka or the United States, or send an inquiry through the form." path="/contact" />
      <ContactSection />
      <Maps />
    </div>
  );
}
