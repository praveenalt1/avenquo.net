import { SectionHead } from '../components/Reveal';
import Socials from '../components/Socials';

export default function SocialSection() {
  return (
    <section className="section relative overflow-hidden bg-[#08152E]" aria-labelledby="soc">
      <div className="container-x relative z-10">
        <SectionHead id="soc" title="Follow Avenquo.">
          Company profiles will appear here as soon as the official links are added.
        </SectionHead>
        <Socials />
      </div>
    </section>
  );
}
