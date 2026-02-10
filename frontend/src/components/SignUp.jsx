// SignUp.jsx - Compact 100vh Fullscreen with OTP
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Shield, ArrowRight, CheckCircle } from 'lucide-react'

const SignUp = ({ className = '' }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    console.log('📝 Sign Up:', formData)
    setTimeout(() => {
      setIsLoading(false)
      setStep(2)
    }, 1200)
  }

  const handleOtpSubmit = (e) => {
    e.preventDefault()
    if (otp === '123456') {
      console.log('✅ Verified:', { ...formData, otp })
      alert('Account Created! Go to SignIn page 🎉')
    } else {
      alert('Wrong OTP! Demo: 123456')
    }
  }

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 flex items-center justify-center px-4 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(16,185,129,0.1),transparent)]" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 w-full max-w-sm">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 backdrop-blur-3xl border border-white/15 rounded-3xl p-8 shadow-2xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-500"
        >
          {/* Header */}
          <div className="text-center mb-8 ">
            <motion.div 
              className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-xl shadow-emerald-500/40 mb-4"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 ? (
                <User className="w-7 h-7 text-white drop-shadow-md" />
              ) : (
                <CheckCircle className="w-7 h-7 text-white drop-shadow-md" />
              )}
            </motion.div>
            <h2 className="text-2xl font-black text-transparent bg-gradient-to-r from-white to-slate-200 bg-clip-text mb-1">
              {step === 1 ? 'Create Account' : 'Verify OTP'}
            </h2>
            <p className="text-slate-400 text-sm">
              {step === 1 ? 'Join us today' : `Code sent to ${formData.email}`}
            </p>
          </div>

          {step === 1 ? (
            /* Signup Form */
            <form onSubmit={handleFormSubmit} className="space-y-5 ">
              <div className="relative">
                <div className="relative mb-3">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-emerald-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full pl-11 pr-4 py-3 bg-slate-900/10 backdrop-blur-xl border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300 text-sm shadow-md hover:shadow-emerald-500/20"
                    placeholder="Full name"
                  />
                </div>
              </div>

              <div className="relative">
                <div className="relative mb-3">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-emerald-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full pl-11 pr-4 py-3 bg-slate-900/10 backdrop-blur-xl border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300 text-sm shadow-md hover:shadow-emerald-500/20"
                    placeholder="Email address"
                  />
                </div>
              </div>

              <div className="relative">
                <div className="relative mb-6">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-emerald-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleFormChange}
                    required
                    className="w-full pl-11 pr-4 py-3 bg-slate-900/10 backdrop-blur-xl border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300 text-sm shadow-md hover:shadow-emerald-500/20"
                    placeholder="Password"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 border border-white/20 flex items-center justify-center gap-2 backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Continue'
                )}
              </motion.button>

              <div className="text-center pt-4 border-t border-slate-800/50">
                <p className="text-xs text-slate-500">
                  Have account?{' '}
                  <a href="/signin" className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                    Sign in
                  </a>
                </p>
              </div>
            </form>
          ) : (
            /* OTP Form */
            <form onSubmit={handleOtpSubmit} className="space-y-6 text-center">
              <div className="mx-auto w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500/40 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-9 h-9 text-emerald-400" />
              </div>
              
              <div className="space-y-2 mb-8">
                <p className="text-xs text-slate-400">Demo OTP: <strong className="text-emerald-400">123456</strong></p>
                <p className="text-xs text-slate-500">Enter verification code</p>
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0,6))}
                  maxLength={6}
                  className="w-full text-center text-xl font-black tracking-widest py-6 px-4 bg-slate-900/90 backdrop-blur-2xl border-2 border-white/30 rounded-2xl text-emerald-400 focus:border-emerald-500 focus:ring-2 ring-emerald-500/40 transition-all duration-400 shadow-xl hover:shadow-emerald-500/30"
                  placeholder="000000"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-[1.02] transition-all duration-300 border border-white/20 flex items-center justify-center gap-2 backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <CheckCircle className="w-4 h-4" />
                Verify
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default SignUp
