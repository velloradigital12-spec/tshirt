import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function AuthPage() {
  const { setCurrentPage, loginUser } = useApp()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = () => {
    const result = loginUser(email, password, name)
    if (!result.success) {
      alert(result.message)
    }
  }

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-5 py-16">
      <div className="grid lg:grid-cols-2 bg-zinc-950 border border-white/10 rounded-[40px] overflow-hidden max-w-6xl w-full shadow-2xl">
        <div className="hidden lg:block relative">
          <img
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1200&auto=format&fit=crop&q=80"
            alt="Auth"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-10 left-10">
            <p className="uppercase text-sm tracking-[0.3em] text-gray-300 mb-3">
              Premium Streetwear
            </p>
            <h2 className="text-5xl font-black leading-tight max-w-md">
              Join The Vellora Community
            </h2>
          </div>
        </div>

        <div className="p-8 lg:p-14 flex flex-col justify-center">
          <div className="flex bg-white/5 rounded-full p-2 mb-8 lg:mb-10 border border-white/10">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-full font-semibold transition ${
                isLogin ? 'bg-white text-black' : 'text-gray-400'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-full font-semibold transition ${
                !isLogin ? 'bg-white text-black' : 'text-gray-400'
              }`}
            >
              Sign Up
            </button>
          </div>

          <h2 className="text-3xl lg:text-4xl font-black mb-3">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-400 mb-6 lg:mb-8">
            {isLogin
              ? 'Login to access your premium streetwear collection.'
              : 'Join Vellora Wear and explore exclusive collections.'}
          </p>

          <div className="space-y-4 lg:space-y-5">
            {!isLogin && (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Full Name"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30"
              />
            )}
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email Address"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30"
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30"
            />
            <button
              onClick={handleSubmit}
              className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition duration-300"
            >
              {isLogin ? 'Login Now' : 'Create Account'}
            </button>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            className="mt-6 text-gray-400 hover:text-white transition"
          >
            ← Back To Home
          </button>
        </div>
      </div>
    </section>
  )
}
