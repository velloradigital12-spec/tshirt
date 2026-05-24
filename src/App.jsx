import { useApp } from './context/AppContext'
import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import AuthPage from './pages/AuthPage'
import AdminPage from './pages/AdminPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import ProductsPage from './pages/ProductsPage'

// Clean App.jsx - just routes pages based on currentPage state
// In production, replace this with React Router

export default function App() {
  const { currentPage } = useApp()

  const pages = {
    home: <HomePage />,
    cart: <CartPage />,
    checkout: <CheckoutPage />,
    auth: <AuthPage />,
    admin: <AdminPage />,
    'product-details': <ProductDetailsPage />,
    products: <ProductsPage />
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {pages[currentPage] || <HomePage />}
    </div>
  )
}
