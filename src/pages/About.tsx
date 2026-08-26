import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Award, Leaf, Hammer } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const values = [
  { icon: Award, title: 'Quality Above All', text: 'We never compromise on materials or construction. If it cannot last decades, we do not make it.' },
  { icon: Leaf, title: 'Respect for Nature', text: 'FSC-certified timber, natural fabrics, and a zero-waste workshop. Beautiful furniture should not cost the earth.' },
  { icon: Heart, title: 'Customer First', text: 'From consultation to delivery, we treat every client the way we would want to be treated — with honesty and care.' },
  { icon: Hammer, title: 'Honest Craft', text: 'We build by hand, not by shortcut. Dovetails, mortise-and-tenon, hand-rubbed finishes — the way it should be.' },
];

const materials = [
  { name: 'Teak Wood', desc: 'Durable, beautiful grain, ages gracefully', image: 'https://images.pexels.com/photos/313776/pexels-photo-313776.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Acacia Wood', desc: 'Rich, dark tones, heirloom-grade hardwood', image: 'https://images.pexels.com/photos/11127339/pexels-photo-11127339.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Cotton-Linen', desc: 'Naturally dyed, soft, and extraordinarily durable', image: 'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Makrana Marble', desc: 'Hand-selected slabs with unique veining', image: 'https://images.pexels.com/photos/7195569/pexels-photo-7195569.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

export default function About() {
  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Furniture showroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 to-coffee-900/20" />
        </div>
        <div className="relative container-px z-10 pb-16">
          <p className="text-gold-400 text-xs font-sans font-medium tracking-super uppercase mb-4 animate-fadeUp">Our Story</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-cream-50 font-serif animate-fadeUp" style={{ animationDelay: '0.15s' }}>
            Indian Furnitures
          </h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 lg:py-28">
        <div className="container-px grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <StoryImage />
          <div>
            <SectionHeading
              label="Est. 2001"
              title="A Workshop, Not a Factory"
            />
            <div className="mt-6 space-y-4 text-coffee-500 leading-relaxed">
              <p>
                Indian Furnitures began as a small workshop on GST Road in Tambaram, Chennai, where our founder, a third-generation viswakarma craftsman, set out to make furniture the way his grandfather had — by hand, with solid wood, and without compromise.
              </p>
              <p>
                Twenty-five years later, that workshop has grown into a showroom and atelier, but the philosophy has not changed. We still build each piece to order. We still source our timber from the same certified forests. And we still believe that the best furniture is the kind you do not have to replace.
              </p>
              <p>
                Today, our team of artisans, designers, and consultants work with homeowners, interior designers, and architects across the country — but every piece still passes through the same hands, the same standards, and the same workshop where it all began.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-20 lg:py-28 bg-cream-100">
        <div className="container-px">
          <SectionHeading
            label="The Craft"
            title="Built by Hand, Made to Last"
            subtitle="Every piece of Indian Furnitures furniture passes through the hands of artisans who have spent decades perfecting their craft."
            center
          />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Selection', text: 'Each board of hardwood is hand-selected for grain, colour, and structural integrity. We reject more timber than we accept.' },
              { num: '02', title: 'Joinery', text: 'Dovetail, mortise-and-tenon, and dowel joints — cut by hand and assembled without nails or staples. Joints that tighten with age.' },
              { num: '03', title: 'Finishing', text: 'Hand-rubbed oils and natural waxes that penetrate the wood, protecting it while letting the grain breathe and deepen over time.' },
            ].map((step, i) => (
              <CraftStep key={step.num} step={step} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-20 lg:py-28">
        <div className="container-px">
          <SectionHeading
            label="The Materials"
            title="Only the Best Will Do"
            subtitle="We work with a short list of materials, chosen for their beauty, durability, and environmental responsibility."
            center
          />
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {materials.map((m, i) => (
              <MaterialCard key={m.name} m={m} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-coffee-700">
        <div className="container-px">
          <SectionHeading
            label="What We Stand For"
            title="Our Mission & Values"
            subtitle="These principles guide every decision we make, from the timber we select to the way we treat our customers."
            center
            light
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <ValueCard key={v.title} v={v} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer First */}
      <section className="py-20 lg:py-28">
        <div className="container-px grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeading
              label="Our Promise"
              title="A Customer-First Approach"
            />
            <p className="mt-6 text-coffee-500 leading-relaxed">
              Buying furniture is an investment — in your home, your comfort, and your daily life. We honour that by walking with you through every step, from the first conversation to the final placement in your home.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Free in-home or virtual design consultation',
                'Custom sizing, fabrics, and finishes on every piece',
                'White-glove delivery and professional assembly',
                '10-year structural warranty on all frames and joints',
                'Lifetime repair service — we fix what we build, forever',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-coffee-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-2.5 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="mt-10 btn-primary">
              Start a Conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="image-zoom overflow-hidden aspect-[4/5] lg:aspect-[5/6]">
            <img src="https://images.pexels.com/photos/5466227/pexels-photo-5466227.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Artisan at work" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}

function StoryImage() {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} grid grid-cols-2 gap-4`}>
      <div className="image-zoom overflow-hidden aspect-[3/4]">
        <img src="https://images.pexels.com/photos/313773/pexels-photo-313773.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Workshop" loading="lazy" className="w-full h-full object-cover" />
      </div>
      <div className="image-zoom overflow-hidden aspect-[3/4] mt-10">
        <img src="https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Showroom interior" loading="lazy" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}

function CraftStep({ step, delay }: { step: { num: string; title: string; text: string }; delay: number }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} relative`} style={{ transitionDelay: `${delay}s` }}>
      <p className="font-serif text-5xl text-gold-500/30 mb-4">{step.num}</p>
      <h3 className="text-xl font-serif text-coffee-700 mb-3">{step.title}</h3>
      <p className="text-sm text-coffee-400 leading-relaxed">{step.text}</p>
    </div>
  );
}

function MaterialCard({ m, delay }: { m: typeof materials[0]; delay: number }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} group`} style={{ transitionDelay: `${delay}s` }}>
      <div className="image-zoom overflow-hidden aspect-square">
        <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover" />
      </div>
      <h3 className="mt-4 font-serif text-lg text-coffee-700">{m.name}</h3>
      <p className="text-xs text-coffee-400 mt-1 leading-relaxed">{m.desc}</p>
    </div>
  );
}

function ValueCard({ v, delay }: { v: typeof values[0]; delay: number }) {
  const { ref, visible } = useReveal();
  const Icon = v.icon;
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center`} style={{ transitionDelay: `${delay}s` }}>
      <div className="w-14 h-14 mx-auto flex items-center justify-center border border-gold-400/40 rounded-full text-gold-400">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="mt-5 font-serif text-lg text-cream-50">{v.title}</h3>
      <p className="mt-3 text-sm text-cream-300 leading-relaxed">{v.text}</p>
    </div>
  );
}
