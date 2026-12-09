/**
 * Services Page
 * Design: Pacific Northwest Industrial Minimalism
 * Detailed service descriptions organized by category
 */

import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { RoofLayers } from '@/components/RoofLayers';
import { PLACEHOLDER_PHOTOS } from '@/data/photos';

export default function Services() {
  const serviceCategories = [
    {
      title: 'Roofing Services',
      description: 'Complete roofing solutions for residential properties',
      services: [
        {
          name: 'Asphalt Shingle Roofing',
          description: 'The most common and cost-effective roofing option. We handle repairs, installations, and complete re-roofing projects with attention to proper ventilation and drainage.',
          details: ['Repair & maintenance', 'New installations', 'Complete re-roofing', 'Warranty on all work'],
        },
        {
          name: 'Cedar Roofing',
          description: 'Beautiful and durable cedar shakes require specialized knowledge. We provide expert installation, repair, and maintenance to preserve the natural beauty and longevity of cedar roofs.',
          details: ['Cedar shake installation', 'Repair & restoration', 'Maintenance & treatment', 'Proper ventilation'],
        },
        {
          name: 'Torch-On Roofing',
          description: 'Ideal for flat and low-slope roofs. Our torch-on installation ensures proper waterproofing and durability for commercial and residential applications.',
          details: ['Flat roof installation', 'Low-slope roofing', 'Waterproofing', 'Professional torch-on application'],
        },
        {
          name: 'Tile Roofing',
          description: 'Premium tile roofing adds elegance and longevity. We specialize in tile repair, replacement, and installation with proper underlayment and support.',
          details: ['Tile installation', 'Repair & replacement', 'Underlayment work', 'Structural assessment'],
        },
      ],
    },
    {
      title: 'Repair & Maintenance',
      description: 'Keep your roof in peak condition with our repair and maintenance services',
      services: [
        {
          name: 'Skylight Repair',
          description: 'Skylights can be a source of leaks if not properly maintained. We repair and seal skylights to prevent water damage and improve energy efficiency.',
          details: ['Leak repair', 'Seal replacement', 'Flashing inspection', 'Energy efficiency improvement'],
        },
        {
          name: 'Gutter & Drainage',
          description: 'Proper drainage is essential to roof longevity. We install, repair, and maintain gutters and downspouts to protect your home\'s foundation and landscaping.',
          details: ['Gutter installation', 'Cleaning & maintenance', 'Downspout repair', 'Drainage optimization'],
        },
        {
          name: '24-Hour Emergency Repairs',
          description: 'Storm damage, leaks, or urgent repairs? We respond 24/7 to emergency calls. Call us anytime for fast, professional emergency roofing service.',
          details: ['Same-day response', 'Temporary & permanent fixes', 'Storm damage repair', 'Leak mitigation'],
        },
      ],
    },
    {
      title: 'Additional Services',
      description: 'Complementary services to enhance your home',
      services: [
        {
          name: 'Interior Painting',
          description: 'Professional interior painting to refresh your home\'s interior spaces. We use quality materials and precise techniques for a flawless finish.',
          details: ['Wall painting', 'Trim & detail work', 'Color consultation', 'Surface preparation'],
        },
        {
          name: 'Exterior Painting',
          description: 'Protect and beautify your home\'s exterior with professional painting. We handle siding, trim, and all exterior surfaces with weather-resistant finishes.',
          details: ['Siding painting', 'Trim & fascia', 'Weather-resistant finishes', 'Surface preparation'],
        },
      ],
    },
  ];

  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-24">
        {/* Background photo (temporary stock placeholder, see data/photos.ts) */}
        <img
          src={PLACEHOLDER_PHOTOS.roofTexture.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="container relative z-10">
          <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Our Services
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Comprehensive roofing, repair, and maintenance services for residential properties across Metro Vancouver.
          </p>
        </div>
      </section>

      {/* Exploded roof layers (scroll-driven, fake 3D) */}
      <RoofLayers />

      {/* Services by Category */}
      {serviceCategories.map((category, catIdx) => (
        <section
          key={catIdx}
          className={catIdx % 2 === 0 ? 'bg-[var(--primary-light)]' : 'bg-white'}
        >
          <div className="py-16 md:py-24">
            <div className="container">
              {/* Category Header */}
              <div className="mb-12">
                <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--text-primary)] mb-4">
                  {category.title}
                </h2>
                <p className="text-lg text-[var(--text-secondary)] max-w-2xl">
                  {category.description}
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {category.services.map((service, sIdx) => (
                  <div
                    key={sIdx}
                    className="bg-white border border-[#e5e5e5] p-8 rounded-sm hover:shadow-lg hover:border-[var(--accent-copper)] transition-all duration-300"
                  >
                    <div className="h-1 w-12 bg-[var(--accent-copper)] mb-4" />
                    <h3 className="text-2xl font-serif font-bold text-[var(--text-primary)] mb-3">
                      {service.name}
                    </h3>
                    <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-3">
                          <CheckCircle size={18} className="text-[var(--accent-copper)] mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-[var(--text-secondary)]">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Why Choose Us */}
      <section className="bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Why Choose CHS Roofing?
            </h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-4">
                <CheckCircle size={24} className="text-[var(--accent-copper)] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">Peter on Every Job</p>
                  <p className="text-gray-300">The owner personally attends every project. No crew leads, no surprises.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle size={24} className="text-[var(--accent-copper)] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">Warranty on All Work</p>
                  <p className="text-gray-300">Every job backed by warranty. We stand behind our craftsmanship.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle size={24} className="text-[var(--accent-copper)] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">Free Estimates</p>
                  <p className="text-gray-300">Transparent pricing with no hidden fees. Free estimates on all projects.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle size={24} className="text-[var(--accent-copper)] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">Bilingual Service</p>
                  <p className="text-gray-300">English and Mandarin support for clear communication with all clients.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle size={24} className="text-[var(--accent-copper)] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">24/7 Emergency Response</p>
                  <p className="text-gray-300">Available anytime for emergency repairs. Same-day response to urgent calls.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--accent-copper-strong)] text-[var(--primary-light)] py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-95">
            Contact us today for a free estimate on your roofing project.
          </p>
          <Button asChild className="bg-[var(--primary-light)] text-[var(--accent-copper-strong)] hover:bg-white font-semibold px-8 py-3 text-lg transition-all duration-200 hover:scale-105">
              <Link href="/contact">Get Free Estimate</Link>
            </Button>
        </div>
      </section>
    </main>
  );
}
