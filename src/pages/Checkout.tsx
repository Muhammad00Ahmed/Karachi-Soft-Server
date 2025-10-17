import { useState } from "react";
import { ArrowLeft, CreditCard, ShieldCheck, Trash2 } from "lucide-react";

interface CartItem {
  domain: string;
  price: number;
}

interface CheckoutProps {
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onRemoveItem: (domain: string) => void;
}

export default function Checkout({ cart, onNavigate, onRemoveItem }: CheckoutProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    alert("✅ Payment Successful! Your domains have been registered.");
    setIsProcessing(false);
    onNavigate("home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#EAFBF9]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#00BFA6] to-[#009688] text-white py-16 shadow-md">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-3">Your Shopping Cart</h1>
          <p className="text-white/90 text-lg">Review your selected domains and complete your purchase securely.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <button
          onClick={() => onNavigate("domains")}
          className="flex items-center gap-2 text-[#009688] font-semibold hover:underline mb-6"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Search
        </button>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-md border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some domains to get started!</p>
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
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-md border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Domains in Your Cart</h2>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.domain}
                    className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.domain}</h3>
                      <p className="text-gray-600">${item.price.toFixed(2)} / year</p>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.domain)}
                      className="text-red-500 hover:text-red-600 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Checkout Summary */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 h-fit">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="flex justify-between mb-4">
                <p className="text-gray-700">Subtotal</p>
                <p className="text-gray-900 font-semibold">${total.toFixed(2)}</p>
              </div>
              <div className="flex justify-between mb-4">
                <p className="text-gray-700">Tax</p>
                <p className="text-gray-900 font-semibold">${(total * 0.05).toFixed(2)}</p>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 mb-8">
                <p>Total</p>
                <p>${(total * 1.05).toFixed(2)}</p>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105 disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <ShieldCheck className="w-5 h-5 animate-pulse" /> Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" /> Complete Purchase
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Trust Section */}
      <div className="bg-gradient-to-r from-[#EAFBF9] to-white py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Security is Our Priority</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            All transactions are encrypted and protected by industry-grade security protocols.
            KarachiSoft ensures your domain purchase is safe and seamless.
          </p>
        </div>
      </div>
    </div>
  );
}
