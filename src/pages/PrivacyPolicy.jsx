import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HoverNav from '../components/HoverNav';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 mb-10">
            Last updated: December 2026
          </p>

          <div className="flex flex-col gap-8 text-gray-600 text-sm sm:text-base leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">1. Information We Collect</h2>
              <p>
                When you submit a project inquiry, newsletter subscription, or job application on
                AnantaCode, we collect only the details you choose to provide — such as your name,
                email address, phone number, portfolio link, and project or application message.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">2. How We Use Your Information</h2>
              <p>
                We use your contact details strictly to respond to your inquiry, prepare project
                estimates, review career applications, or send monthly engineering updates if you
                subscribed to our newsletter. We do not sell or rent your personal data to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">3. Form Processing &amp; Security</h2>
              <p>
                Form submissions on this website are transmitted over HTTPS and delivered to our team
                via Web3Forms. We restrict access to client communications and retain inquiry records
                only as long as needed to support active conversations or legal obligations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-2">4. Your Rights &amp; Contact</h2>
              <p>
                You may request access to, correction of, or deletion of your personal information at
                any time by emailing{' '}
                <a href="mailto:hr@anantacode.in" className="text-red-primary font-semibold hover:underline">
                  hr@anantacode.in
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <Link to="/#contact" className="btn-primary text-sm min-h-[44px]">
              Contact Us
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
