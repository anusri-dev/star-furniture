import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Clock } from 'lucide-react';
import { brand } from '@/lib/brand';

export default function Footer() {
  return (
    <footer className="bg-coffee-800 text-cream-200">
      <div className="container-px py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl text-cream-50">{brand.name}</h3>
            <p className="text-[9px] tracking-super uppercase text-gold-400 mt-1">Premium Furniture</p>
            <p className="mt-5 text-sm leading-relaxed text-cream-300 max-w-xs">
              Handcrafted furniture for those who appreciate timeless design, honest materials, and the quiet luxury of things made well.
            </p>
            <div className="flex gap-3 mt-6">
              <a href={brand.socials.instagram} aria-label="Instagram" className="w-10 h-10 flex items-center justify-center border border-cream-300/20 hover:border-gold-400 hover:text-gold-400 transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={brand.socials.facebook} aria-label="Facebook" className="w-10 h-10 flex items-center justify-center border border-cream-300/20 hover:border-gold-400 hover:text-gold-400 transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-sans font-medium tracking-widest uppercase text-gold-400 mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-gold-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link to="/shop" className="hover:text-gold-400 transition-colors">Shop Collection</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-400 transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-sans font-medium tracking-widest uppercase text-gold-400 mb-5">Collections</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop?category=Sofas" className="hover:text-gold-400 transition-colors">Sofas</Link></li>
              <li><Link to="/shop?category=Beds" className="hover:text-gold-400 transition-colors">Beds</Link></li>
              <li><Link to="/shop?category=Dining+Tables" className="hover:text-gold-400 transition-colors">Dining Tables</Link></li>
              <li><Link to="/shop?category=Office+Furniture" className="hover:text-gold-400 transition-colors">Office Furniture</Link></li>
              <li><Link to="/shop" className="hover:text-gold-400 transition-colors">View All</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-sans font-medium tracking-widest uppercase text-gold-400 mb-5">Showroom</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-400" />
                <span>{brand.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0 text-gold-400" />
                <span>{brand.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0 text-gold-400" />
                <span>{brand.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-400" />
                <span>Mon–Sat: 9AM–7PM<br />Sun: 12PM–5PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cream-300/10">
        <div className="container-px py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-400">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved. A demo website for presentation purposes.</p>
          <p className="tracking-wide">Crafted with intention · Fictional brand</p>
        </div>
      </div>
    </footer>
  );
}
