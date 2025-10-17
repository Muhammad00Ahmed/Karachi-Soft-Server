import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Domains from './pages/Domains';
import Hosting from './pages/Hosting';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import Support from './pages/Support';

interface CartItem {
  id: string;
  name: string;
  type: string;
  price: number;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleNavigate = (page: string, query?: string) => {
    setCurrentPage(page);
    if (query) {
      setSearchQuery(query);
    }
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (name: string, price: number, type: string = 'domain') => {
    const newItem: CartItem = {
      id: Date.now().toString(),
      name,
      type,
      price,
    };
    setCartItems([...cartItems, newItem]);

    const toast = document.createElement('div');
    toast.className = 'fixed top-20 right-4 bg-gradient-to-r from-[#5A2FFB] to-[#0A043C] text-white px-6 py-4 rounded-xl shadow-lg z-50 animate-slide-in';
    toast.textContent = 'Added to cart!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleCheckoutComplete = () => {
    setCartItems([]);
  };

  const handleAddProductToCart = (productType: string, productName: string, price: number) => {
    handleAddToCart(productName, price, productType);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar
        onNavigate={handleNavigate}
        currentPage={currentPage}
        cartItemCount={cartItems.length}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <Home onNavigate={handleNavigate} />
        )}
        {currentPage === 'domains' && (
          <Domains
            onNavigate={handleNavigate}
            initialQuery={searchQuery}
            onAddToCart={(domain, price) => handleAddToCart(domain, price, 'domain')}
          />
        )}
        {currentPage === 'hosting' && (
          <Hosting
            onNavigate={handleNavigate}
            onAddToCart={handleAddProductToCart}
          />
        )}
        {currentPage === 'cart' && (
          <Cart
            items={cartItems}
            onRemoveItem={handleRemoveFromCart}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'checkout' && (
          <Checkout
            items={cartItems}
            onNavigate={handleNavigate}
            onCheckoutComplete={handleCheckoutComplete}
          />
        )}
        {currentPage === 'account' && (
          <Account onNavigate={handleNavigate} />
        )}
        {currentPage === 'support' && (
          <Support onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
