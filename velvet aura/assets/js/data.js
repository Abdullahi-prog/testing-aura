/* ======================================================
   BRAND SETTINGS
   All reusable business content lives here.
====================================================== */
export const brand = {
  name: 'Velvet Aura',
  tagline: 'Luxury beauty rituals for radiant modern women.',
  phone: '+234 (810) 580-0334',
  email: 'hello@velvetaura.studio',
  address: '128 Rose Atelier Avenue, New York, NY 10012',
  whatsapp: 'https://wa.me/+2348105860334',
  developer: 'ABDULLAHI'
};

/* ======================================================
   IMAGE PATH HELPER
   Every image path is local and points to assets/images/...
====================================================== */
const image = (src, alt) => ({
  src,
  alt
});

/* ======================================================
   HERO SECTION IMAGES
====================================================== */
export const heroImages = [
  image('assets/images/hero/lounge-saloon2.jpg', 'Luxury pink beauty salon lounge with velvet chairs'),
  image('assets/images/hero/lounge-saloon2.jpg', 'Expert stylist finishing glossy salon hair')
];

/* ======================================================
   FEATURED SERVICES / SERVICE MENU
====================================================== */
export const services = [
  { id: 'silk-blowout', category: 'Hair', title: 'Silk Signature Blowout', description: 'Mirror-shine styling with hydration mist, scalp refresh, and soft movement.', duration: '55 min', price: '$95', image: image('assets/images/services/silk-signature-blowout.svg', 'Glossy brunette silk blowout hairstyle') },
  { id: 'rose-facial', category: 'Facials', title: 'Rose Quartz Radiance Facial', description: 'A brightening facial with sculpting massage, oxygen infusion, and dewy finish.', duration: '75 min', price: '$165', image: image('assets/images/services/rose-quartz-facial.svg', 'Luxury rose quartz facial treatment') },
  { id: 'velvet-nails', category: 'Nails', title: 'Velvet Gel Manicure', description: 'Cuticle care, strengthening base, hand polish, and long-wear gel color.', duration: '50 min', price: '$72', image: image('assets/images/services/velvet-gel-manicure.svg', 'Elegant blush gel manicure') },
  { id: 'bridal-glam', category: 'Makeup', title: 'Soft Bridal Glam', description: 'Camera-ready complexion, romantic eyes, lashes, and veil-proof setting.', duration: '90 min', price: '$240', image: image('assets/images/services/soft-bridal-glam.svg', 'Soft bridal glam makeup look') },
  { id: 'aroma-massage', category: 'Massage', title: 'Aroma Melt Massage', description: 'Slow pressure, warm oils, and shoulder release for full-body calm.', duration: '80 min', price: '$185', image: image('assets/images/services/aroma-melt-massage.svg', 'Spa massage room with warm oils') },
  { id: 'lash-lift', category: 'Lashes', title: 'Lash Lift & Tint', description: 'Natural curl, deep tint, and nourishing finish for effortless mornings.', duration: '45 min', price: '$88', image: image('assets/images/services/lash-lift-tint.svg', 'Close up of lifted tinted lashes') },
  { id: 'waxing-suite', category: 'Waxing', title: 'Silk Smooth Waxing', description: 'Comfort-focused waxing with soothing botanicals and calm private rooms.', duration: '35 min', price: '$54', image: image('assets/images/services/silk-smooth-waxing.svg', 'Premium waxing treatment room') },
  { id: 'spa-ritual', category: 'Spa', title: 'Champagne Spa Ritual', description: 'Body polish, mineral soak, warm wrap, and finishing body veil.', duration: '110 min', price: '$260', image: image('assets/images/services/champagne-spa-ritual.svg', 'Luxury spa ritual bath with petals') }
];

/* ======================================================
   ABOUT SECTION
====================================================== */
export const about = {
  image: image('assets/images/about/salon-founder-consultation.svg', 'Salon founder consulting with a client'),
  story: 'Velvet Aura was created as a calm, couture-inspired beauty house where every detail feels intentional: soft lighting, highly trained specialists, clean products, and treatments that make clients feel unmistakably cared for.',
  highlights: ['Private consultation with every appointment', 'Editorial-level finishing for everyday clients', 'Botanical formulas and premium professional products']
};

/* ======================================================
   TEAM MEMBERS
====================================================== */
export const team = [
  { name: 'Amara Bellamy', role: 'Creative Hair Director', bio: 'Known for sculpted layers, luminous color, and runway-polished blowouts.', image: image('assets/images/team/amara-bellamy.svg', 'Portrait of Amara Bellamy hair director') },
  { name: 'Celeste Monroe', role: 'Lead Skin Therapist', bio: 'Specializes in glow facials, sculpting massage, and sensitive-skin protocols.', image: image('assets/images/team/celeste-monroe.svg', 'Portrait of Celeste Monroe skin therapist') },
  { name: 'Nadia Laurent', role: 'Bridal Makeup Artist', bio: 'Creates romantic glam that photographs beautifully and wears comfortably.', image: image('assets/images/team/nadia-laurent.svg', 'Portrait of Nadia Laurent makeup artist') },
  { name: 'Serena Vale', role: 'Nail Art Specialist', bio: 'Delivers minimalist nail art, gel extensions, and clean couture manicures.', image: image('assets/images/team/serena-vale.svg', 'Portrait of Serena Vale nail specialist') }
];

/* ======================================================
   BEFORE & AFTER TRANSFORMATIONS
====================================================== */
export const transformations = [
  { title: 'Gloss Revival Color Melt', before: image('assets/images/before-after/color-melt-before.svg', 'Before color correction salon hair'), after: image('assets/images/before-after/color-melt-after.svg', 'After glossy color melt salon hair') },
  { title: 'Soft Bridal Radiance', before: image('assets/images/before-after/bridal-before.svg', 'Before bridal makeup transformation'), after: image('assets/images/before-after/bridal-after.svg', 'After soft bridal makeup transformation') }
];

/* ======================================================
   FEATURED BEAUTY PRODUCTS
====================================================== */
export const products = [
  { name: 'Rose Silk Hair Veil', price: '$42', description: 'Weightless shine serum for frizz control and gloss.', image: image('assets/images/products/rose-silk-hair-veil.svg', 'Rose Silk Hair Veil product bottle') },
  { name: 'Petal Cloud Cleanser', price: '$38', description: 'Cream cleanser with chamomile and rose water.', image: image('assets/images/products/petal-cloud-cleanser.svg', 'Petal Cloud Cleanser luxury skincare') },
  { name: 'Velvet Repair Mask', price: '$56', description: 'Weekly bond-care mask for colored and heat-styled hair.', image: image('assets/images/products/velvet-repair-mask.svg', 'Velvet Repair Mask hair treatment jar') },
  { name: 'Aura Cuticle Elixir', price: '$24', description: 'Nourishing oil for glossy nails and soft cuticles.', image: image('assets/images/products/aura-cuticle-elixir.svg', 'Aura Cuticle Elixir nail oil') }
];

/* ======================================================
   INSTAGRAM / TRENDING IMAGE GRID
====================================================== */
export const instagram = Array.from({ length: 10 }, (_, index) => ({
  id: `insta-${index + 1}`,
  label: ['Blush blonde', 'Salon corner', 'Chrome nails', 'Facial glow', 'Bridal waves', 'Spa tray', 'Makeup detail', 'Pink interior', 'Soft balayage', 'Lash detail'][index],
  image: image(`assets/images/instagram/instagram-${index + 1}.svg`, `Camera salon moment ${index + 1}`)
}));

/* ======================================================
   GALLERY IMAGES
====================================================== */
export const galleryCategories = ['Hair', 'Makeup', 'Spa', 'Nails', 'Interior', 'Bridal'];
export const gallery = Array.from({ length: 24 }, (_, index) => {
  const category = galleryCategories[index % galleryCategories.length];
  return {
    id: `gallery-${index + 1}`,
    category,
    title: `${category} Look ${index + 1}`,
    image: image(`assets/images/gallery/${category.toLowerCase()}-${index + 1}.svg`, `${category} salon gallery image ${index + 1}`)
  };
});

/* ======================================================
   TESTIMONIALS
====================================================== */
export const testimonials = [
  { name: 'Maribel Santos', role: 'Monthly color client', quote: 'Every visit feels private, polished, and deeply relaxing. My hair has never looked this expensive.', rating: 5, image: image('assets/images/testimonials/maribel-santos.svg', 'Portrait of Maribel Santos') },
  { name: 'Kendra Whitfield', role: 'Bride', quote: 'My wedding makeup survived tears, dancing, and flash photography. The team was calm and flawless.', rating: 5, image: image('assets/images/testimonials/kendra-whitfield.svg', 'Portrait of Kendra Whitfield') },
  { name: 'Alina Brooks', role: 'Facial member', quote: 'The glow facial is my reset ritual. The space, service, and results are all premium.', rating: 5, image: image('assets/images/testimonials/alina-brooks.svg', 'Portrait of Alina Brooks') }
];

/* ======================================================
   BEAUTY TIPS / BLOG CARDS
====================================================== */
export const blogPosts = [
  { title: 'How to Keep a Blowout Glossy for Five Days', excerpt: 'Our stylists share pillowcase, brush, and dry shampoo rituals for soft movement.', image: image('assets/images/blog/glossy-blowout-tips.svg', 'Glossy salon blowout tips') },
  { title: 'The Quiet Luxury Nail Colors Clients Love', excerpt: 'A curated edit of creamy pinks, sheer milks, and rose-brown tones.', image: image('assets/images/blog/quiet-luxury-nails.svg', 'Quiet luxury manicure colors') },
  { title: 'What to Book Before a Big Event', excerpt: 'A calm timeline for facials, color, lashes, nails, and final glam.', image: image('assets/images/blog/event-beauty-timeline.svg', 'Beauty preparation for a big event') }
];

/* ======================================================
   MEMBERSHIP PLANS
====================================================== */
export const plans = [
  { name: 'Silver', price: '$99/mo', features: ['Monthly blowout', 'Priority rebooking', '10% product savings'] },
  { name: 'Gold', price: '$189/mo', featured: true, features: ['Monthly facial or hair ritual', 'Complimentary nail refresh', '15% product savings'] },
  { name: 'Premium', price: '$320/mo', features: ['Two luxury services monthly', 'Private event styling rate', '20% product savings'] }
];

/* ======================================================
   FREQUENTLY ASKED QUESTIONS
====================================================== */
export const faqs = [
  { q: 'Should I arrive early for my first appointment?', a: 'Please arrive ten minutes early so your specialist can review your goals, lifestyle, and product sensitivities.' },
  { q: 'Do you offer bridal trial appointments?', a: 'Yes. We recommend a trial eight to twelve weeks before the wedding date for hair, makeup, or both.' },
  { q: 'Can I book multiple services together?', a: 'Absolutely. Choose your primary service on the booking page and add notes so our concierge can coordinate timing.' },
  { q: 'Which products do you use?', a: 'We use premium professional hair, skin, and nail formulas selected for performance, comfort, and a polished finish.' }
];

/* ======================================================
   TRUSTED STATISTICS
====================================================== */
export const stats = [
  { label: 'Clients Served', value: 12800 },
  { label: 'Years Experience', value: 14 },
  { label: 'Beauty Specialists', value: 18 },
  { label: 'Awards Won', value: 27 }
];

/* ======================================================
   ABOUT PAGE TIMELINE
====================================================== */
export const timeline = [
  { year: '2012', title: 'The first blush suite opened', text: 'A three-chair salon focused on personal service and beautiful finishes.' },
  { year: '2017', title: 'Spa rituals launched', text: 'Facials, massage, and body treatments joined the salon menu.' },
  { year: '2022', title: 'Editorial bridal team formed', text: 'Our artists began serving luxury weddings and private events.' },
  { year: '2026', title: 'The Velvet Aura flagship', text: 'A bigger studio with private suites, product bar, and concierge booking.' }
];

/* ======================================================
   BUSINESS HOURS
====================================================== */
export const hours = [
  'Monday–Friday: 9:00 AM – 8:00 PM',
  'Saturday: 9:00 AM – 6:00 PM',
  'Sunday: Private bridal appointments'
];
