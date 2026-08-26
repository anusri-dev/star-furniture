import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { brand, waLink } from '@/lib/brand';
import { submitEnquiry } from '@/lib/supabase';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from '@/components/SectionHeading';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    const result = await submitEnquiry(form);
    if (result.success) {
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('error');
      setErrorMsg(result.error ?? 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Header */}
      <section className="py-16 lg:py-20 bg-cream-100">
        <div className="container-px text-center max-w-3xl mx-auto">
          <p className="section-label">Get in Touch</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-coffee-700 font-serif">Contact Us</h1>
          <p className="mt-6 text-coffee-400 leading-relaxed">
            Visit our showroom, send us a message, or chat with us on WhatsApp. Our team is here to help you find the perfect pieces for your home.
          </p>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-16 lg:py-20">
        <div className="container-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Phone, label: 'Call Us', value: brand.phone, href: `tel:${brand.phoneDigits}` },
            { icon: Mail, label: 'Email Us', value: brand.email, href: `mailto:${brand.email}` },
            { icon: MapPin, label: 'Showroom', value: brand.address },
            { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: waLink(`Hello ${brand.name}, I'd like to enquire about your furniture.`) },
          ].map((c, i) => (
            <ContactCard key={c.label} {...c} delay={i * 0.08} />
          ))}
        </div>
      </section>

      {/* Form + info */}
      <section className="pb-20 lg:pb-28">
        <div className="container-px grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <div>
            <SectionHeading label="Send a Message" title="We'd Love to Hear From You" />
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Full Name" name="name" value={form.name} onChange={handleChange} required />
                <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Phone (optional)" name="phone" value={form.phone} onChange={handleChange} />
                <Field label="Subject (optional)" name="subject" value={form.subject} onChange={handleChange} />
              </div>
              <div>
                <label className="block text-xs font-sans font-medium tracking-widest uppercase text-coffee-600 mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-cream-100 border border-cream-200 text-coffee-700 text-sm focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  placeholder="Tell us what you're looking for..."
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 bg-gold-500/10 border border-gold-500/30 text-coffee-700 animate-slideDown">
                  <CheckCircle2 className="w-5 h-5 text-gold-600 flex-shrink-0" />
                  <p className="text-sm">Thank you! Your message has been sent. We'll be in touch within 24 hours.</p>
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 bg-terracotta-500/10 border border-terracotta-500/30 text-terracotta-600 animate-slideDown">
                  <p className="text-sm">{errorMsg}</p>
                </div>
              )}

              <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full sm:w-auto disabled:opacity-50">
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Info sidebar */}
          <div className="lg:pl-8">
            <SectionHeading label="Visit Our Showroom" title="Come and See Us" />
            <div className="mt-8 space-y-6">
              {/* Map placeholder */}
              <div className="relative aspect-[16/10] bg-cream-200 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-cream-100">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-gold-600 mx-auto mb-3" />
                    <p className="text-sm text-coffee-500">{brand.address}</p>
                    <p className="text-xs text-coffee-400 mt-1">Embedded map placeholder</p>
                  </div>
                </div>
                {/* Decorative grid lines */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'linear-gradient(#D2C2A2 1px, transparent 1px), linear-gradient(90deg, #D2C2A2 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }} />
              </div>

              {/* Business hours */}
              <div className="bg-cream-100 p-6">
                <div className="flex items-center gap-3 mb-5">
                  <Clock className="w-5 h-5 text-gold-600" />
                  <h3 className="font-serif text-lg text-coffee-700">Business Hours</h3>
                </div>
                <ul className="space-y-3">
                  {brand.hours.map((h) => (
                    <li key={h.day} className="flex justify-between text-sm border-b border-cream-200/60 pb-3 last:border-0 last:pb-0">
                      <span className="text-coffee-500">{h.day}</span>
                      <span className="text-coffee-600 font-medium">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={waLink(`Hello ${brand.name}, I'd like to enquire about your furniture collection.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full px-8 py-4 bg-[#25D366] text-white text-xs font-sans font-medium tracking-widest uppercase transition-all duration-500 ease-premium hover:bg-[#1da851]"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, name, type = 'text', value, onChange, required }: {
  label: string; name: string; type?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-sans font-medium tracking-widest uppercase text-coffee-600 mb-2">
        {label}{required && <span className="text-terracotta-500"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 bg-cream-100 border border-cream-200 text-coffee-700 text-sm focus:outline-none focus:border-gold-500 transition-colors"
      />
    </div>
  );
}

function ContactCard({ icon: Icon, label, value, href, delay }: {
  icon: React.ComponentType<{ className?: string }>; label: string; value: string; href?: string; delay: number;
}) {
  const { ref, visible } = useReveal();
  const content = (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} group h-full bg-cream-100 p-6 text-center transition-all duration-500 hover:bg-cream-200`} style={{ transitionDelay: `${delay}s` }}>
      <div className="w-12 h-12 mx-auto flex items-center justify-center border border-gold-500/30 rounded-full text-gold-600 mb-4 transition-all duration-500 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-cream-50">
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-xs font-sans font-medium tracking-widest uppercase text-coffee-600 mb-2">{label}</p>
      <p className="text-sm text-coffee-400 leading-relaxed">{value}</p>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block h-full">{content}</a>
  ) : content;
}
