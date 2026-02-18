
import React, { useState, useEffect } from 'react';
import {
  Shield,
  ArrowRight,
  Phone,
  MessageCircle,
  Star,
  Zap,
  Target,
  Droplets,
  ShieldCheck,
  ChevronDown,
  MapPin,
  Check,
  Bug,
  Award,
  Users,
  Clock,
  CheckCircle,
  ChevronRight,
  Building2,
  Home,
  Sparkles,
  BadgeCheck,
  Leaf,
  Timer,
  HeartHandshake,
  AlertTriangle,
  Search,
  Calendar,
  ThumbsUp,
  CircleDollarSign,
  Stethoscope
} from 'lucide-react';
import { siteConfig } from './siteConfig';

/* ─── TINY REUSABLE COMPONENTS ─── */
const Badge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black uppercase tracking-[0.25em] text-emerald-400 ${className}`}>
    {children}
  </div>
);

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="w-8 h-[2px] bg-emerald-500" />
    <span className="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-400">{children}</span>
  </div>
);

/* ─── NAVBAR ─── */
const Navbar: React.FC<{ scrolled: boolean }> = ({ scrolled }) => (
  <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'glass border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
    {/* Top info bar */}
    <div className={`transition-all overflow-hidden ${scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-white/40 font-bold pb-2 md:pb-3 border-b border-white/5 mb-2 md:mb-3">
        <div className="hidden md:flex items-center gap-6">
          <span className="flex items-center gap-1.5"><BadgeCheck className="w-3 h-3 text-emerald-400" /> Govt. Licensed</span>
          <span className="flex items-center gap-1.5"><Leaf className="w-3 h-3 text-emerald-400" /> WHO Approved Chemicals</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3 text-emerald-400" /> Safe for Kids & Pets</span>
        </div>
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <span className="flex items-center gap-1.5"><Clock className="w-3 h-3 text-yellow-400 animate-pulse" /> <span className="hidden sm:inline">24/7 Emergency Service</span><span className="sm:hidden">24/7 Support</span></span>
          <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 text-white hover:text-emerald-400 transition-colors">
            <Phone className="w-3 h-3" /> {siteConfig.contact.phone}
          </a>
        </div>
      </div>
    </div>
    <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3 md:gap-10">
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-emerald-500 rounded-lg md:rounded-xl flex items-center justify-center transition-all group-hover:rotate-6 group-hover:scale-110 shadow-lg shadow-emerald-500/20 overflow-hidden shrink-0">
            {/* If logo is available, show image, else show icon. Since we have a URL in config, try image first */}
            {siteConfig.brand.logo ? (
              <img src={siteConfig.brand.logo} alt="Logo" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.innerHTML = '<Shield class="text-black w-4 h-4 md:w-5 md:h-5" />'; }} />
            ) : (
              <Shield className="text-black w-4 h-4 md:w-5 md:h-5" />
            )}
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xs md:text-lg font-bold tracking-tight text-white whitespace-nowrap">{siteConfig.brand.name}</span>
            <span className="text-[7px] md:text-[8px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/30 font-bold">Pest Control</span>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {[
            { label: 'Services', href: '#services' },
            { label: 'How It Works', href: '#process' },
            { label: 'Pricing', href: '#pricing' },
            { label: 'Reviews', href: '#reviews' },
            { label: 'Areas', href: '#areas' },
            { label: 'FAQs', href: '#faq' }
          ].map(item => (
            <a key={item.label} href={item.href} className="text-[11px] font-bold text-white/40 hover:text-white uppercase tracking-widest transition-colors">{item.label}</a>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 text-[10px] md:text-[11px] font-bold text-white hover:text-emerald-400 uppercase tracking-widest transition-colors px-2.5 md:px-5 py-2 md:py-3 border border-white/10 rounded-lg md:rounded-xl hover:border-emerald-500/30">
          <Phone className="w-3 md:w-3.5 h-3 md:h-3.5" /> <span className="hidden xs:inline">Call</span>
        </a>
        <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%2C%20I%20need%20pest%20control%20service.%20Please%20share%20details.`} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 text-black text-[9px] md:text-[10px] lg:text-[11px] font-bold px-3 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-1.5 md:gap-2 whitespace-nowrap">
          <MessageCircle className="w-3 md:w-3.5 h-3 md:h-3.5" /> <span className="hidden xss:inline sm:inline">Free Inspection</span><span className="xss:hidden sm:hidden">Free Quote</span>
        </a>
      </div>
    </div>
  </header>
);

/* ─── MAIN APP ─── */
const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar scrolled={scrolled} />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2070"
            className="w-full h-full object-cover opacity-30"
            alt="Professional pest control service"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/40" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl animate-blur-up">
          {/* Trust bar */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex gap-0.5 text-yellow-400">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <span className="text-[11px] font-bold text-yellow-300">{siteConfig.brand.rating}/5.0</span>
              <span className="text-[10px] text-white/50 font-medium">{siteConfig.brand.reviewCount} Reviews</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-wider">Trusted since {siteConfig.brand.founded}</span>
            </div>
          </div>

          <h1 className="text-heading-xxlarge font-serif font-light text-white mb-6 leading-[1.05]">
            {siteConfig.location.city}'s <span className="text-emerald-400">#1 Rated</span><br />
            <span className="italic font-normal">Pest Control Service.</span>
          </h1>

          <p className="text-white/50 text-lg md:text-xl font-light max-w-2xl mb-4 leading-relaxed">
            Professional, same-day pest control for homes & businesses. <strong className="text-white/70">100% safe for children & pets.</strong> {siteConfig.brand.tagline}.
          </p>

          <p className="text-emerald-400/80 text-sm font-bold uppercase tracking-wider mb-10 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" /> Free Inspection • No Hidden Charges • Warranty Included
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg mb-10">
            <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="flex-1 px-8 py-5 rounded-xl bg-emerald-500 text-black font-bold text-sm tracking-wide hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)] transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-3">
              <Phone className="w-5 h-5" /> Call Now — It's Free
            </a>
            <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%2C%20I%20need%20pest%20control%20service.%20Can%20you%20help%3F`} target="_blank" rel="noopener noreferrer" className="flex-1 px-8 py-5 rounded-xl bg-white/5 border border-white/15 text-white font-bold text-sm tracking-wide hover:bg-white/10 transition-all flex items-center justify-center gap-3 group">
              <MessageCircle className="w-5 h-5 text-[#25D366]" /> WhatsApp Us
            </a>
          </div>

          {/* Quick trust stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            {[
              { value: '15,000+', label: 'Happy Customers' },
              { value: '24/7', label: 'Emergency Service' },
              { value: '100%', label: 'Satisfaction Guaranteed' },
              { value: '₹999', label: 'Starting Price' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* ═══════════ TRUST BAR ═══════════ */}
      <section className="py-8 px-6 bg-emerald-500/5 border-y border-emerald-500/10">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {[
            { icon: BadgeCheck, text: 'Government Licensed & Certified' },
            { icon: Leaf, text: 'WHO-Approved Eco-Friendly Chemicals' },
            { icon: ShieldCheck, text: '100% Safe for Children & Pets' },
            { icon: Timer, text: 'Same-Day Service Available' },
            { icon: HeartHandshake, text: 'Money-Back Guarantee' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2.5 text-white/50">
              <item.icon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section id="services" className="py-24 px-6 bg-[#0d0d0d]">
        <div className="container mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <SectionLabel>Our Services</SectionLabel>
            <h2 className="text-heading-xlarge font-serif font-light mb-4">Professional Solutions for<br /><span className="text-emerald-400 italic">Every Pest Problem</span></h2>
            <p className="text-white/40 text-lg font-light">Individual treatments tailored to each pest type. All services include free inspection, eco-friendly treatments, and comprehensive warranties.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.services.map((s, i) => (
              <div key={i} className="group relative p-8 rounded-2xl border border-white/5 bg-[#111] hover:border-emerald-500/30 transition-all duration-500 overflow-hidden">
                {s.tag && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-bold text-emerald-400 uppercase tracking-wider">
                    {s.tag}
                  </div>
                )}
                <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-all duration-500">
                  <Bug className="w-6 h-6 text-emerald-400 group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">{s.title}</h3>
                <p className="text-white/40 text-sm font-light leading-relaxed mb-6 min-h-[4.5rem]">{s.desc}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/25 font-bold block mb-1">Starting from</span>
                    <span className="text-2xl font-bold text-white">₹{s.price}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-400/50 font-bold block mb-1">Warranty</span>
                    <span className="text-sm font-bold text-emerald-400">{s.warranty}</span>
                  </div>
                </div>
                <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%2C%20I%20need%20help%20with%20${s.title}`} target="_blank" rel="noopener noreferrer" className="mt-6 w-full py-3.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold uppercase tracking-wider text-white/60 hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all flex items-center justify-center gap-2">
                  Get Free Quote <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS (3-STEP PROCESS) ═══════════ */}
      <section id="process" className="py-24 px-6 bg-[#111] border-y border-white/5">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <SectionLabel>How It Works</SectionLabel>
            <h2 className="text-heading-xlarge font-serif font-light mb-4">Pest-Free Home in<br /><span className="text-emerald-400 italic">3 Simple Steps</span></h2>
            <p className="text-white/40 text-lg font-light max-w-xl mx-auto">Book your pest control service with confidence. No hassle, no hidden charges.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: Phone, title: 'Book Free Inspection', desc: 'Call us or WhatsApp. Our team will schedule a free, no-obligation inspection at your convenience — even same day.', color: 'from-emerald-500/20 to-emerald-500/5' },
              { step: '02', icon: Search, title: 'Expert Assessment', desc: 'Our certified technicians inspect your property, identify pest entry points, and create a customized treatment plan with transparent pricing.', color: 'from-blue-500/20 to-blue-500/5' },
              { step: '03', icon: ShieldCheck, title: 'Treatment & Warranty', desc: 'We execute the treatment using safe, eco-friendly methods. You receive a detailed service report and warranty — guaranteed results or we re-treat for free.', color: 'from-purple-500/20 to-purple-500/5' },
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-2xl bg-gradient-to-b border border-white/5 text-center group hover:border-white/15 transition-all" style={{ backgroundImage: `linear-gradient(to bottom, ${item.color.split(' ')[0].replace('from-', '')}, transparent)` }}>
                <div className="absolute top-4 right-4 text-[60px] font-serif font-bold text-white/[0.03] leading-none">{item.step}</div>
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-white/40 text-sm font-light leading-relaxed">{item.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 text-white/10">
                    <ChevronRight className="w-8 h-8" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-emerald-500 text-black font-bold text-sm hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/25">
              <Phone className="w-5 h-5" /> Book Your Free Inspection Now
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ PRICING PLANS ═══════════ */}
      <section id="pricing" className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <SectionLabel>Transparent Pricing</SectionLabel>
            <h2 className="text-heading-xlarge font-serif font-light mb-4">Clear Plans,<br /><span className="text-emerald-400 italic">No Hidden Charges</span></h2>
            <p className="text-white/40 text-lg font-light">All plans include free inspection, eco-friendly treatment, and comprehensive warranty.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {siteConfig.pricing.map((plan, i) => (
              <div key={i} className={`relative p-10 rounded-2xl flex flex-col transition-all duration-300 ${plan.premium ? 'bg-emerald-500 text-black shadow-2xl shadow-emerald-500/20 scale-[1.02]' : 'border border-white/10 bg-[#111] text-white hover:border-emerald-500/30'}`}>
                {plan.premium && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-black text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-xs font-bold uppercase tracking-[0.3em] mb-8 ${plan.premium ? 'text-black/60' : 'text-white/40'}`}>{plan.name}</h3>
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold tracking-tight">₹{plan.price}</span>
                  </div>
                  <span className={`text-[11px] uppercase font-bold tracking-wider mt-2 block ${plan.premium ? 'text-black/40' : 'text-white/30'}`}>{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-medium">
                      <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.premium ? 'text-black/40' : 'text-emerald-400'}`} /> {f}
                    </li>
                  ))}
                </ul>
                <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%2C%20I%20am%20interested%20in%20your%20${plan.name}%20plan.`} target="_blank" rel="noopener noreferrer" className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all text-center ${plan.premium ? 'bg-black text-white hover:bg-black/80' : 'bg-emerald-500 text-black hover:bg-emerald-400'}`}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ REVIEWS & SOCIAL PROOF ═══════════ */}
      <section id="reviews" className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <SectionLabel>Customer Reviews</SectionLabel>
            <h2 className="text-heading-xlarge font-serif font-light mb-4">What Our <span className="text-emerald-400 italic">Customers Say</span></h2>
            <p className="text-white/40 text-lg font-light max-w-xl mx-auto">Real reviews from our happy customers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {siteConfig.testimonials.map((t, i) => (
              <div key={i} className="p-8 rounded-2xl border border-white/5 bg-[#111] group hover:border-emerald-500/20 transition-all">
                <div className="flex gap-0.5 text-yellow-400 mb-5">
                  {Array(t.rating).fill(0).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-white/60 text-sm font-light leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <span className="block text-sm font-bold">{t.name}</span>
                    <span className="text-[11px] text-white/30 font-medium">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICE AREAS ═══════════ */}
      <section id="areas" className="py-24 px-6 bg-[#111] border-y border-white/5">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <SectionLabel>Service Areas</SectionLabel>
            <h2 className="text-heading-xlarge font-serif font-light mb-4">Serving <span className="text-emerald-400 italic">{siteConfig.location.city}</span></h2>
            <p className="text-white/40 text-lg font-light max-w-xl mx-auto">Professional pest control across {siteConfig.location.areas.length}+ areas.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto mb-12">
            {siteConfig.location.areas.map(area => (
              <a key={area} href="#" className="px-5 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-sm font-medium text-white/40 hover:text-white hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all flex items-center gap-2">
                <MapPin className="w-3 h-3 text-emerald-500/40" /> {area}
              </a>
            ))}
          </div>

          <p className="text-center text-white/20 text-[11px] uppercase tracking-[0.3em] font-bold">
            Don't see your area? Call us — we likely cover it! <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="text-emerald-400 hover:underline">{siteConfig.contact.phone}</a>
          </p>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section id="faq" className="py-24 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <SectionLabel>Common Questions</SectionLabel>
            <h2 className="text-heading-xlarge font-serif font-light mb-4">Frequently Asked<br /><span className="text-emerald-400 italic">Questions</span></h2>
          </div>

          <div className="space-y-3">
            {siteConfig.faqs.map((faq, i) => (
              <div key={i} className={`rounded-2xl border transition-all overflow-hidden ${openFaq === i ? 'border-emerald-500/30 bg-emerald-500/[0.03]' : 'border-white/5 bg-[#111]'}`}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-base font-bold pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-white/30 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180 text-emerald-400' : ''}`} />
                </button>
                <div className={`transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                  <p className="px-6 pb-6 text-white/40 text-sm font-light leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="px-6 py-16 bg-[#080808]">
        <div className="container mx-auto grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center overflow-hidden">
                {siteConfig.brand.logo ? <img src={siteConfig.brand.logo} alt="Logo" className="w-full h-full object-cover" /> : <Shield className="text-black w-5 h-5" />}
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-white">{siteConfig.brand.name}</span>
                <span className="text-[8px] uppercase tracking-[0.3em] text-white/30 font-bold">Pest Control</span>
              </div>
            </div>
            <p className="text-white/30 text-sm font-light leading-relaxed max-w-md mb-6">
              {siteConfig.location.city}'s most trusted pest control service. Government-licensed and committed to keeping your home and business pest-free.
            </p>
            <div className="flex items-center gap-2 text-yellow-400 mb-2">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              <span className="text-white text-sm font-bold ml-1">{siteConfig.brand.rating}/5.0</span>
              <span className="text-white/30 text-xs">({siteConfig.brand.reviewCount} reviews)</span>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.3em] text-white mb-6">Contact Us</h5>
            <ul className="space-y-4 text-sm text-white/30">
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-400" /> {siteConfig.contact.address}</li>
              <li><a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 hover:text-white transition-colors"><Phone className="w-4 h-4 text-emerald-400" /> {siteConfig.contact.phone}</a></li>
              <li><a href={`https://wa.me/${siteConfig.contact.whatsapp}`} className="flex items-center gap-3 hover:text-white transition-colors"><MessageCircle className="w-4 h-4 text-[#25D366]" /> WhatsApp Chat</a></li>
              <li><a href={`mailto:${siteConfig.brand.email}`} className="flex items-center gap-3 hover:text-white transition-colors"><Stethoscope className="w-4 h-4 text-emerald-400" /> {siteConfig.brand.email}</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.3em] text-white mb-6">Quick Links</h5>
            <ul className="space-y-3 text-sm text-white/30">
              <li><a href="#services" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Our Services</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Pricing Plans</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Service Areas</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5">
          <div className="text-[11px] text-white/20 font-medium">© 2026 {siteConfig.brand.name}. All rights reserved.</div>
        </div>
      </footer>

      {/* ═══════════ STICKY CONVERSION BUTTONS ═══════════ */}
      <div className="fixed bottom-4 md:bottom-6 left-2 right-2 md:left-auto md:translate-x-0 md:right-6 z-[200] flex gap-2 md:gap-3 justify-center md:justify-end animate-fade-in">
        <a
          href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%2C%20I%20need%20pest%20control%20help.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="h-12 md:h-16 px-3 md:px-6 bg-[#25D366] rounded-xl md:rounded-2xl flex items-center justify-center text-white hover:bg-[#20bd5a] transition-all group shadow-lg shadow-[#25D366]/30 gap-2 md:gap-3 flex-1 md:flex-none max-w-[180px] md:max-w-none"
        >
          <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-widest mb-0.5 opacity-80">Chat on</span>
            <span className="text-xs md:text-base font-bold">WhatsApp</span>
          </div>
        </a>
        <a
          href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
          aria-label="Call now"
          className="h-12 md:h-16 px-3 md:px-6 bg-emerald-500 rounded-xl md:rounded-2xl flex items-center justify-center text-black hover:bg-emerald-400 transition-all group shadow-lg shadow-emerald-500/30 gap-2 md:gap-3 flex-1 md:flex-none max-w-[180px] md:max-w-none"
        >
          <Phone className="w-5 h-5 md:w-6 md:h-6" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-widest mb-0.5 opacity-60">Call Now</span>
            <span className="text-xs md:text-base font-bold">Free Quote</span>
          </div>
        </a>
      </div>
    </div>
  );
};

export default App;
