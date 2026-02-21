import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-gray-900">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<div className="p-20 text-center text-2xl font-bold">Checkout Page - Coming Soon!</div>} />
          </Routes>
        </div>
        <footer className="bg-[#172337] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12 border-b border-gray-700 pb-12">
              <div className="space-y-4">
                <h4 className="text-gray-500 font-bold uppercase text-xs">About</h4>
                <ul className="text-xs space-y-2">
                  <li><a href="#" className="hover:underline">Contact Us</a></li>
                  <li><a href="#" className="hover:underline">About Us</a></li>
                  <li><a href="#" className="hover:underline">Careers</a></li>
                  <li><a href="#" className="hover:underline">FlipMart Stories</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-gray-500 font-bold uppercase text-xs">Help</h4>
                <ul className="text-xs space-y-2">
                  <li><a href="#" className="hover:underline">Payments</a></li>
                  <li><a href="#" className="hover:underline">Shipping</a></li>
                  <li><a href="#" className="hover:underline">Cancellation</a></li>
                  <li><a href="#" className="hover:underline">Returns</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-gray-500 font-bold uppercase text-xs">Policy</h4>
                <ul className="text-xs space-y-2">
                  <li><a href="#" className="hover:underline">Return Policy</a></li>
                  <li><a href="#" className="hover:underline">Terms of Use</a></li>
                  <li><a href="#" className="hover:underline">Security</a></li>
                  <li><a href="#" className="hover:underline">Privacy</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-gray-500 font-bold uppercase text-xs">Social</h4>
                <ul className="text-xs space-y-2">
                  <li><a href="#" className="hover:underline">Facebook</a></li>
                  <li><a href="#" className="hover:underline">Twitter</a></li>
                  <li><a href="#" className="hover:underline">YouTube</a></li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-8">
                <span className="flex items-center gap-1"><span className="text-yellow-400">★</span> Become a Seller</span>
                <span className="flex items-center gap-1"><span className="text-yellow-400">★</span> Advertise</span>
                <span className="flex items-center gap-1"><span className="text-yellow-400">★</span> Gift Cards</span>
                <span className="flex items-center gap-1"><span className="text-yellow-400">★</span> Help Center</span>
              </div>
              <p>© 2026 FlipMart.com</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
