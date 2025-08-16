import { useState } from 'react'
import { motion } from 'framer-motion'
import BackgroundFX from './components/BackgroundFX'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="relative min-h-screen text-white">
      <BackgroundFX />

      {/* Top bar */}
      <header className="relative z-10 container mx-auto px-6 pt-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-400 via-purple-400 to-fuchsia-400 p-[2px] shadow-glow">
            <div className="h-full w-full rounded-2xl bg-[#0b1020] grid place-items-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="10" width="3" height="10" rx="1" fill="#60A5FA"/>
                <rect x="8.5" y="6" width="3" height="14" rx="1" fill="#A78BFA"/>
                <rect x="14" y="3" width="3" height="17" rx="1" fill="#F472B6"/>
              </svg>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold drop-shadow-[0_2px_10px_rgba(99,102,241,.35)]">
            Excel Analytics Platform
          </h1>
          <span className="badge">Premium</span>
        </div>

        <button className="px-4 py-2 rounded-xl bg-fuchsia-600/90 hover:bg-fuchsia-500 transition border border-white/10 shadow-glow text-sm">
          Admin Login
        </button>
      </header>

      {/* Auth Card */}
      <main className="relative z-10 container mx-auto px-6 py-10 lg:py-14 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: .98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: .6 }}
          className="glass rounded-3xl w-full max-w-md p-8 sm:p-10"
        >
          <div className="w-full text-center mb-6">
            <div className="mx-auto h-11 w-11 rounded-2xl bg-white/10 grid place-items-center mb-3 border border-white/10">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 13c2.761 0 5-2.239 5-5S14.761 3 12 3 7 5.239 7 8s2.239 5 5 5Z" stroke="white" strokeOpacity=".7" strokeWidth="1.5"/>
                <path d="M20 21a8 8 0 1 0-16 0" stroke="white" strokeOpacity=".6" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Login</h2>
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <button className="tab tab-active">Login</button>
            <button className="tab tab-inactive">Sign Up</button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e)=>{e.preventDefault(); alert('Login clicked! (Wire up your API here)')}}
            className="space-y-4"
          >
            <input
              className="input"
              type="email"
              placeholder="harshraaj3435@gmail.com"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />
            <button type="submit" className="neon-btn">Login</button>
          </form>

          <div className="mt-6 text-center text-xs text-gray-300/80">
            By continuing, you agree to our Terms & Privacy.
          </div>
        </motion.div>
      </main>

      {/* Bottom glow */}
      <div className="wave"></div>
    </div>
  )
}
