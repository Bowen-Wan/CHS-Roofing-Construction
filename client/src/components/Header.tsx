/**
 * Header Component
 * Design: Pacific Northwest Industrial Minimalism
 * Navigation with copper accent, clean typography
 */

import { Link } from 'wouter';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Service Areas', href: '/areas' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[var(--primary-light)] border-b border-[#e5e5e5] shadow-sm">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/">
          <a className="flex flex-col gap-0.5 group">
            <span className="text-2xl font-bold text-[var(--text-primary)] font-serif">CHS</span>
            <span className="text-xs font-semibold text-[var(--accent-copper)] tracking-widest">ROOFING</span>
            <div className="h-0.5 w-12 bg-[var(--accent-copper)] transform origin-left transition-transform duration-300 group-hover:scale-x-110" />
          </a>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className="text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-copper)]">
                {item.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <Link href="/contact">
          <a className="hidden md:block">
            <Button
              className="bg-[var(--accent-copper)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-dark)] transition-all duration-200 font-semibold"
            >
              Free Estimate
            </Button>
          </a>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-[var(--text-primary)] hover:text-[var(--accent-copper)] transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-[#e5e5e5] bg-[var(--primary-light)]">
          <div className="container py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className="block text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-copper)] transition-colors py-2 border-l-4 border-transparent hover:border-[var(--accent-copper)] pl-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Link href="/contact">
              <a onClick={() => setMobileMenuOpen(false)}>
                <Button
                  className="w-full bg-[var(--accent-copper)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-dark)] transition-all duration-200 font-semibold mt-2"
                >
                  Free Estimate
                </Button>
              </a>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
