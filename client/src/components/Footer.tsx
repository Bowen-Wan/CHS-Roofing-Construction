/**
 * Footer Component
 * Design: Pacific Northwest Industrial Minimalism
 * Contact info, hours, service areas
 */

import { Link } from 'wouter';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--primary-dark)] text-[var(--text-light)] py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4 text-[var(--accent-copper-light)]">CHS Roofing</h3>
            <p className="text-sm leading-relaxed text-gray-300 mb-4">
              Professional roofing & construction services serving Metro Vancouver and the Fraser Valley.
            </p>
            <p className="text-xs text-gray-400">
              Owner-operated • Bilingual • 5-10 years experience
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4 text-[var(--accent-copper-light)]">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 flex-shrink-0 text-[var(--accent-copper-light)]" />
                <a href="tel:+17783213385" className="hover:text-[var(--accent-copper-light)] transition-colors">
                  778 321 3385
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-[var(--accent-copper-light)]" />
                <a href="mailto:chspeter2016@gmail.com" className="hover:text-[var(--accent-copper-light)] transition-colors">
                  chspeter2016@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-[var(--accent-copper-light)]" />
                <span>11808 Woodlynn Court<br />Delta, BC V4E 3G6</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4 text-[var(--accent-copper-light)]">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-[var(--accent-copper-light)]" />
                <span>Mon–Fri: 7am–6pm</span>
              </li>
              <li className="text-gray-300">
                <span className="text-[var(--accent-copper-light)] font-semibold">24/7 Emergency</span> response available
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4 text-[var(--accent-copper-light)]">Service Areas</h4>
            <p className="text-sm text-gray-300 mb-3">
              Delta, Surrey, Burnaby, Richmond, Vancouver, White Rock, Coquitlam, Langley, Maple Ridge, Pitt Meadows
            </p>
            <Link href="/areas" className="text-sm text-[var(--accent-copper-light)] hover:text-white transition-colors font-medium">View all areas →</Link>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[var(--accent-copper)] to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
          <p>&copy; 2026 CHS Roofing & Construction Co., Ltd. All rights reserved.</p>
          <p className="mt-4 md:mt-0">
            Serving Metro Vancouver with bilingual support (English & Mandarin)
          </p>
        </div>
      </div>
    </footer>
  );
}
