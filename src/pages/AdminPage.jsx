import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { customerDetails } from '../data/products'

export default function AdminPage() {
  const {
    setCurrentPage,
    products,
    orders,
    addNewProduct,
    deleteProduct,
    toggleFeatured,
    featuredProducts,
    updateOrderStatus
  } = useApp()

  const [adminUnlocked, setAdminUnlocked] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')
  const [adminTab, setAdminTab] = useState('products')
  const [searchQuery, setSearchQuery] = useState('')

  // New product form
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    category: 'Trending',
    stock: '10'
  })

  const unlockAdmin = () => {
    if (adminPassword === 'admin123') {
      setAdminUnlocked(true)
    } else {
      alert('Wrong Admin Password (hint: admin123)')
    }
  }

  const handleAddProduct = () => {
    const { name, price, image, stock, category } = newProduct
    if (!name || !price || !image) {
      alert('Please fill product name, price, and image URL')
      return
    }
    addNewProduct({
      name,
      price: `₹${price}`,
      image,
      category,
      stock: Number(stock) || 10
    })
    setNewProduct({ name: '', price: '', image: '', category: 'Trending', stock: '10' })
    alert('Product added successfully!')
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id)
    }
  }

  const totalRevenue = orders.reduce((acc, order) => acc + (order.total || 0), 0)

  if (!adminUnlocked) {
    return (
      <section className="min-h-screen bg-black text-white px-5 lg:px-20 py-12">
        <div className="max-w-md mx-auto bg-zinc-950 border border-white/10 rounded-[40px] p-8 lg:p-10 mt-20 text-center">
          <h2 className="text-3xl lg:text-4xl font-black mb-4">Admin Access</h2>
          <p className="text-gray-400 mb-8">Secure dashboard access for Vellora Wear.</p>
          <input
            type="password"
            placeholder="Enter Admin Password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && unlockAdmin()}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none mb-5"
          />
          <button
            onClick={unlockAdmin}
            className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
          >
            Unlock Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('home')}
            className="mt-4 text-gray-400 hover:text-white text-sm"
          >
            ← Back to Home
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-black text-white px-5 lg:px-20 py-12">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
        <div>
          <p className="uppercase text-gray-500 tracking-[0.2em] text-sm mb-2">
            Vellora Dashboard
          </p>
          <h2 className="text-3xl lg:text-5xl font-black">Admin Panel</h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setCurrentPage('home')}
            className="border border-white/10 px-5 py-3 rounded-full hover:bg-white hover:text-black transition"
          >
            Back Home
          </button>
          <button
            onClick={() => {
              setAdminUnlocked(false)
              setAdminPassword('')
            }}
            className="bg-white text-black px-5 py-3 rounded-full font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 mb-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 lg:p-6">
          <p className="text-gray-400 mb-2 text-sm">Products</p>
          <h3 className="text-2xl lg:text-3xl font-black">{products.length}</h3>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 lg:p-6">
          <p className="text-gray-400 mb-2 text-sm">Orders</p>
          <h3 className="text-2xl lg:text-3xl font-black">{orders.length}</h3>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 lg:p-6 col-span-2 lg:col-span-1">
          <p className="text-gray-400 mb-2 text-sm">Revenue</p>
          <h3 className="text-2xl lg:text-3xl font-black">₹{totalRevenue.toLocaleString('en-IN')}</h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {['products', 'orders', 'customers'].map((tab) => (
          <button
            key={tab}
            onClick={() => setAdminTab(tab)}
            className={`px-5 lg:px-6 py-3 rounded-full font-semibold capitalize transition ${
              adminTab === tab
                ? 'bg-white text-black'
                : 'bg-white/5 border border-white/10 text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* PRODUCTS TAB */}
      {adminTab === 'products' && (
        <>
          <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 lg:p-8 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <h3 className="text-2xl lg:text-3xl font-bold">Add Product</h3>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Products"
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-3 outline-none lg:w-[300px]"
              />
            </div>

            <div className="grid lg:grid-cols-3 gap-4">
              <input
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                placeholder="Product Name"
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />
              <input
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                placeholder="Price (e.g. 599)"
                type="number"
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />
              <input
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                placeholder="Image URL"
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />
              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              >
                <option>Trending</option>
                <option>Summer</option>
                <option>Luxury</option>
                <option>Streetwear</option>
                <option>New Arrival</option>
                <option>Graphic Tees</option>
              </select>
              <input
                type="number"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                placeholder="Stock Quantity"
                className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />
              <button
                onClick={handleAddProduct}
                className="bg-white text-black rounded-2xl font-bold py-4 hover:scale-[1.02] transition"
              >
                Add Product
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/5">
            <table className="w-full text-left min-w-[700px]">
              <thead className="border-b border-white/10 text-gray-400 text-sm uppercase">
                <tr>
                  <th className="p-4 lg:p-5">Product</th>
                  <th className="p-4 lg:p-5">Price</th>
                  <th className="p-4 lg:p-5">Category</th>
                  <th className="p-4 lg:p-5">Featured</th>
                  <th className="p-4 lg:p-5">Stock</th>
                  <th className="p-4 lg:p-5">Action</th>
                </tr>
              </thead>
              <tbody>
                {products
                  .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((product) => (
                    <tr key={product.id} className="border-b border-white/5">
                      <td className="p-4 lg:p-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl object-cover"
                          />
                          <span className="line-clamp-1">{product.name}</span>
                        </div>
                      </td>
                      <td className="p-4 lg:p-5">{product.price}</td>
                      <td className="p-4 lg:p-5">{product.category}</td>
                      <td className="p-4 lg:p-5">
                        <button
                          onClick={() => toggleFeatured(product.id)}
                          className={`px-4 py-2 rounded-full text-sm font-semibold ${
                            featuredProducts.includes(product.id)
                              ? 'bg-yellow-500 text-black'
                              : 'bg-white/10 text-white'
                          }`}
                        >
                          {featuredProducts.includes(product.id) ? 'Featured' : 'Mark'}
                        </button>
                      </td>
                      <td className="p-4 lg:p-5">
                        <span
                          className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                            product.stock <= 5
                              ? 'bg-red-500/20 text-red-400'
                              : product.stock <= 10
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-green-500/20 text-green-400'
                          }`}
                        >
                          {product.stock} units
                        </span>
                      </td>
                      <td className="p-4 lg:p-5">
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="bg-red-500/20 text-red-400 px-4 py-2 rounded-full hover:bg-red-500/30 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ORDERS TAB */}
      {adminTab === 'orders' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {orders.length === 0 ? (
            <div className="lg:col-span-2 text-center py-20 text-gray-400">
              No orders yet 📦
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                  <h3 className="text-xl lg:text-2xl font-bold">Order #{order.id}</h3>
                  <span
                    className={`px-4 py-2 rounded-full text-sm ${
                      order.status === 'Delivered'
                        ? 'bg-green-500/20 text-green-400'
                        : order.status === 'Shipped'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="space-y-3 text-gray-300 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Customer</span>
                    <span className="text-right text-white font-medium">{order.customerName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Phone</span>
                    <span className="text-right text-white font-medium">{order.customerPhone}</span>
                  </div>
                  <div className="flex justify-between gap-4 items-start">
                    <span className="text-gray-500">Address</span>
                    <span className="text-right text-white font-medium max-w-[220px]">
                      {order.shippingAddress}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Payment</span>
                    <span className="text-right text-white font-medium">{order.payment}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Total</span>
                    <span className="text-right text-white font-bold">₹{order.total}</span>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <p className="text-gray-500 mb-3">Items</p>
                    <div className="space-y-2">
                      {order.items?.map((item, i) => (
                        <div
                          key={i}
                          className="flex justify-between bg-white/5 rounded-2xl px-4 py-2 text-sm"
                        >
                          <span className="line-clamp-1">{item.name}</span>
                          <span>×{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {['Pending', 'Shipped', 'Delivered'].map((status) => (
                      <button
                        key={status}
                        onClick={() => updateOrderStatus(order.id, status)}
                        className={`px-3 py-2 rounded-full text-xs font-medium transition ${
                          order.status === status
                            ? 'bg-white text-black'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* CUSTOMERS TAB */}
      {adminTab === 'customers' && (
        <div className="grid lg:grid-cols-3 gap-6">
          {customerDetails.map((customer, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-xl font-bold">{customer.name}</h3>
                  <p className="text-gray-400 text-sm">{customer.email}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center font-bold">
                  {customer.name.charAt(0)}
                </div>
              </div>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Total Orders</span>
                  <span>{customer.orders}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Spent</span>
                  <span>{customer.spent}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
