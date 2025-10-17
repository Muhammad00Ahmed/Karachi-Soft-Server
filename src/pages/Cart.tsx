import { Trash2, ShoppingCart, ArrowRight } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  type: string;
  price: number;
}

interface CartProps {
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onNavigate: (page: string) => void;
}

export default function Cart({ items, onRemoveItem, onNavigate }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.13;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#EAFBF9]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#00BFA6] to-[#009688] text-white py-16 shadow-md">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-3">Your Shopping Cart</h1>
          <p className="text-white/90 text-lg">
            Secure, simple, and seamless checkout — KarachiSoft style.
          </p>
        </div>
      </div>

      {/* Cart Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-lg border border-gray-100">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Add some domains or services to get started.
            </p>
            <button
              onClick={() => onNavigate("domains")}
              className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
            >
              Search Domains
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 shadow-md border border-teal-100 hover:border-[#00BFA6] transition-all hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-600 capitalize">
                        {item.type}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-xl font-bold text-[#004D40]">
                        ${item.price.toFixed(2)}
                      </p>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors p-2 rounded-full hover:bg-red-50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 sticky top-24">
                <h2 className="text-xl font-bold text-[#004D40] mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (13%)</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-[#00BFA6]">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate("checkout")}
                  className="w-full bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white py-4 rounded-xl font-semibold hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Secure checkout • 256-bit SSL Encryption
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Steps Section */}
        {items.length > 0 && (
          <div className="mt-12 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-[#004D40] mb-4 text-xl text-center">
              What Happens Next?
            </h3>
            <ul className="space-y-4 text-sm text-gray-700 max-w-2xl mx-auto">
              {[
                "Complete your payment securely using our trusted gateway.",
                "Receive instant confirmation and access your products.",
                "Manage your domains and services anytime in your KarachiSoft dashboard.",
              ].map((text, i) => (
                <li key={i} className="flex items-start">
                  <span className="bg-[#00BFA6] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                    {i + 1}
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
