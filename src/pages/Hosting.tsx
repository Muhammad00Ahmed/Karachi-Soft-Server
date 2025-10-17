import {
  Server,
  Mail,
  Shield,
  Zap,
  HardDrive,
  Clock,
  CheckCircle,
  MessageCircle,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";

interface HostingProps {
  onNavigate: (page: string) => void;
  onAddToCart: (productType: string, productName: string, price: number) => void;
}

export default function Hosting({ onNavigate, onAddToCart }: HostingProps) {
  const hostingPlans = [
    {
      name: "Starter",
      price: 5.99,
      period: "/month",
      features: [
        "10GB SSD Storage",
        "100GB Bandwidth",
        "1 Website",
        "5 Email Accounts",
        "Free SSL Certificate",
        "Daily Backups",
        "99.9% Uptime Guarantee",
      ],
    },
    {
      name: "Business",
      price: 12.99,
      period: "/month",
      features: [
        "50GB SSD Storage",
        "Unlimited Bandwidth",
        "5 Websites",
        "25 Email Accounts",
        "Free SSL Certificate",
        "Daily Backups",
        "99.9% Uptime Guarantee",
        "Priority Support",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: 29.99,
      period: "/month",
      features: [
        "200GB SSD Storage",
        "Unlimited Bandwidth",
        "Unlimited Websites",
        "Unlimited Email Accounts",
        "Free SSL Certificate",
        "Hourly Backups",
        "99.99% Uptime Guarantee",
        "24/7 Priority Support",
        "Free Domain",
      ],
    },
  ];

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "SSD storage and optimized servers for maximum speed.",
    },
    {
      icon: Shield,
      title: "Secure & Protected",
      description: "Free SSL and daily malware scanning for peace of mind.",
    },
    {
      icon: HardDrive,
      title: "Daily Backups",
      description: "Automatic daily backups to keep your data safe.",
    },
    {
      icon: Clock,
      title: "99.9% Uptime",
      description: "Reliable hosting with guaranteed uptime.",
    },
  ];

  const testimonials = [
    {
      name: "Sara Khan",
      role: "Digital Creator",
      message:
        "KarachiSoft made launching my website effortless. The speed and support are incredible!",
    },
    {
      name: "Ali Raza",
      role: "Startup Founder",
      message:
        "I switched from a big-name host — and KarachiSoft outperformed them in every way.",
    },
    {
      name: "Zain Malik",
      role: "Freelance Designer",
      message:
        "Their interface is clean, fast, and pricing is super fair. I highly recommend it!",
    },
  ];

  const faqs = [
    {
      question: "Can I upgrade my hosting plan later?",
      answer:
        "Absolutely! You can upgrade anytime without losing your data or experiencing downtime.",
    },
    {
      question: "Do you offer 24/7 support?",
      answer:
        "Yes, our support team is available 24/7 through chat, email, and phone.",
    },
    {
      question: "Do you include free migration?",
      answer:
        "Yes, our experts handle your migration from any provider free of cost.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#EAFBF9] text-slate-900">
      {/* ===== HERO ===== */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white text-center py-24"
      >
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 leading-tight">
            Reliable Hosting.  
            <span className="block text-white/90">Built for Growth 🚀</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto">
            Power your website with ultra-fast SSD hosting and 24/7 expert support.
          </p>
          <button
            onClick={() => onNavigate("domains")}
            className="mt-8 px-10 py-3 bg-white text-[#00BFA6] font-semibold rounded-full shadow-lg hover:scale-105 transition-all"
          >
            Explore Plans
          </button>
        </div>
        <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </motion.section>

      {/* ===== FEATURES ===== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-[#053230] mb-3">
            Why Choose KarachiSoft?
          </h2>
          <p className="text-slate-600">
            Designed for speed, reliability, and effortless scalability.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 flex items-center justify-center mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00BFA6] to-[#009688]">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-[#053230] mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ===== PLANS ===== */}
      <section className="bg-[#F9FFFE] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#053230] mb-6">
            Choose Your Hosting Plan
          </h2>
          <p className="text-slate-600 mb-12">
            Simple, transparent pricing — no hidden fees.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hostingPlans.map((plan, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className={`rounded-2xl p-8 shadow-lg backdrop-blur-xl transition-all ${
                  plan.popular
                    ? "bg-gradient-to-br from-[#00BFA6] to-[#009688] text-white"
                    : "bg-white border border-gray-200"
                }`}
              >
                {plan.popular && (
                  <span className="bg-white text-[#00BFA6] text-sm font-semibold px-4 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-5xl font-extrabold mb-6">
                  ${plan.price}
                  <span className="text-base font-medium ml-1 opacity-80">
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8 text-sm">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center justify-center">
                      <CheckCircle
                        className={`w-5 h-5 mr-2 ${
                          plan.popular ? "text-white" : "text-[#00BFA6]"
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onAddToCart("hosting", plan.name, plan.price)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all hover:shadow-lg ${
                    plan.popular
                      ? "bg-white text-[#00BFA6]"
                      : "bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white"
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-[#053230] mb-12">
          What Our Clients Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 transition-all"
            >
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-4 italic">“{t.message}”</p>
              <h4 className="font-semibold text-[#053230]">{t.name}</h4>
              <p className="text-sm text-slate-500">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="bg-[#F9FFFE] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-[#053230] mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[#00BFA6] transition-all"
              >
                <h4 className="font-semibold text-[#053230] mb-2">
                  {faq.question}
                </h4>
                <p className="text-slate-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <footer className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white py-16 text-center">
        <h3 className="text-3xl font-semibold mb-3">
          Ready to Host with KarachiSoft?
        </h3>
        <p className="opacity-90 mb-8 max-w-2xl mx-auto">
          Start your journey with secure, fast, and scalable hosting today.
        </p>
        <button
          onClick={() => onNavigate("domains")}
          className="bg-white text-[#00BFA6] px-10 py-3 rounded-full font-semibold hover:scale-105 transition-all shadow-md"
        >
          Get Started Now
        </button>
      </footer>
    </div>
  );
}
