/**
 * Home Page
 * Design: Pacific Northwest Industrial Minimalism
 * Hero section with atmospheric treatment, trust bar, services overview, testimonials
 */

import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { SvgDivider, SvgDividerInverted } from '@/components/SvgDivider';
import { CheckCircle, Shield, Users, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [animateHero, setAnimateHero] = useState(false);

  useEffect(() => {
    setAnimateHero(true);
  }, []);

  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[var(--primary-dark)] text-[var(--text-light)] py-20 md:py-32 overflow-hidden">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
        }} />

        <div className="container relative z-10">
          <div className="max-w-3xl">
            {/* Copper accent line */}
            <div
              className="h-1 w-20 bg-[var(--accent-copper)] mb-8 transition-all duration-700"
              style={{
                opacity: animateHero ? 1 : 0,
                transform: animateHero ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: 'left',
              }}
            />

            {/* Headline */}
            <h1
              className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight transition-all duration-700"
              style={{
                opacity: animateHero ? 1 : 0,
                transform: animateHero ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              Quality Roofing<br />
              <span className="text-[var(--accent-copper)]">You Can Trust</span>
            </h1>

            {/* Subheading */}
            <p
              className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed transition-all duration-700"
              style={{
                opacity: animateHero ? 1 : 0,
                transform: animateHero ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '100ms',
              }}
            >
              Peter personally attends every job. No crew leads, no middlemen. Just honest craftsmanship and 24/7 emergency response across Metro Vancouver.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 transition-all duration-700"
              style={{
                opacity: animateHero ? 1 : 0,
                transform: animateHero ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '200ms',
              }}
            >
              <Link href="/contact">
                <a>
                  <Button className="w-full sm:w-auto bg-[var(--accent-copper)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-dark)] text-lg px-8 py-6 font-semibold transition-all duration-200 hover:scale-105">
                    Get Free Estimate
                  </Button>
                </a>
              </Link>
              <Link href="/services">
                <a>
                  <Button variant="outline" className="w-full sm:w-auto border-[var(--accent-copper)] text-[var(--accent-copper)] hover:bg-[var(--accent-copper)] hover:text-[var(--primary-light)] text-lg px-8 py-6 font-semibold transition-all duration-200">
                    View Services
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>

        {/* Diagonal divider at bottom */}
        <div className="absolute bottom-0 left-0 right-0 -mb-px">
          <SvgDivider color="var(--primary-light)" height={80} />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[var(--primary-light)] py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, label: '5-10 Years', desc: 'Residential Experience' },
              { icon: Users, label: 'Bilingual', desc: 'English & Mandarin' },
              { icon: CheckCircle, label: 'Peter', desc: 'On Every Job' },
              { icon: Clock, label: '24/7', desc: 'Emergency Response' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center transition-all duration-500"
                style={{
                  opacity: animateHero ? 1 : 0,
                  transform: animateHero ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: `${300 + i * 50}ms`,
                }}
              >
                <item.icon className="w-8 h-8 text-[var(--accent-copper)] mb-3" />
                <p className="font-serif font-bold text-lg text-[var(--text-primary)]">{item.label}</p>
                <p className="text-sm text-[var(--text-secondary)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
              Our Services
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl">
              From asphalt shingles to torch-on roofing, we handle every type of residential roofing work with precision and care.
            </p>
          </div>

          {/* Services Grid - Varied sizes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Large card */}
            <div className="md:col-span-2 bg-white border border-[#e5e5e5] p-8 rounded-sm hover:shadow-lg transition-all duration-300 hover:border-[var(--accent-copper)]">
              <div className="h-1 w-12 bg-[var(--accent-copper)] mb-4" />
              <h3 className="text-2xl font-serif font-bold text-[var(--text-primary)] mb-3">Roofing Installation & Repair</h3>
              <p className="text-[var(--text-secondary)] mb-4">
                Asphalt shingles, cedar roofing, torch-on, and tile. Complete installations, repairs, and re-roofing with warranty on every job.
              </p>
              <Link href="/services">
                <a className="text-[var(--accent-copper)] font-semibold hover:text-[var(--accent-copper-dark)] transition-colors">
                  Learn more →
                </a>
              </Link>
            </div>

            {/* Small card */}
            <div className="bg-white border border-[#e5e5e5] p-6 rounded-sm hover:shadow-lg transition-all duration-300 hover:border-[var(--accent-copper)]">
              <div className="h-1 w-8 bg-[var(--accent-copper)] mb-3" />
              <h3 className="text-lg font-serif font-bold text-[var(--text-primary)] mb-2">Emergency Repairs</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                24-hour emergency response for leaks, damage, and urgent repairs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Small card */}
            <div className="bg-white border border-[#e5e5e5] p-6 rounded-sm hover:shadow-lg transition-all duration-300 hover:border-[var(--accent-copper)]">
              <div className="h-1 w-8 bg-[var(--accent-copper)] mb-3" />
              <h3 className="text-lg font-serif font-bold text-[var(--text-primary)] mb-2">Gutters & Drainage</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Professional gutter repair and installation to protect your home.
              </p>
            </div>

            {/* Small card */}
            <div className="bg-white border border-[#e5e5e5] p-6 rounded-sm hover:shadow-lg transition-all duration-300 hover:border-[var(--accent-copper)]">
              <div className="h-1 w-8 bg-[var(--accent-copper)] mb-3" />
              <h3 className="text-lg font-serif font-bold text-[var(--text-primary)] mb-2">Painting Services</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Interior and exterior painting to complement your roofing work.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link href="/services">
              <a>
                <Button className="bg-[var(--accent-copper)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-dark)] font-semibold px-8 py-3">
                  View All Services
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Service Areas Callout */}
      <section className="bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Serving Metro Vancouver & Fraser Valley
            </h2>
            <p className="text-lg text-gray-300 mb-6 max-w-2xl">
              Free estimates and emergency response available across all service areas. Same-day response to emergency calls.
            </p>
            <Link href="/areas">
              <a>
                <Button className="bg-[var(--accent-copper)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-dark)] font-semibold px-8 py-3">
                  View Service Areas
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
              What Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Peter showed up on time, did excellent work, and cleaned up after himself. Very professional and fair pricing.",
                author: "Sarah M.",
                location: "Surrey",
              },
              {
                text: "We needed emergency repairs after a storm. Peter was there within hours and fixed everything properly. Highly recommend.",
                author: "David L.",
                location: "Vancouver",
              },
              {
                text: "My parents appreciated that Peter speaks Mandarin. He explained everything clearly and the work quality is outstanding.",
                author: "Jennifer W.",
                location: "Richmond",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-white border-l-4 border-[var(--accent-copper)] p-6 rounded-sm shadow-sm hover:shadow-md transition-all duration-300"
              >
                <p className="text-[var(--text-secondary)] mb-4 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-[var(--text-primary)]">{testimonial.author}</p>
                <p className="text-sm text-[var(--text-secondary)]">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[var(--accent-copper)] text-[var(--primary-light)] py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-95">
            Contact us today for a free estimate. We respond within 1 business day.
          </p>
          <Link href="/contact">
            <a>
              <Button className="bg-[var(--primary-light)] text-[var(--accent-copper)] hover:bg-gray-100 font-semibold px-8 py-3 text-lg transition-all duration-200 hover:scale-105">
                Get Your Free Estimate
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </main>
  );
}
