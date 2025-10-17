// Home.tsx
import { useState, useEffect } from "react";
import {
  Search,
  Shield,
  Cloud,
  Users,
  Globe,
  Server,
  CheckCircle,
  Zap,
  Mail,
  Cpu,
  Database,
  Star,
  MapPin,
  CreditCard,
  ShoppingCart,
} from "lucide-react";
import { motion } from "framer-motion";

interface HomeProps {
  onNavigate: (page: string, query?: string) => void;
}

interface Service {
  id: string;
  title: string;
  desc: string;
  icon: any;
  highlight?: boolean;
}

interface Plan {
  id: string;
  title: string;
  priceUSD: number;
  period: string;
  features: string[];
  popular?: boolean;
}

export default function Home({ onNavigate }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currencyCode, setCurrencyCode] = useState("USD");
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({
    USD: 1,
    PKR: 277,
    EUR: 0.93,
    GBP: 0.81,
    INR: 83,
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);

  const currencies = [
    { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
    { code: "PKR", name: "Pakistani Rupee", symbol: "₨", flag: "🇵🇰" },
    { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
    { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
    { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  ];

  const services: Service[] = [
    { id: "domains", title: "Domains", desc: "Register any domain with privacy & easy DNS.", icon: Globe },
    { id: "hosting", title: "Web Hosting", desc: "Fast SSD hosting with daily backups.", icon: Server, highlight: true },
    { id: "cloud", title: "Cloud & VPS", desc: "Scalable cloud instances for growth.", icon: Cloud },
    { id: "email", title: "Email Hosting", desc: "Professional email for your domain.", icon: Mail },
    { id: "security", title: "Security", desc: "Free SSL + malware scanning.", icon: Shield },
    { id: "support", title: "Support", desc: "24/7 local support — real humans.", icon: Users },
  ];

  const pricingPlans: Plan[] = [
    {
      id: "starter",
      title: "Starter",
      priceUSD: 4.99,
      period: "mo",
      features: ["1 Website", "10 GB SSD", "Free SSL", "24/7 support"],
    },
    {
      id: "business",
      title: "Business",
      priceUSD: 12.99,
      period: "mo",
      features: ["5 Websites", "50 GB SSD", "Free Domain (1yr)", "Priority support"],
      popular: true,
    },
    {
      id: "enterprise",
      title: "Enterprise",
      priceUSD: 39.99,
      period: "mo",
      features: ["Unlimited Sites", "200 GB NVMe", "Dedicated resources", "SLA 99.99%"],
    },
  ];

  const testimonials = [
    { name: "Ahmed Khan", role: "Founder, Tech Solutions", text: "KarachiSoft made registering my domains effortless. Support is superb." },
    { name: "Sara Malik", role: "Agency Owner", text: "Reliable hosting and fast response times — highly recommend." },
    { name: "Hassan Ali", role: "E-commerce CEO", text: "Great prices and transparent billing. Migrations were painless." },
  ];

  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then((r) => r.json())
      .then((data) => {
        if (data && data.rates) setExchangeRates(data.rates);
      })
      .catch(() => {});
  }, []);

  const convert = (usd: number) => {
    const rate = exchangeRates[currencyCode] || 1;
    const val = usd * rate;
    return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const fadeUp = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

  const onSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (q) onNavigate("domains", q);
  };

  const sendNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSent(true);
    setTimeout(() => {
      setNewsletterEmail("");
      setNewsletterSent(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9FFFE] to-[#EAFBF9] text-slate-900">
      {/* HERO */}
      <motion.section
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10"
      >
        <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Build. Host. Grow. <br />
              <span className="text-[#00BFA6]">KarachiSoft — your digital partner.</span>
            </h1>
            <p className="mt-4 text-lg text-slate-700 max-w-xl">
              Secure domains, fast hosting, and friendly 24/7 support — everything you need to go online with confidence.
            </p>

            {/* search + currency */}
            <motion.form onSubmit={onSearch} variants={fadeUp} className="mt-8 max-w-xl">
              <div className="flex flex-wrap items-center gap-3 bg-white p-3 rounded-full shadow-md border border-gray-100">
                <Search className="w-5 h-5 text-slate-400 ml-3" />
                <input
                  aria-label="Search domain"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search domain (e.g. yourbrand.com)"
                  className="flex-1 min-w-[180px] outline-none bg-transparent text-base text-slate-800"
                />
                <select
                  value={currencyCode}
                  onChange={(e) => setCurrencyCode(e.target.value)}
                  className="bg-white border-l border-gray-100 pl-3 pr-2 py-2 text-sm"
                >
                  {currencies.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
                </select>
                <button type="submit" className="ml-2 w-full sm:w-auto px-5 py-2 bg-[#00BFA6] hover:bg-[#009688] text-white rounded-full font-semibold">Search</button>
              </div>

              <div className="flex flex-wrap gap-2 mt-3 text-sm text-slate-600">
                {[".com", ".pk", ".net", ".org"].map((ext) => {
                  const base = { ".com": 9.99, ".pk": 12.99, ".net": 11.99, ".org": 10.99 }[ext];
                  return (
                    <div key={ext} className="px-3 py-1 rounded-full bg-[#E6FFFB] border border-[#BFF6EC]">
                      <strong className="mr-1">{ext}</strong>
                      <span>
                        {currencies.find(c => c.code === currencyCode)?.symbol}
                        {typeof base === 'number' ? convert(base) : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.form>

            {/* trust badges */}
            <div className="mt-8 flex flex-wrap gap-4 items-center justify-start">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle className="w-5 h-5 text-[#00BFA6]" />
                <span>Free WHOIS Privacy</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <Shield className="w-5 h-5 text-[#00BFA6]" />
                <span>Free SSL</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <Clock className="w-5 h-5 text-[#00BFA6]" />
                <span>24/7 Support</span>
              </div>
            </div>

            {/* quick CTA */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => onNavigate("domains")} className="flex-1 sm:flex-none px-6 py-3 bg-[#00BFA6] text-white rounded-xl font-semibold shadow hover:brightness-95">Get Started</button>
              <button onClick={() => onNavigate("support")} className="flex-1 sm:flex-none px-6 py-3 border border-gray-200 rounded-xl text-slate-700 hover:bg-gray-50">Contact Sales</button>
            </div>
          </div>

          {/* Right side: stylized card with features */}
          <motion.div variants={fadeUp} className="relative">
            <div className="absolute -right-12 -top-10 w-60 h-60 rounded-2xl bg-gradient-to-br from-[#E6FFFB] to-[#F0FFF7] blur-3xl opacity-60 rotate-12" />
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-slate-900">Included with every domain</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[#00BFA6]" />Free WHOIS Privacy</li>
                <li className="flex items-center gap-3"><Shield className="w-4 h-4 text-[#00BFA6]" />Free SSL for 1 site</li>
                <li className="flex items-center gap-3"><Database className="w-4 h-4 text-[#00BFA6]" />DNS Management</li>
                <li className="flex items-center gap-3"><Users className="w-4 h-4 text-[#00BFA6]" />24/7 Local Support</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => onNavigate("domains")} className="flex-1 sm:flex-none px-4 py-2 bg-[#00BFA6] text-white rounded-lg font-semibold">Search Domains</button>
                <button onClick={() => onNavigate("hosting")} className="flex-1 sm:flex-none px-4 py-2 rounded-lg border border-gray-200">View Hosting</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article key={s.id} whileHover={{ y: -6 }} className={`p-4 sm:p-6 rounded-2xl border border-gray-100 bg-white shadow-sm ${s.highlight ? "ring-1 ring-[#00BFA6]/10" : ""}`}>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-[#E6FFFB] mb-4">
                  <Icon className="w-6 h-6 text-[#00BFA6]" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600">{s.desc}</p>
                <div className="mt-4">
                  <button onClick={() => onNavigate(s.id)} className="text-sm text-[#00BFA6] font-semibold hover:underline">Explore →</button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-[#F8FFFE] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-3">
            <h2 className="text-2xl font-bold">Pricing Plans</h2>
            <p className="text-sm text-slate-600">All plans include 1-click installs, free SSL, and 24/7 support.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <motion.div key={plan.id} whileHover={{ y: -6 }} className={`p-6 rounded-2xl border ${plan.popular ? "bg-[#00BFA6] text-white shadow-xl border-transparent" : "bg-white border-gray-100 shadow-sm"}`}>
                {plan.popular && <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs mb-3 font-semibold">Most Popular</div>}
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                  <h3 className={`text-xl font-semibold ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.title}</h3>
                  <div className={`text-2xl font-bold ${plan.popular ? "text-white" : "text-slate-900"}`}>{currencies.find(c => c.code === currencyCode)?.symbol}{convert(plan.priceUSD)}</div>
                </div>
                <div className={`text-sm ${plan.popular ? "text-white/90" : "text-slate-600"} mt-1`}>per {plan.period}</div>

                <ul className={`mt-4 space-y-2 ${plan.popular ? "text-white/95" : "text-slate-600"}`}>
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className={`w-4 h-4 ${plan.popular ? "text-white" : "text-[#00BFA6]"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <button onClick={() => onNavigate("checkout")} className={`${plan.popular ? "bg-white text-[#00BFA6]" : "bg-[#00BFA6] text-white"} w-full px-4 py-2 rounded-lg font-semibold`}>Choose plan</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK + MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4">Built on reliable tech</h2>
            <p className="text-slate-600 mb-6">We partner with top infrastructure providers and optimize for performance, security and scalability.</p>

            <div className="flex flex-wrap gap-4">
              {[{ icon: Cpu, name: "High-performance CPUs" }, { icon: Database, name: "Redundant Storage" }, { icon: Cloud, name: "Cloud CDN" }, { icon: Shield, name: "Managed Security" }].map((t, i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                  <t.icon className="w-5 h-5 text-[#00BFA6]" />
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-slate-500">Optimized for your site</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-5 h-5 text-[#00BFA6]" />
              <h3 className="font-semibold text-slate-900">Global reach</h3>
            </div>
            <div className="h-56 sm:h-64 md:h-72 rounded-lg bg-gradient-to-br from-[#E6FFFB] to-[#F0FFF7] flex items-center justify-center text-slate-500">
              <div className="text-center">
                <div className="text-3xl">🌍</div>
                <div className="mt-2 text-sm">Serving customers in 30+ countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#F8FFFE] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold mb-6">What customers say</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.blockquote key={i} whileHover={{ y: -6 }} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-[#E6FFFB] flex items-center justify-center text-[#00BFA6] font-bold">{t.name.split(" ")[0][0]}</div>
                  <div>
                    <div className="font-semibold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
                <p className="text-sm italic text-slate-700">“{t.text}”</p>
                <div className="mt-4 flex gap-1">
                  {[...Array(5)].map((_, s) => <Star key={s} className="w-4 h-4 text-[#FFD166]" />)}
                </div>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="rounded-2xl bg-gradient-to-br from-[#E6FFFB] to-[#F0FFF7] p-8 flex flex-col md:flex-row items-center gap-6 border border-gray-100">
          <div className="flex-1">
            <h3 className="text-xl font-bold">Stay updated</h3>
            <p className="text-sm text-slate-700 mt-2">Get product updates, offers and tips delivered to your inbox.</p>
          </div>
          <form onSubmit={sendNewsletter} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="you@company.com"
              type="email"
              required
              className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-200 outline-none"
            />
            <button type="submit" className="w-full sm:w-auto px-4 py-2 bg-[#00BFA6] text-white rounded-lg font-semibold">
              {newsletterSent ? "Thanks!" : "Subscribe"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );

  function usdToCurrencyString(amountUSD: number) {
    const rate = exchangeRates[currencyCode] || 1;
    const value = amountUSD * rate;
    const symbol = currencies.find((c) => c.code === currencyCode)?.symbol ?? "$";
    return `${symbol}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
}

// small icon used in hero (avoid import conflict)
function Clock(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 8v4l3 3M12 6a6 6 0 100 12 6 6 0 000-12z"
      />
    </svg>
  );
}
