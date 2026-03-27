import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count, setIsOpen } = useCart();

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold text-gray-900 tracking-tight hover:text-indigo-600 transition-colors">
          ShopMVP
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
            Shop
          </Link>
          <Link to="/admin" className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
            Admin
          </Link>
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Cart
            {count > 0 && (
              <span className="bg-white text-indigo-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
