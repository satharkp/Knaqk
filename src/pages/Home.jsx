import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Services from '../components/Services';
import PosterStudio from '../components/PosterStudio';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import StudioMark from '../components/StudioMark';
import Contact from '../components/Contact';
import '../studio.css';
import './Home.css';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <PosterStudio />
      <Process />
      <Testimonials />
      <FAQ />
      <section id="about" className="page-width section-split" aria-labelledby="about-heading">
        <StudioMark />
        <div>
          <p className="eyebrow">06 / About KNAQK</p>
          <h2 id="about-heading" className="print-heading">Meet the <em>studio.</em></h2>
          <p className="section-description">
            We’re designers, developers and strategists in Kerala. Our knack is finding the part of your story that people will remember.
          </p>
          <Link to="/about" className="inline-action">Read our story <ArrowUpRight size={18}/></Link>
        </div>
      </section>
      <Contact />
    </>
  );
}
