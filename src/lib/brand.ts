export const brand = {
  name: 'Indian Furnitures',
  tagline: 'Furniture That Makes Your House Feel Like Home',
  phone: '+91 98765 43210',
  phoneDigits: '919876543210',
  email: 'hello@indianfurnitures.in',
  address: 'No. 24, GST Road, Tambaram, Chennai, Tamil Nadu – 600045, India',
  hours: [
    { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
    { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
    { day: 'Sunday', time: '12:00 PM – 5:00 PM' },
  ],
  socials: {
    instagram: '#',
    facebook: '#',
    pinterest: '#',
  },
};

export function waLink(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${brand.phoneDigits}?text=${text}`;
}
