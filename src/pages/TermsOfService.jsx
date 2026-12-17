import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HoverNav from '../components/HoverNav';
import Footer from '../components/Footer';

export default function TermsOfService() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HoverNav />

      <main className="bg-white pt-28 pb-20 px-4">
        <div className="container-main max-w-3xl">
          <p className="eyebrow mb-3">Legal</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-gray-900 mb-3">
            Terms of Service
          </h1>
          <p className="text-sm text-gray-500 mb-10">
            Last updated: December 2026
          </p>

          <div className="flex flex-col gap-8 text-gray-600 text-sm sm:text-base leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">1. Use of This Website</h2>
              <p>
                By accessing anantacode.in, you agree to use the site and its interactive tools
                (including the MVP Estimator and contact forms) solely for lawful business or
                evaluation purposes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">2. Estimates &amp; Project Scopes</h2>
              <p>
                Ranges displayed by the MVP Project Estimator are preliminary, non-binding guidance.
                Final project pricing, timelines, deliverables, and payment milestones are governed
                exclusively by a mutually signed Statement of Work (SOW).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">3. Intellectual Property</h2>
              <p>
                All AnantaCode branding, original copy, graphics, and source code showcased on this
                website remain the property of AnantaCode unless otherwise agreed in writing for
                client deliverables.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">4. Contact</h2>
              <p>
                Questions regarding these terms can be directed to{' '}
                <a href="mailto:hr@anantacode.in" className="text-red-primary font-semibold hover:underline">
                  hr@anantacode.in
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <Link to="/#contact" className="btn-primary text-sm min-h-[44px]">
              Get In Touch
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
