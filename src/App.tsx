import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Clock, 
  Instagram, 
  Menu as MenuIcon, 
  X, 
  ArrowRight,
  Phone,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, GALLERY_IMAGES, CONTACT_INFO } from './data.ts';
import type { MenuItem, MenuCategory } from './data.ts';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHome, setIsHome] = useState(true);

  useEffect(() => {
    // Check if the hero section exists to determine if we are on the "Home" page
    // This allows the navbar to adapt if used on pages without the hero header
    setIsHome(!!document.getElementById('hero'));
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if we should show the solid white background
  // 1. If scrolled down
  // 2. If NOT on the home page (no hero section)
  // 3. If the mobile menu is open (for better visibility/contrast)
  const showSolidNav = isScrolled || !isHome || isMobileMenuOpen;

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        showSolidNav ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#" className={`font-serif text-2xl font-bold tracking-tight ${showSolidNav ? 'text-navy-900' : 'text-white'}`}>
          Roemah Kantja
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium hover:text-gold-500 transition-colors ${
                showSolidNav ? 'text-navy-800' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={CONTACT_INFO.whatsapp} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              showSolidNav 
                ? 'bg-navy-800 text-white hover:bg-navy-900' 
                : 'bg-white text-navy-900 hover:bg-gold-500 hover:text-white'
            }`}
          >
            Order Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-current"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={showSolidNav ? 'text-navy-900' : 'text-white'} />
          ) : (
            <MenuIcon className={showSolidNav ? 'text-navy-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-1/2 bg-white shadow-2xl z-[60] md:hidden flex flex-col p-6 space-y-6"
            >
              <div className="flex justify-end">
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-navy-900 hover:text-gold-500 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    className="text-navy-900 text-lg font-medium py-2 border-b border-gray-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href={CONTACT_INFO.whatsapp}
                  className="mt-4 w-full bg-navy-800 text-white text-center py-3 rounded-lg font-semibold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Order via WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000" 
          alt="Coffee shop interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-900/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-6">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block text-gold-500 font-medium tracking-widest text-sm md:text-base uppercase"
        >
          Welcome to
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
        >
          Roemah Kantja
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light"
        >
          8erkah Dalem — A place where specialty coffee meets comfort food in a warm, cozy atmosphere.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
        >
          <a 
            href="#menu" 
            className="px-8 py-3 bg-gold-500 text-navy-900 rounded-full font-semibold hover:bg-gold-600 transition-colors w-full sm:w-auto"
          >
            Explore Menu
          </a>
          <a 
            href={CONTACT_INFO.whatsapp} 
            className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-full font-semibold hover:bg-white hover:text-navy-900 transition-all w-full sm:w-auto flex items-center justify-center gap-2"
          >
            Book a Table <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-beige-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000" 
                alt="Barista pouring coffee" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 bg-white p-6 rounded-xl shadow-lg hidden md:block">
              <p className="font-serif text-3xl font-bold text-gold-600">4.9</p>
              <p className="text-sm text-gray-600">Average Rating</p>
              <div className="flex text-gold-500 mt-2">★★★★★</div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-gold-600 font-semibold uppercase tracking-wider text-sm">Our Story</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900">
              More than just a <br/> cup of coffee
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Located at {CONTACT_INFO.address}, Roemah Kantja is designed to be your second home. We believe that great coffee brings people together. 
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              "8erkah Dalem" isn't just a tagline; it's our philosophy of serving blessings in every cup and plate. Whether you're here for a morning caffeine fix, a casual business meeting, or a dinner with friends, we promise warmth and quality.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-3">
                <Clock className="text-gold-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-navy-900">Open Hours</h4>
                  <p className="text-sm text-gray-600">{CONTACT_INFO.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-gold-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-navy-900">Location</h4>
                  <p className="text-sm text-gray-600">Temple Highway 316</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturedMenu = () => {
  const featuredItems = MENU_ITEMS.filter((item: MenuItem) => item.featured).slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-600 font-semibold uppercase tracking-wider text-sm">Discover</span>
          <h2 className="font-serif text-4xl font-bold text-navy-900 mt-2">Roemah's Favorites</h2>
          <p className="text-gray-600 mt-4">Curated selection of our best-selling coffee and dishes.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredItems.map((item: MenuItem, index: number) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-navy-900 shadow-sm">
                  {item.price}
                </div>
              </div>
              <h3 className="text-xl font-serif font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                {item.name}
              </h3>
              <p className="text-gray-500 mt-2 line-clamp-2">{item.description}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a 
            href="#menu" 
            className="inline-flex items-center gap-2 text-navy-900 font-semibold border-b-2 border-gold-500 pb-1 hover:text-gold-600 transition-colors"
          >
            View Full Menu <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

const FullMenu = () => {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0].id);
  
  const filteredItems = MENU_ITEMS.filter((item: MenuItem) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-beige-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-bold text-navy-900">Our Menu</h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {MENU_CATEGORIES.map((category: MenuCategory) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-navy-800 text-white shadow-lg shadow-navy-200'
                  : 'bg-white text-gray-600 hover:bg-gold-50'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {filteredItems.map((item: MenuItem) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex gap-4 items-center"
              >
                <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-navy-900 text-lg">{item.name}</h3>
                    <span className="text-gold-600 font-bold">{item.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">{item.description}</p>
                  <a 
                    href={`${CONTACT_INFO.whatsapp}?text=I want to order ${item.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-navy-800 uppercase tracking-wide border border-navy-100 rounded-lg px-3 py-1 hover:bg-navy-50 inline-block transition-colors"
                  >
                    + Add to Order
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-gold-600 font-semibold uppercase tracking-wider text-sm">Vibes</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mt-2">Life at Roemah</h2>
          </div>
          <a 
            href={CONTACT_INFO.instagram} 
            className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-navy-900"
          >
            <Instagram size={18} /> @roemahkantja
          </a>
        </div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {GALLERY_IMAGES.map((src: string, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="break-inside-avoid rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <img src={src} alt="Gallery" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <a href={CONTACT_INFO.instagram} className="inline-flex items-center gap-2 text-navy-900 font-medium">
            <Instagram size={18} /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="location" className="py-20 bg-navy-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-navy-800/50 rounded-l-full blur-3xl -mr-32" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-bold">Visit Us</h2>
            <p className="text-gray-300 text-lg">
              We'd love to serve you. Come drop by for a cup of coffee and stay for the vibes.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center shrink-0 text-gold-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Address</h4>
                  <p className="text-gray-300">{CONTACT_INFO.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center shrink-0 text-gold-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Opening Hours</h4>
                  <p className="text-gray-300">{CONTACT_INFO.hours}</p>
                  <p className="text-gray-400 text-sm mt-1">Everyday</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center shrink-0 text-gold-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Contact</h4>
                  <a href={CONTACT_INFO.whatsapp} className="text-gray-300 hover:text-white transition-colors block">WhatsApp Order / Reservation</a>
                </div>
              </div>
            </div>

            <div className="pt-6">
               <a 
                 href={CONTACT_INFO.whatsapp} 
                 className="inline-flex items-center justify-center px-8 py-4 bg-gold-500 text-navy-900 font-bold rounded-lg hover:bg-gold-600 transition-all w-full md:w-auto"
               >
                 Reserve a Table via WhatsApp
               </a>
            </div>
          </div>
          
          <div className="h-[400px] bg-gray-200 rounded-2xl overflow-hidden relative">
            {/* Placeholder for Map */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.0782753303166!2d110.3644983153767!3d-7.781524679368521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5840d048450f%3A0x673994519985923b!2sYogyakarta%2C%20Yogyakarta%20City%2C%20Special%20Region%20of%20Yogyakarta!5e0!3m2!1sen!2sid!4v1652758178942!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Roemah Kantja Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy-950 text-white py-12 border-t border-navy-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl font-bold text-white">Roemah Kantja</h3>
            <p className="text-gray-400 text-sm mt-2">8erkah Dalem</p>
          </div>
          
          <div className="flex gap-6">
            <a href={CONTACT_INFO.instagram} className="text-gray-400 hover:text-gold-500 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-navy-900 text-center text-gray-500 text-xs">
          © {new Date().getFullYear()} Roemah Kantja. All rights reserved. <br/>
          <span className="opacity-50">Demo designed for presentation purposes.</span>
        </div>
      </div>
    </footer>
  );
};

export function App() {
  return (
    <div className="min-h-screen bg-beige-50">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedMenu />
        <FullMenu />
        <Gallery />
        <Location />
      </main>
      <Footer />
    </div>
  );
}