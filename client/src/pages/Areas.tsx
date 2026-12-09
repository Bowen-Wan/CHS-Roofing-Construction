/**
 * Service Areas Page
 * Design: Pacific Northwest Industrial Minimalism
 * Typographic area grid instead of Google Maps embed
 */

import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { SvgDivider } from '@/components/SvgDivider';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function Areas() {
  const serviceAreas = [
    { name: 'Delta', region: 'Home Base' },
    { name: 'Surrey', region: 'South' },
    { name: 'Burnaby', region: 'Central' },
    { name: 'Richmond', region: 'South' },
    { name: 'Vancouver', region: 'North' },
    { name: 'White Rock', region: 'South' },
    { name: 'Coquitlam', region: 'East' },
    { name: 'Langley', region: 'East' },
    { name: 'Maple Ridge', region: 'East' },
    { name: 'Pitt Meadows', region: 'East' },
  ];

  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-24">
        <div className="container">
          <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Service Areas
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            We serve Metro Vancouver and the Fraser Valley with free estimates and 24/7 emergency response.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 -mb-px">
          <SvgDivider color="var(--primary-light)" height={80} />
        </div>
      </section>

      {/* Coverage Map */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
              Metro Vancouver & Fraser Valley
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl">
              Serving 10 communities across the greater Vancouver area. Same-day response to emergency calls in all service areas.
            </p>
          </div>

          {/* Areas Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
            {serviceAreas.map((area, i) => (
              <div
                key={i}
                className={`p-6 rounded-sm text-center transition-all duration-300 hover:shadow-lg ${
                  area.region === 'Home Base'
                    ? 'bg-[var(--accent-copper)] text-[var(--primary-light)] border-2 border-[var(--accent-copper)]'
                    : 'bg-[var(--primary-light)] border-2 border-[#e5e5e5] text-[var(--text-primary)] hover:border-[var(--accent-copper)]'
                }`}
              >
                <p className="font-serif font-bold text-lg mb-1">{area.name}</p>
                <p className="text-xs font-semibold uppercase tracking-widest opacity-75">
                  {area.region}
                </p>
              </div>
            ))}
          </div>

          {/* Coverage Info */}
          <div className="bg-[var(--primary-light)] border-l-4 border-[var(--accent-copper)] p-8 rounded-sm">
            <h3 className="text-xl font-serif font-bold text-[var(--text-primary)] mb-4">
              Coverage & Response
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[var(--accent-copper)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--text-secondary)]">
                  <strong>All areas:</strong> Free estimates and professional roofing services
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="text-[var(--accent-copper)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--text-secondary)]">
                  <strong>Emergency response:</strong> 24/7 availability with same-day response to urgent calls
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-[var(--accent-copper)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--text-secondary)]">
                  <strong>Contact:</strong> Call 778 321 3385 anytime for emergency or routine service
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Area Details */}
      <section className="bg-[var(--primary-light)] py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
              About Our Service Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                region: 'South (Surrey, Richmond, White Rock)',
                description: 'We serve the southern communities of Metro Vancouver with the same professional standards and personal attention. Whether you\'re in Surrey, Richmond, or White Rock, Peter will personally handle your roofing project.',
              },
              {
                region: 'Central (Burnaby, Vancouver)',
                description: 'Central Vancouver communities benefit from our quick response times and comprehensive roofing services. From emergency repairs to complete re-roofing projects, we\'ve got you covered.',
              },
              {
                region: 'East (Coquitlam, Langley, Maple Ridge, Pitt Meadows)',
                description: 'Serving the eastern communities of Metro Vancouver and the Fraser Valley. We understand the unique roofing challenges of these areas and provide expert solutions.',
              },
              {
                region: 'Home Base (Delta, BC)',
                description: 'Based in Delta, we\'re centrally located to serve all of Metro Vancouver efficiently. Our office is at 11808 Woodlynn Court, Delta, BC V4E 3G6.',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-[#e5e5e5] p-8 rounded-sm hover:shadow-lg hover:border-[var(--accent-copper)] transition-all duration-300">
                <h3 className="text-xl font-serif font-bold text-[var(--text-primary)] mb-3">
                  {item.region}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Serve These Areas */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-6">
              Why These Areas?
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
              We chose to focus on Metro Vancouver and the Fraser Valley because these communities share similar climate challenges and building styles. The Pacific Northwest weather—heavy rain, wind, and occasional snow—requires roofing expertise specific to our region.
            </p>
            <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
              By concentrating our service area, we can provide faster response times, deeper local knowledge, and more personalized service. We're not trying to be everywhere—we're trying to be the best in the communities we serve.
            </p>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              This focus also allows us to build relationships with local suppliers, understand neighborhood-specific building codes, and develop expertise in the types of roofing systems most common in our area.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[var(--accent-copper)] text-[var(--primary-light)] py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Not Sure If We Serve Your Area?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-95">
            Contact us directly. We may be able to help even if your area isn't listed above.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+17783213385">
              <Button className="bg-[var(--primary-light)] text-[var(--accent-copper)] hover:bg-gray-100 font-semibold px-8 py-3 text-lg transition-all duration-200 hover:scale-105">
                Call 778 321 3385
              </Button>
            </a>
            <Link href="/contact">
              <a>
                <Button className="bg-[var(--primary-light)] text-[var(--accent-copper)] hover:bg-gray-100 font-semibold px-8 py-3 text-lg transition-all duration-200 hover:scale-105">
                  Contact Form
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
