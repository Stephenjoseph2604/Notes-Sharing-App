// Footer.jsx - PERFECT Alignment Fixed + Premium Green Theme
import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  ChevronRight,
  Shield,
  Star,
  Users,
  Twitter,
  Linkedin,
  MessageCircle,
  Mail,
  Download,
  FileText,
  Sparkles,
  Award,
  TrendingUp,
} from "lucide-react";
import StarBackground from "./util/StarBackground";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900/95 backdrop-blur-3xl border-t border-emerald-500/40 shadow-2xl shadow-emerald-500/10 pt-12 pb-8">
      <StarBackground/>
      {/* Background Glow Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-teal-500/10" />
      <div className="absolute top-6 left-6 w-32 h-32 bg-emerald-400/15 rounded-full blur-3xl -z-10 animate-pulse" />
      <div
        className="absolute bottom-6 right-6 w-24 h-24 bg-teal-400/15 rounded-full blur-3xl -z-10 animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* PERFECTLY ALIGNED Main Footer - 12 Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-10">
          {/* Brand Section - Fixed Span */}
          <div className="lg:col-span-5 space-y-6">
            {/* Logo Card */}
            <motion.div
              className="flex items-start gap-4 p-5 bg-gradient-to-br from-emerald-500/8 to-teal-500/8 rounded-2xl border border-emerald-500/20 backdrop-blur-xl hover:shadow-xl hover:shadow-emerald-500/20 transition-all group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 via-teal-500 to-green-500 rounded-2xl p-3 shadow-2xl shadow-emerald-500/50 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent -skew-x-12 animate-pulse" />
                <BookOpen className="w-7 h-7 text-white drop-shadow-2xl relative z-10" />
              </div>
              <div className="min-w-0 pt-1">
                <h3 className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 bg-clip-text text-transparent tracking-tight leading-tight drop-shadow-lg">
                  NotesShare
                </h3>
                <p className="text-emerald-300 text-sm font-medium mt-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 flex-shrink-0" />
                  Learning simplified
                </p>
              </div>
            </motion.div>

            {/* Social Icons - Fixed Container */}
            <div className="p-4 bg-slate-800/70 backdrop-blur-xl rounded-xl border border-emerald-500/20 shadow-lg">
              <div className="flex gap-2.5">
                {[
                  { Icon: Twitter, color: "text-sky-400 hover:text-sky-300" },
                  {
                    Icon: Linkedin,
                    color: "text-blue-400 hover:text-blue-300",
                  },
                  {
                    Icon: MessageCircle,
                    color: "text-indigo-400 hover:text-indigo-300",
                  },
                  {
                    Icon: Mail,
                    color: "text-emerald-400 hover:text-emerald-300",
                  },
                ].map(({ Icon, color }, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className={`flex-1 h-14 rounded-xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 border border-slate-700/50 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/25 p-3 transition-all duration-400 group backdrop-blur-xl relative overflow-hidden ${color}`}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl blur-sm" />
                    <Icon className="w-6 h-6 mx-auto group-hover:scale-110 drop-shadow-xl relative z-10" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links - PERFECT Alignment */}
          <div className="lg:col-span-3 bg-gradient-to-b from-slate-800/80/80 to-slate-900/80 backdrop-blur-2xl rounded-2xl p-6 border border-emerald-500/25 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/20 transition-all">
            <h4 className="text-lg font-black mb-6 flex items-center gap-2.5 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg">
              <ChevronRight className="w-5 h-5 flex-shrink-0" />
              Quick Access
            </h4>
            <div className="space-y-3">
              {[
                { label: "Browse Notes", icon: FileText },
                { label: "My Downloads", icon: Download },
                { label: "Credits", icon: Award },
                { label: "Profile", icon: Users },
              ].map(({ label, icon: Icon }, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="group flex items-center gap-3.5 text-sm py-3 px-4 rounded-xl bg-slate-700/60 hover:bg-gradient-to-r hover:from-emerald-500/15 hover:to-teal-500/15 border border-slate-700/50 hover:border-emerald-500/40 transition-all duration-400 backdrop-blur-sm text-slate-300 hover:text-emerald-300 font-medium h-14"
                  whileHover={{ x: 8, scale: 1.02 }}
                >
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/25 transition-all">
                    <Icon className="w-4.5 h-4.5 text-emerald-400 group-hover:text-emerald-300 drop-shadow-sm" />
                  </div>
                  <span className="flex-1">{label}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* PERFECTLY ALIGNED Stats Section */}
          <div className="lg:col-span-4 bg-gradient-to-b from-slate-800/80 to-slate-900/80 backdrop-blur-2xl rounded-2xl p-6 border border-emerald-500/25 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/20 transition-all">
            {/* Header - Fixed Height */}
            <div className="flex items-center gap-2.5 mb-6 h-10">
              <div className="w-6 h-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-padding p-1 rounded-lg flex items-center justify-center shadow-lg">
                <TrendingUp className="w-4.5 h-4.5 text-white drop-shadow-sm flex-shrink-0" />
              </div>
              <h4 className="text-lg font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg leading-tight">
                Live Stats
              </h4>
            </div>

            {/* PERFECTLY ALIGNED Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 h-[176px]">
              {[
                {
                  num: "12K+",
                  label: "Notes",
                  icon: FileText,
                  color: "emerald",
                },
                {
                  num: "1M+",
                  label: "Downloads",
                  icon: Download,
                  color: "emerald",
                },
                {
                  num: "50K+",
                  label: "Users",
                  icon: Users,
                  color: "emerald",
                },
              ].map(({ num, label, icon: Icon, color }, i) => (
                <motion.div
                  key={i}
                  className="group relative h-full min-h-[52px] p-3 rounded-xl bg-gradient-to-b from-slate-700/80 to-slate-800/60 border border-slate-700/70 hover:border-emerald-500/60 hover:shadow-xl hover:shadow-emerald-500/25 transition-all backdrop-blur-xl flex flex-col justify-between cursor-pointer shadow-md"
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 opacity-0 group-hover:opacity-100 transition-all rounded-xl backdrop-blur-sm" />

                  {/* Icon - Fixed Size & Position */}
                  <div
                    className={`w-12 h-12 mx-auto bg-${color}-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-${color}-500/40 transition-all shadow-lg flex-shrink-0 mt-1`}
                  >
                    <Icon
                      className={`w-5 h-5 text-${color}-400 group-hover:text-${color}-300 drop-shadow-md relative z-10`}
                    />
                  </div>

                  {/* Number - Fixed Position */}
                  <div
                    className={`text-lg lg:text-xl font-black bg-gradient-to-r from-${color}-400 to-${color}-300 bg-clip-text text-transparent drop-shadow-lg text-center relative z-10 mt-2 leading-tight`}
                  >
                    {num}
                  </div>

                  {/* Label - Fixed Position */}
                  <div className="text-xs text-slate-400 uppercase tracking-wider text-center font-semibold relative z-10 mt-1 leading-tight flex-shrink-0">
                    {label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* PERFECTLY ALIGNED Bottom Bar */}
        <div className="border-t border-emerald-500/25  bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-slate-900/95 backdrop-blur-2xl rounded-3xl -mx-4 sm:-mx-6 lg:-mx-8 px-6 sm:px-8 lg:px-12 shadow-2xl shadow-emerald-500/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 py-4">
            {/* Copyright - Fixed Height */}
            <div className="flex items-center gap-2.5 font-semibold text-slate-200 order-2 lg:order-1 min-h-[48px]">
              <Shield className="w-5 h-5 text-emerald-400 drop-shadow-sm flex-shrink-0" />
              <span className="text-sm leading-5">
                © 2026 NotesShare. Built with ❤️ for students
              </span>
            </div>

            {/* Legal Links - Fixed Height & Perfect Spacing */}
            <div className="flex gap-3 order-1 lg:order-2 min-h-[48px] flex-wrap items-center">
              {["Privacy Policy", "Terms of Service", "Support"].map(
                (label, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className="group relative h-12 px-5 py-2.5 rounded-2xl font-semibold text-sm text-slate-300 hover:text-emerald-300 bg-slate-800/80 hover:bg-gradient-to-r hover:from-emerald-500/25 hover:to-teal-500/25 border border-slate-700/70 hover:border-emerald-500/50 shadow-lg hover:shadow-emerald-500/30 backdrop-blur-xl flex items-center justify-center min-w-[110px] transition-all duration-400 flex-shrink-0"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <span className="relative z-20 font-medium">{label}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/30 to-teal-500/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 -inset-1 blur-sm scale-105" />
                  </motion.a>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Status Badge - Fixed Position */}
        <motion.div
          className="absolute -top-4 right-4 px-4 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold rounded-full shadow-2xl shadow-emerald-500/50 backdrop-blur-xl border-2 border-emerald-500/50"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🚀 Live Platform
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
