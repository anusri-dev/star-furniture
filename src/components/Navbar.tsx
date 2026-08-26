import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { brand } from '@/lib/brand';
import { useScrollPosition } from '@/hooks/useReveal';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/shop', label: 'Shop' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollPosition();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-premium ${
        solid ? 'bg-cream-50/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex items-center justify-between h-20 lg:h-24">
        <Link to="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className={`font-serif text-xl lg:text-2xl tracking-wide ${solid ? 'text-coffee-700' : 'text-cream-50'}`}>
            {brand.name}
          </span>
          <span className={`text-[9px] tracking-super uppercase mt-0.5 ${solid ? 'text-gold-600' : 'text-gold-400'}`}>
            Premium Furniture
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-10">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `text-xs font-sans font-medium tracking-widest uppercase transition-colors duration-300 relative py-2 ${
                    solid ? 'text-coffee-600' : 'text-cream-50'
                  } hover:text-gold-600 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-gold-500 after:transition-all after:duration-500 ${
                    isActive ? 'after:w-full text-gold-600' : 'after:w-0'
                  } hover:after:w-full`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link to="/contact" className={solid ? 'btn-outline' : 'inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-cream-50/60 text-cream-50 text-xs font-sans font-medium tracking-widest uppercase rounded-none transition-all duration-500 ease-premium hover:bg-cream-50 hover:text-coffee-700'}>
            Visit Showroom
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 -mr-2 ${solid ? 'text-coffee-700' : 'text-cream-50'}`}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-premium bg-cream-50 ${
          open ? 'max-h-[420px] border-t border-cream-200' : 'max-h-0'
        }`}
      >
        <ul className="container-px py-6 flex flex-col gap-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-3 text-sm font-sans font-medium tracking-widest uppercase border-b border-cream-200/60 transition-colors ${
                    isActive ? 'text-gold-600' : 'text-coffee-600'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-4">
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-outline w-full">
              Visit Showroom
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
