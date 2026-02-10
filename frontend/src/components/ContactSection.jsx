import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, Phone, MapPin, Send, User, Mail as MailIcon 
} from 'lucide-react'

const ContactSection = ({ className = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')

    // Print JSON to console
    console.log('Contact Form Submission:', JSON.stringify(formData, null, 2))

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1200)
  }

  const contactInfo = [
    {
      icon: MailIcon,
      title: 'Email',
      value: 'hello@noteshare.com',
      href: 'mailto:hello@noteshare.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 98765 43210',
      href: 'tel:+919876543210'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Coimbatore, TN',
      href: '#'
    }
  ]

  return (
    <section className={`py-20 lg:py-24 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white overflow-hidden font-sans relative ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-emerald-900/5 via-transparent to-slate-900/5 pointer-events-none" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-xl shadow-lg mx-auto">
            <MailIcon className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-300 tracking-wide">Get In Touch</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 leading-tight">
            Let's Connect{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent">
              Today
            </span>
          </h2>
        </motion.div>

        {/* Compact 2-col layout */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info - Smaller */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group flex items-start gap-3 p-4 bg-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 rounded-xl hover:bg-slate-800/60 transition-all duration-300 cursor-pointer"
              >
                <motion.div 
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 shrink-0 shadow-md mt-0.5"
                  whileHover={{ scale: 1.05 }}
                >
                  <info.icon className="w-5 h-5 text-white drop-shadow" />
                </motion.div>
                
                <div className="min-w-0">
                  <h4 className="text-sm lg:text-base font-bold text-white mb-0.5 group-hover:text-emerald-400 truncate">
                    {info.title}
                  </h4>
                  <a href={info.href} className="text-slate-300 hover:text-emerald-400 text-sm font-medium transition-colors block truncate">
                    {info.value}
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Compact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 lg:p-8 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-slate-900/60 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 transition-all duration-300 text-sm"
                        placeholder="Your name"
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-slate-900/60 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 transition-all duration-300 text-sm"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">Subject</label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-900/60 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 transition-all duration-300 text-sm"
                    placeholder="What's this about?"
                  />
                </div>

                <div className="relative">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-900/60 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-slate-400 resize-vertical focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500/40 transition-all duration-300 text-sm"
                    placeholder="Your message..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm py-3 px-6 rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-102 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300 border border-white/20 backdrop-blur-sm flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-medium"
                  >
                    Message sent! Check console 👇
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
