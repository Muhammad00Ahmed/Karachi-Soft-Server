import { Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white text-gray-700 border-t border-teal-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00BFA6] to-[#009688] rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <span className="text-xl font-bold text-[#00BFA6]">KarachiSoft</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your trusted partner for domains, hosting, and digital solutions.
              Build your online presence with KarachiSoft — simple, fast, and secure.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4 text-[#009688]">Products</h3>
            <ul className="space-y-2 text-sm">
              {["Domain Names", "Web Hosting", "Email Hosting", "SSL Certificates"].map(
                (item, i) => (
                  <li key={i}>
                    <button
                      onClick={() => onNavigate(item.toLowerCase().replace(" ", ""))}
                      className="text-gray-500 hover:text-[#00BFA6] transition-colors duration-200"
                    >
                      {item}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4 text-[#009688]">Support</h3>
            <ul className="space-y-2 text-sm">
              {["Help Center", "Contact Us", "Knowledge Base", "My Account"].map(
                (item, i) => (
                  <li key={i}>
                    <button
                      onClick={() => onNavigate(item.toLowerCase().replace(" ", ""))}
                      className="text-gray-500 hover:text-[#00BFA6] transition-colors duration-200"
                    >
                      {item}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-[#009688]">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-0.5 text-[#00BFA6]" />
                <span>support@karachisoft.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-0.5 text-[#00BFA6]" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#00BFA6]" />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-teal-100 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#009688]">KarachiSoft</span>. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
