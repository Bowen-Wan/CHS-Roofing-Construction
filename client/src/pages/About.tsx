/**
 * About Page
 * Design: Pacific Northwest Industrial Minimalism
 * Peter's story, company background, values
 */

import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { SvgDivider } from '@/components/SvgDivider';
import { CheckCircle, Heart, Zap } from 'lucide-react';

export default function About() {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-24">
        <div className="container">
          <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            About CHS Roofing
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Owner-operated roofing company serving Metro Vancouver with personal attention and professional craftsmanship.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 -mb-px">
          <SvgDivider color="var(--primary-light)" height={80} />
        </div>
      </section>

      {/* Peter's Story */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-6">
                Peter Wan
              </h2>
              <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
                With over 5-10 years of hands-on roofing experience, Peter founded CHS Roofing & Construction to bring honest, personal service to residential roofing in Metro Vancouver.
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
                Unlike larger roofing companies where you work with different crews and supervisors, Peter personally attends every job. He's not a crew lead—he's the owner, and he's there to ensure your project is done right.
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                Based in Delta, BC, Peter speaks both English and Mandarin, making it easy for families of all backgrounds to communicate clearly about their roofing needs.
              </p>
              <Link href="/contact">
                <a>
                  <Button className="bg-[var(--accent-copper)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-dark)] font-semibold px-8 py-3">
                    Contact Peter
                  </Button>
                </a>
              </Link>
            </div>

            {/* Visual */}
            <div className="bg-gradient-to-br from-[var(--primary-dark)] to-[var(--accent-copper-dark)] rounded-sm p-12 text-center">
              <div className="text-6xl font-serif font-bold text-[var(--accent-copper)] mb-4">PW</div>
              <p className="text-[var(--text-light)] font-semibold text-lg mb-2">Peter Wan</p>
              <p className="text-gray-300">Owner & Lead Roofer</p>
              <p className="text-gray-400 text-sm mt-4">On every job, every time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Background */}
      <section className="bg-[var(--primary-light)] py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-6">
              Our Story
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
              CHS Roofing & Construction was founded with a simple principle: homeowners deserve to work with someone they can trust, someone who shows up on time, and someone who cares about the quality of their work.
            </p>
            <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
              We focus exclusively on residential roofing in the Metro Vancouver area. This specialization allows us to develop deep expertise in the unique challenges of our climate—heavy rain, wind, and the need for durable, weather-resistant solutions.
            </p>
            <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
              Every project comes with a warranty. Every estimate is free. Every emergency call is answered. This is how we do business.
            </p>
          </div>
        </div>
      </section>

      {/* What "Peter on Every Job" Means */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
              What "Peter on Every Job" Means
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl">
              This isn't just a tagline. Here's what you get when you work with CHS Roofing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: CheckCircle,
                title: 'Direct Communication',
                description: 'You talk to Peter, not a scheduler or crew lead. Questions? Concerns? You get answers from the person doing the work.',
              },
              {
                icon: Heart,
                title: 'Quality Control',
                description: 'Peter oversees every detail. No shortcuts, no corner-cutting. Your roof is built to last.',
              },
              {
                icon: Zap,
                title: 'Accountability',
                description: 'When something goes wrong, Peter is responsible. He fixes it. No passing the buck to a subcontractor.',
              },
              {
                icon: CheckCircle,
                title: 'Consistency',
                description: 'Same person, same standards, every time. You know what to expect because you work with the same professional.',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-[#e5e5e5] p-8 rounded-sm hover:shadow-lg hover:border-[var(--accent-copper)] transition-all duration-300">
                <item.icon size={32} className="text-[var(--accent-copper)] mb-4" />
                <h3 className="text-xl font-serif font-bold text-[var(--text-primary)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bilingual Service */}
      <section className="bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Bilingual Service
            </h2>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Peter speaks both English and Mandarin, making it easy for families of all backgrounds to communicate clearly about their roofing needs. Whether you prefer to discuss your project in English or Mandarin, we're here to help.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              This isn't just a language service—it's a commitment to serving our entire community with respect and clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Craftsmanship',
                description: 'We take pride in our work. Every roof is built to the highest standards, designed to protect your home for years to come.',
              },
              {
                title: 'Reliability',
                description: 'We show up on time. We do what we say we\'ll do. You can count on us, whether it\'s a scheduled job or a 3am emergency.',
              },
              {
                title: 'Honesty',
                description: 'No upselling, no hidden fees, no pressure. We tell you what needs to be done and why. Free estimates, transparent pricing.',
              },
              {
                title: 'Respect',
                description: 'Your home is important to you. We treat it with the respect it deserves. Clean worksite, professional behavior, always.',
              },
              {
                title: 'Community',
                description: 'We\'re not a faceless corporation. We\'re part of the Metro Vancouver community, and we care about our neighbors.',
              },
              {
                title: 'Accountability',
                description: 'We stand behind our work with warranties. If something goes wrong, we fix it. Your satisfaction is our responsibility.',
              },
            ].map((value, i) => (
              <div key={i} className="bg-[var(--primary-light)] border-l-4 border-[var(--accent-copper)] p-6 rounded-sm">
                <h3 className="text-xl font-serif font-bold text-[var(--text-primary)] mb-3">
                  {value.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--accent-copper)] text-[var(--primary-light)] py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Ready to Work with Peter?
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
