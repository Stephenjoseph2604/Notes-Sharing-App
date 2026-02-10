import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  CreditCard, Download, Zap, Shield, TrendingUp 
} from 'lucide-react'

const PricingSection = ({ className = '' }) => {
  const [billingPeriod, setBillingPeriod] = useState('monthly')

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      monthlyPrice: 9,
      yearlyPrice: 90,
      description: 'Perfect for individuals',
      features: ['50 Downloads', 'Basic Search', 'PDF Support'],
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      monthlyPrice: 29,
      yearlyPrice: 290,
      description: 'Best for students',
      features: ['Unlimited Downloads', 'Advanced Search', 'All Formats', 'Priority Support'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthlyPrice: 99,
      yearlyPrice: 990,
      description: 'For institutions',
      features: ['Everything Unlimited', 'Team Dashboard', 'API Access', '24/7 Support'],
      popular: false
    }
  ]

  const handleBuy = (planId) => {
    const plan = plans.find(p => p.id === planId)
    const price = billingPeriod === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice
    console.log('Purchase Plan:', { plan: planId, billing: billingPeriod, price, credits: billingPeriod === 'monthly' ? 1000 : 12000 })
    alert(`Selected ${plan.name} (${billingPeriod}) - Check console!`)
  }

  return (
    <section className={`py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-emerald-900/5 via-transparent to-slate-900/5" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16 max-w-2xl mx-auto"
        >
          <motion.div 
            className="inline-flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-5 py-2 mb-6 backdrop-blur-xl shadow-lg mx-auto"
            whileHover={{ scale: 1.02 }}
          >
            <CreditCard className="w-4.5 h-4.5 text-emerald-400" />
            <span className="text-sm font-bold text-emerald-300 tracking-wide">Buy Credits</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text leading-tight">
            Choose Your Plan
          </h2>
          <p className="text-lg md:text-xl text-slate-300/90 max-w-md mx-auto leading-relaxed">
            Flexible pricing. Pay as you go or save annually.
          </p>
        </motion.div>

        {/* Compact Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-10 lg:mb-12"
        >
          <div className="bg-slate-800/40 backdrop-blur-xl border border-white/10 rounded-xl p-1 shadow-lg flex">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-5 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-5 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
                billingPeriod === 'yearly'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              Yearly <span className="text-emerald-400 text-xs ml-1">SAVE 17%</span>
            </button>
          </div>
        </motion.div>

        {/* Compact Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => {
            const price = billingPeriod === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative h-full bg-gradient-to-b from-slate-800/60 via-slate-800/40 to-slate-900/50 backdrop-blur-2xl border ${
                  plan.popular 
                    ? 'border-emerald-500/50 shadow-xl shadow-emerald-500/25 ring-2 ring-emerald-500/30' 
                    : 'border-white/10 hover:border-emerald-500/40'
                } rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-emerald-500/20 transition-all duration-500 `}
              >
                {/* Compact Popular Badge */}
                {plan.popular && (
                  <motion.div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-emerald-500/40"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                  >
                    Most Popular
                  </motion.div>
                )}

                {/* Compact Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-teal-500/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />

                {/* Compact Icon */}
                <motion.div 
                  className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-xl shadow-emerald-500/30 mb-6 group-hover:scale-105 transition-all duration-400 border border-white/20"
                  whileHover={{ rotate: 5 }}
                >
                  {plan.id === 'starter' && <CreditCard className="w-8 h-8 text-white drop-shadow-lg" />}
                  {plan.id === 'pro' && <Download className="w-8 h-8 text-white drop-shadow-lg" />}
                  {plan.id === 'enterprise' && <Shield className="w-8 h-8 text-white drop-shadow-lg" />}
                </motion.div>

                {/* Compact Plan Info */}
                <div className="text-center space-y-3 mb-6">
                  <h3 className="text-xl lg:text-2xl font-black text-white mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-slate-400 text-xs uppercase tracking-wide">
                    {plan.description}
                  </p>
                  
                  <div className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text">
                    ${price}
                    <span className="text-lg font-normal text-slate-400">/{billingPeriod === 'yearly' ? 'yr' : 'mo'}</span>
                  </div>
                </div>

                {/* Compact Features */}
                <div className="space-y-2 mb-6">
                  {plan.features.map((feature, fIndex) => (
                    <div key={feature} className="flex items-center gap-2.5 p-2.5 bg-white/5 backdrop-blur-sm rounded-lg group-hover:bg-white/10 transition-all duration-300">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-sm" />
                      <span className="text-slate-300 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Compact Buy Button */}
                <motion.button
                  onClick={() => handleBuy(plan.id)}
                  className={`w-full py-3 px-5 rounded-xl font-bold text-sm shadow-lg border transition-all duration-400 flex items-center justify-center gap-2 backdrop-blur-sm ${
                    plan.popular
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:from-emerald-600 hover:to-teal-600 border-emerald-400/40'
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-emerald-400/40 hover:shadow-emerald-500/20'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {plan.popular ? (
                    <>
                      Buy {plan.name} <TrendingUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Get Started <Zap className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PricingSection
