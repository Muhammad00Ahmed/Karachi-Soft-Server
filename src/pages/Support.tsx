import { useState } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  Search,
  ChevronRight,
  Send,
  Headset,
  Shield,
  Clock,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

interface SupportProps {
  onNavigate: (page: string) => void;
}

export default function Support({ onNavigate }: SupportProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "medium",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        priority: "medium",
      });
    }, 3000);
  };

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const faqs = [
    {
      category: "Domain Registration",
      questions: [
        {
          q: "How long does domain registration take?",
          a: "Domain registration is usually instant after successful payment.",
        },
        {
          q: "Can I transfer my domain?",
          a: "Yes — you can transfer domains older than 60 days. We'll help you with the process.",
        },
      ],
    },
    {
      category: "Hosting & Services",
      questions: [
        {
          q: "Can I upgrade my hosting plan later?",
          a: "Absolutely! You can upgrade anytime without losing data.",
        },
        {
          q: "Do you offer email hosting?",
          a: "Yes, you can get professional emails under your own domain.",
        },
      ],
    },
  ];

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team in real-time.",
      action: "Start Chat",
      available: "Available 24/7",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak directly with our experts.",
      action: "+92 300 1234567",
      available: "9 AM – 9 PM PKT",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your detailed inquiry.",
      action: "support@karachisoft.com",
      available: "Replies within 24 hours",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#EAFBF9]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#00BFA6] to-[#009688] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/pattern.svg')] bg-cover"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl font-bold mb-4"
          >
            How Can We Help You?
          </motion.h1>
          <p className="text-lg text-teal-50 mb-8 max-w-2xl mx-auto">
            Reach out to our team or browse the knowledge base for quick answers.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto"
          >
            <div className="flex items-center bg-white rounded-full p-3 shadow-lg">
              <Search className="w-5 h-5 text-gray-400 ml-3 mr-2" />
              <input
                type="text"
                placeholder="Search for help articles..."
                className="flex-1 outline-none text-gray-900 py-2 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Support Overview Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          We’re Here to Support You
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Whether you’re managing domains, hosting, or payments — our dedicated team
          ensures your experience stays seamless and stress-free.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Headset, title: "24/7 Assistance", desc: "Round-the-clock help from our team." },
            { icon: Shield, title: "Secure Support", desc: "Your data is safe with industry standards." },
            { icon: Clock, title: "Fast Response", desc: "Average reply time under 2 hours." },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-md border border-teal-100"
            >
              <item.icon className="w-10 h-10 text-[#00BFA6] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Cards */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactMethods.map((method, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl p-8 shadow-md border border-teal-100 hover:shadow-xl transition-all text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#00BFA6] to-[#009688] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <method.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {method.title}
              </h3>
              <p className="text-gray-600 mb-3">{method.description}</p>
              <p className="text-[#00BFA6] font-semibold mb-1">
                {method.action}
              </p>
              <p className="text-sm text-gray-500">{method.available}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Form + FAQ */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Us</h2>
          {submitted ? (
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-10 text-center shadow-sm">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-[#00BFA6]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Message Sent!
              </h3>
              <p className="text-gray-600">
                Thank you for reaching out. We’ll respond within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 shadow-md border border-teal-100 space-y-4"
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none"
              />
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none"
              />
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                required
                placeholder="Describe your issue or question..."
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]/20 outline-none resize-none"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">FAQs</h2>
          {faqs.map((category, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md border border-teal-100 mb-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {category.category}
              </h3>
              {category.questions.map((item, j) => (
                <details
                  key={j}
                  className="group border-b border-gray-100 last:border-none"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none py-2 text-gray-700 hover:text-[#00BFA6] transition-colors">
                    <span className="font-medium">{item.q}</span>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-sm text-gray-600 mt-1 pl-4 pb-2 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#00BFA6] to-[#009688] rounded-none p-16 text-center text-white shadow-inner">
        <h2 className="text-4xl font-bold mb-3">Still Need Help?</h2>
        <p className="text-lg text-teal-50 mb-8 max-w-2xl mx-auto">
          Our support team is available 24/7 to answer your questions and resolve any issues.
        </p>
        <button
          onClick={() => onNavigate("account")}
          className="bg-white text-[#009688] px-8 py-3 rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all"
        >
          View My Tickets
        </button>
      </div>
    </div>
  );
}
