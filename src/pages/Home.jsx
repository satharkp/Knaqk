import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PosterStudio from '../components/PosterStudio';
import '../studio.css';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import { lazy, Suspense } from 'react';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';

const ContactForm = lazy(() => import('../components/ContactForm'));

const Home = () => {
  return (
    <>
      <Hero />
      <Motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <Services />
        <PosterStudio />
        <Process />
        <Testimonials />
        <FAQ />

        <section id="about" className="py-16 md:py-20 px-6 bg-[var(--color-bg-primary)] border-t border-[var(--color-border-primary)]">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl xs:text-4xl md:text-6xl font-brand font-bold text-[var(--color-text-primary)] mb-8 md:mb-12">About KNAQK</h2>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 font-inter text-base xs:text-lg text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                KNAQK was born from the belief that creativity and technology shouldn't just coexist—they should ignite each other. We are a collective of designers, developers, and strategists obsessed with light.
              </p>
              <p>
                Our name represents the "knack" for seeing solutions where others see obstacles. We illuminate the path forward for brands that refuse to be ignored.
              </p>
            </div>
            <div className="mt-10">
              <Link to="/about" className="inline-flex items-center text-[var(--control-ink,var(--color-brand-orange))] font-bold border-b border-[var(--color-brand-orange)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)] transition-all">
                Read Our Full Story
              </Link>
            </div>
          </div>
        </section>

        <section id="contact" className="py-14 md:py-32 px-4 sm:px-6 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-primary)] flex flex-col items-center">
          <Motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl xs:text-5xl md:text-7xl lg:text-8xl font-brand font-bold text-[var(--color-text-primary)] mb-6">What’s your idea?</h2>
            <p className="text-[var(--color-text-secondary)] text-lg xs:text-xl md:text-2xl max-w-2xl mx-auto font-inter px-4">
              Tell us what you’re making and who it’s for.
            </p>
          </Motion.div>

          <Suspense fallback={<div className="min-h-[660px]" role="status">Loading form…</div>}>
            <ContactForm />
          </Suspense>
        </section>
      </Motion.div>
    </>
  );
};

export default Home;
