// NotesShareLanding.jsx
import React from "react"
import { motion } from "framer-motion"
import { BookOpen, Download, Upload, ChevronRight, Star, Users, FileText, Shield, Menu, X } from "lucide-react"
import Navigation from "./util/Navigation"
import StarBackground from "./util/StarBackground"
import FloatingSphere from "./util/FloatingSphere"
import FeaturesSection from "./FeaturesSection"

// Separated Navigation Component

// Floating Animation Component


// Star Background Component


export function NotesShareLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white overflow-x-hidden font-sans selection:bg-emerald-500/30">
      <StarBackground />
      <Navigation />

      {/* Hero Section */}
      <main className="relative pt-20 pb-16 sm:pt-32 sm:pb-24 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            {/* Left Column: Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 text-center lg:text-left"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-emerald-200">
                  Secure & Easy Sharing
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                Share Notes,{" "}
                <br className="hidden lg:block" />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 bg-clip-text text-transparent">
                  Empower Learning
                </span>
              </h1>

              {/* Subtext */}
              <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                A seamless platform for admins to share educational notes and students 
                to access them instantly. Download, learn, and excel in your studies.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                <button className="inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:scale-105 border border-transparent" type="button">
                  Access Notes
                  <Download className="w-4 h-4 ml-2" />
                </button>
                <button className="inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 bg-white/5 backdrop-blur-sm border border-emerald-500/30 text-white hover:bg-emerald-500/10 hover:border-emerald-500/50" type="button">
                  Admin Login
                  <ChevronRight className="w-4 h-4 ml-2" />
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 overflow-hidden bg-slate-700 ring-2 ring-emerald-500/20">
                      <img
                        src={`https://i.pravatar.cc/100?img=${i + 20}`}
                        alt="User avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center text-xs font-bold text-white ring-2 ring-emerald-500/20">
                    +5k
                  </div>
                </div>
                <div className="text-sm text-slate-400">
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 text-emerald-400 fill-emerald-400 mr-1" />
                    ))}
                  </div>
                  <span className="mt-1 block">Trusted by students</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 mt-16 lg:mt-0 relative"
            >
              {/* Decorative Spheres */}
              <FloatingSphere className="w-64 h-64 bg-emerald-600/20 -top-12 -right-12" delay={0} />
              <FloatingSphere className="w-48 h-48 bg-teal-600/20 bottom-0 -left-12" delay={2} />

              {/* Main Card */}
              <div className="relative rounded-2xl bg-slate-800/50 border border-emerald-500/20 backdrop-blur-xl p-2 shadow-2xl overflow-hidden group hover:border-emerald-500/40 transition-all duration-500">
                {/* Card Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Browser/App Window */}
                <div className="relative bg-slate-800/20 rounded-xl overflow-hidden border border-emerald-500/10">
                  {/* Window Header */}
                  <div className="h-8 bg-slate-950 border-b border-emerald-500/10 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/40" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
                  </div>

                  {/* App Content */}
                  <div className="p-6 space-y-4">
                    {/* Notes List Mockup */}
                    <div className="space-y-3">
                      {/* Note Item 1 */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="bg-slate-800/80 rounded-lg p-4 border border-emerald-500/30 hover:border-emerald-500/50 hover:bg-slate-800/90 transition-all cursor-pointer group/item"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/20">
                              <FileText className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-white mb-1 group-hover/item:text-emerald-400 transition-colors">
                                Data Structures - Complete Notes
                              </h4>
                              <p className="text-xs text-slate-400">
                                Unit 1-5 • PDF • 2.4 MB
                              </p>
                            </div>
                          </div>
                          <button className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors border border-emerald-500/20 hover:border-emerald-500/40">
                            <Download className="w-4 h-4 text-emerald-400" />
                          </button>
                        </div>
                      </motion.div>

                      {/* Note Item 2 */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.5 }}
                        className="bg-slate-800/80 rounded-lg p-4 border border-teal-500/30 hover:border-teal-500/50 hover:bg-slate-800/90 transition-all cursor-pointer group/item"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-500/20">
                              <FileText className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-white mb-1 group-hover/item:text-teal-400 transition-colors">
                                Operating Systems Revision
                              </h4>
                              <p className="text-xs text-slate-400">
                                Important Topics • PDF • 1.8 MB
                              </p>
                            </div>
                          </div>
                          <button className="p-2 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 transition-colors border border-teal-500/20 hover:border-teal-500/40">
                            <Download className="w-4 h-4 text-teal-400" />
                          </button>
                        </div>
                      </motion.div>

                      {/* Note Item 3 */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.5 }}
                        className="bg-slate-800/80 rounded-lg p-4 border border-green-500/30 hover:border-green-500/50 hover:bg-slate-800/90 transition-all cursor-pointer group/item"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/20">
                              <FileText className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-white mb-1 group-hover/item:text-green-400 transition-colors">
                                Database Management Systems
                              </h4>
                              <p className="text-xs text-slate-400">
                                SQL Queries & Examples • PDF • 3.1 MB
                              </p>
                            </div>
                          </div>
                          <button className="p-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 transition-colors border border-green-500/20 hover:border-green-500/40">
                            <Download className="w-4 h-4 text-green-400" />
                          </button>
                        </div>
                      </motion.div>
                    </div>

                    {/* Stats Bar */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.2, duration: 0.5 }}
                      className="mt-6 pt-4 border-t border-emerald-500/10 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2 text-slate-400">
                        <Users className="w-4 h-4 text-emerald-400" />
                        <span>2,547 Downloads</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Upload className="w-4 h-4 text-teal-400" />
                        <span>Updated Today</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>


      </main>


    </div>
  )
}