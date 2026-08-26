import { useReveal } from '@/hooks/useReveal';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({ label, title, subtitle, center, light }: SectionHeadingProps) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${center ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      {label && <p className={`section-label ${light ? '!text-gold-400' : ''}`}>{label}</p>}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl leading-tight ${light ? 'text-cream-50' : 'text-coffee-700'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base leading-relaxed ${light ? 'text-cream-200' : 'text-coffee-400'}`}>{subtitle}</p>
      )}
    </div>
  );
}
