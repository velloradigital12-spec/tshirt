import { createContext, useContext, useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { productsData } from '../data/products'

// Global state - accessible from any component without prop drilling

const AppContext = createContext()

export function AppProvider({ children }) {
  // Navigation
  const [currentPage, setCurrentPage] = useState('home')

  // Products (persisted)
  const [adminProducts, setAdminProducts] = useLocalStorage('vellora-products', productsData)
  const [featuredProducts, setFeaturedProducts] = useState([])

  // Cart (persisted)
  const [cart, setCart] = useLocalStorage('vellora-cart', [])

  // Orders (persisted)
  const [orders, setOrders] = useLocalStorage('vellora-orders', [])

  // Wishlist (persisted)
  const [wishlist, setWishlist] = useLocalStorage('vellora-wishlist', [])

  // User (persisted)
  const [currentUser, setCurrentUser] = useLocalStorage('vellora-current-user', null)
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false)

  // Product details
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Recently viewed (session only)
  const [recentlyViewed, setRecentlyViewed] = useState([])

  // Sync login state with currentUser
  useEffect(() => {
    setIsUserLoggedIn(!!currentUser)
  }, [currentUser])

  // ===== CART FUNCTIONS =====
  const addToCart = (product) => {
    if (!isUserLoggedIn) {
      setCurrentPage('auth')
      return
    }

    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const groupedCart = Object.values(
    cart.reduce((acc, item) => {
      if (!acc[item.id]) {
        acc[item.id] = { ...item, quantity: item.quantity || 1 }
      } else {
        acc[item.id].quantity = item.quantity || 1
      }
      return acc
    }, {})
  )

  const cartTotal = cart.reduce(
    (acc, item) => acc + Number(item.price.replace('₹', '')) * (item.quantity || 1),
    0
  )

  // ===== WISHLIST FUNCTIONS =====
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.filter((item) => item.id !== product.id)
      }
      return [product, ...prev]
    })
  }

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId)
  }

  // ===== USER FUNCTIONS =====
  const loginUser = (email, password, name = '') => {
    if (!email || !password) {
      return { success: false, message: 'Please fill all fields' }
    }
    const user = { name: name || 'Customer', email }
    setCurrentUser(user)
    setCurrentPage('home')
    return { success: true }
  }

  const logoutUser = () => {
    setCurrentUser(null)
  }

  // ===== PRODUCT FUNCTIONS =====
  const openProductDetails = (product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item.id !== product.id)
      return [product, ...filtered].slice(0, 4)
    })
    setSelectedProduct(product)
    setCurrentPage('product-details')
  }

  const addNewProduct = (productData) => {
    const newProduct = {
      id: Date.now(),
      ...productData
    }
    setAdminProducts((prev) => [newProduct, ...prev])
  }

  const deleteProduct = (id) => {
    setAdminProducts((prev) => prev.filter((item) => item.id !== id))
  }

  const toggleFeatured = (id) => {
    setFeaturedProducts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // ===== ORDER FUNCTIONS =====
  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: Date.now(),
      ...orderDetails,
      items: groupedCart,
      total: Math.floor(cartTotal * 1.18 + 99),
      status: 'Pending',
      date: new Date().toLocaleDateString('en-IN')
    }

    setOrders((prev) => [newOrder, ...prev])

    // Reduce stock
    setAdminProducts((prevProducts) =>
      prevProducts.map((product) => {
        const orderedItem = groupedCart.find((item) => item.id === product.id)
        if (orderedItem) {
          return {
            ...product,
            stock: Math.max(0, product.stock - orderedItem.quantity)
          }
        }
        return product
      })
    )

    clearCart()
    return newOrder
  }

  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    )
  }

  const value = {
    // Navigation
    currentPage, setCurrentPage,

    // Products
    products: adminProducts,
    adminProducts, setAdminProducts,
    featuredProducts, toggleFeatured,
    addNewProduct, deleteProduct,
    selectedProduct, setSelectedProduct,
    openProductDetails,
    recentlyViewed,

    // Cart
    cart, setCart,
    addToCart, removeFromCart, updateCartQuantity, clearCart,
    groupedCart, cartTotal,

    // Orders
    orders, placeOrder, updateOrderStatus,

    // Wishlist
    wishlist, toggleWishlist, isInWishlist,

    // User
    currentUser, isUserLoggedIn,
    loginUser, logoutUser,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// Custom hook to use context easily
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
