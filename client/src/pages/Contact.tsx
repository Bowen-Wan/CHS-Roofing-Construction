/**
 * Contact Page
 * Design: Pacific Northwest Industrial Minimalism
 * Formspree-wired contact form with validation
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SvgDivider } from '@/components/SvgDivider';
import { Phone, Mail, MapPin, Clock, AlertCircle, CheckCircle } from 'lucide-react';

export default function Contact() {
  // Arriving from the Reviews section (/contact?topic=review) pre-fills the form for feedback.
  const isReview = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('topic') === 'review';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: isReview ? 'Customer Review' : '',
    message: isReview ? 'Job type and area: \n\nHow it went: \n\nOK to show my first name and last initial on the website? (yes/no): ' : '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceTypes = [
    'Asphalt Shingle Roofing',
    'Cedar Roofing',
    'Torch-On Roofing',
    'Tile Roofing',
    'Skylight Repair',
    'Gutter & Drainage',
    'Emergency Repair',
    'Painting Services',
    'Customer Review',
    'Other',
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.serviceType) {
      newErrors.serviceType = 'Please select a service type';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please tell us about your project';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide more details (at least 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xgobvldz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          serviceType: formData.serviceType,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', serviceType: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setErrors({ submit: 'Failed to submit form. Please try again.' });
      }
    } catch (error) {
      setErrors({ submit: 'An error occurred. Please try again or call us directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[var(--primary-dark)] text-[var(--text-light)] py-16 md:py-24">
        <div className="container">
          <div className="h-1 w-16 bg-[var(--accent-copper)] mb-6" />
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Get in touch for a free estimate or emergency service. We respond within 1 business day.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 -mb-px pointer-events-none z-0">
          <SvgDivider color="var(--primary-light)" height={80} />
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="relative py-16 md:py-24 z-10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="md:col-span-1">
              <div className="mb-8">
                <div className="h-1 w-12 bg-[var(--accent-copper)] mb-4" />
                <h2 className="text-2xl font-serif font-bold text-[var(--text-primary)] mb-6">
                  Get in Touch
                </h2>
              </div>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4">
                  <Phone size={24} className="text-[var(--accent-copper)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] mb-1">Phone</p>
                    <a
                      href="tel:+17783213385"
                      className="text-[var(--accent-copper-strong)] hover:text-[var(--accent-copper-deep)] transition-colors font-semibold"
                    >
                      778 321 3385
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <Mail size={24} className="text-[var(--accent-copper)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] mb-1">Email</p>
                    <a
                      href="mailto:chspeter2016@gmail.com"
                      className="text-[var(--accent-copper-strong)] hover:text-[var(--accent-copper-deep)] transition-colors font-semibold"
                    >
                      chspeter2016@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <MapPin size={24} className="text-[var(--accent-copper)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] mb-1">Address</p>
                    <p className="text-[var(--text-secondary)]">
                      11808 Woodlynn Court
                      <br />
                      Delta, BC V4E 3G6
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <Clock size={24} className="text-[var(--accent-copper)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] mb-1">Hours</p>
                    <p className="text-[var(--text-secondary)] mb-2">Mon–Fri: 7am–6pm</p>
                    <p className="text-[var(--accent-copper-strong)] font-semibold">24/7 Emergency</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <div className="bg-[var(--primary-light)] border border-[#e5e5e5] p-8 rounded-sm">
                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-sm flex gap-3">
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-green-900">Message sent successfully!</p>
                      <p className="text-sm text-green-700">We will get back to you within 1 business day.</p>
                    </div>
                  </div>
                )}

                {errors.submit && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-sm flex gap-3">
                    <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-red-900">{errors.submit}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] focus:border-transparent transition-all ${
                        errors.name ? 'border-red-500 bg-red-50' : 'border-[#e5e5e5] bg-white'
                      }`}
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] focus:border-transparent transition-all ${
                        errors.email ? 'border-red-500 bg-red-50' : 'border-[#e5e5e5] bg-white'
                      }`}
                      placeholder="your@email.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] focus:border-transparent transition-all ${
                        errors.phone ? 'border-red-500 bg-red-50' : 'border-[#e5e5e5] bg-white'
                      }`}
                      placeholder="(778) 321-3385"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Service Type */}
                  <div>
                    <label htmlFor="serviceType" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      Service Type
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] focus:border-transparent transition-all ${
                        errors.serviceType ? 'border-red-500 bg-red-50' : 'border-[#e5e5e5] bg-white'
                      }`}
                      aria-invalid={!!errors.serviceType}
                      aria-describedby={errors.serviceType ? 'serviceType-error' : undefined}
                    >
                      <option value="">Select a service...</option>
                      {serviceTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.serviceType && (
                      <p id="serviceType-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.serviceType}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] focus:border-transparent transition-all resize-none ${
                        errors.message ? 'border-red-500 bg-red-50' : 'border-[#e5e5e5] bg-white'
                      }`}
                      placeholder="Tell us about your roofing project or emergency..."
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[var(--accent-copper-strong)] text-[var(--primary-light)] hover:bg-[var(--accent-copper-deep)] font-semibold py-3 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Callout */}
      <section className="bg-[var(--primary-dark)] text-[var(--text-light)] py-12 md:py-16">
        <div className="container">
          <div className="flex items-center gap-4">
            <Phone size={32} className="text-[var(--accent-copper)] flex-shrink-0" />
            <div>
              <p className="text-sm uppercase tracking-widest text-[var(--accent-copper-light)] font-semibold mb-1">
                24/7 Emergency
              </p>
              <p className="text-2xl md:text-3xl font-serif font-bold">
                Need immediate help? Call{' '}
                <a href="tel:+17783213385" className="text-[var(--accent-copper-light)] hover:text-white transition-colors">
                  778 321 3385
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
