import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  cartItemCount?: number;
}

export default function Navbar({
  onNavigate,
  currentPage,
  cartItemCount = 0,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", page: "home" },
    { label: "Domains", page: "domains" },
    { label: "Hosting", page: "hosting" },
    { label: "Support", page: "support" },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo only */}
          <button onClick={() => onNavigate("home")} className="flex items-center">
            <img
              src="/LOGO.png" // Replace with your logo path
              alt="KarachiSoft Logo"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? "text-teal-600"
                    : "text-gray-600 hover:text-teal-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Account + Cart */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => onNavigate("account")}
              className="text-sm font-medium text-gray-600 hover:text-teal-600 transition-colors"
            >
              Account
            </button>
            <button
              onClick={() => onNavigate("cart")}
              className="relative p-2 text-gray-600 hover:text-teal-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-teal-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-600" />
            ) : (
              <Menu className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? "bg-teal-600 text-white"
                    : "text-gray-600 hover:bg-teal-50"
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => {
                onNavigate("account");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-teal-50"
            >
              Account
            </button>
            <button
              onClick={() => {
                onNavigate("cart");
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-teal-50"
            >
              <span>Cart</span>
              {cartItemCount > 0 && (
                <span className="bg-teal-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
