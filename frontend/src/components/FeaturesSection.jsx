import React from "react";
import { motion } from "framer-motion";
import {
  Upload,
  Download,
  Shield,
  Shield as ShieldIcon,
  Users,
  TrendingUp,
} from "lucide-react";
import StarBackground from "./util/StarBackground";

const FeaturesSection = ({ className = "" }) => {
  const features = [
    {
      icon: Upload,
      title: "Easy Upload",
      description:
        "Admins can upload notes instantly with simple drag-and-drop interface.",
      badgeText: "Admin Only",
    },
    {
      icon: Download,
      title: "Quick Access",
      description:
        "Students browse, search, and download notes with one click. No hassle.",
      badgeText: "Student Access",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description:
        "Data protected with enterprise-grade encryption. 24/7 cloud availability.",
      badgeText: "Protected",
    },
  ];

  return (
    <section
      className={`py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-emerald-950     to-slate-900 text-white overflow-hidden font-sans relative ${className}`}
    >
        <StarBackground/>
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-emerald-900/5 via-transparent to-slate-900/5 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/2 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-24 lg:mb-32 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-emerald-500/10 border border-emerald-500/40 rounded-full px-6 py-2 mb-8 backdrop-blur-xl shadow-xl shadow-emerald-500/20 mx-auto max-w-max"
          >
            <ShieldIcon className="w-4.5 h-4.5 text-emerald-400 drop-shadow-md" />
            <span className="text-sm font-semibold text-emerald-300 tracking-wide">
              Secure & Easy Sharing
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight mb-8 leading-tight">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent drop-shadow-2xl">
              NotesShare?
            </span>
          </h2>

          <p className="text-xl lg:text-2xl xl:text-3xl text-slate-300/95 max-w-3xl mx-auto leading-relaxed font-medium backdrop-blur-sm">
            The ultimate platform for seamless note sharing and collaborative
            learning
          </p>
        </motion.div>

        {/* Enhanced Feature Cards Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-20 lg:mb-24">
  {features.map((feature, index) => {
    const Icon = feature.icon
    return (
      <motion.div
        key={feature.title}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.12 }}
        viewport={{ once: true }}
        whileHover={{ y: -6, scale: 1.02 }}
        className="group relative bg-slate-800/50 backdrop-blur-xl border border-white/10 hover:border-emerald-400/50 rounded-2xl p-7 lg:p-9 h-full shadow-xl hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-400 hover:bg-slate-800/70"
      >
        {/* Simple gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl -z-10" />
        
        {/* Clean positioned badge */}
        <div className="absolute top-5 right-5 inline-flex items-center gap-1.5 bg-white/10 border border-emerald-500/30 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-md group-hover:border-emerald-400/50 transition-all duration-300 z-10">
          <div className="w-2 h-2 bg-emerald-400 rounded-full" />
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
            {feature.badgeText}
          </span>
        </div>

        {/* Clean icon */}
        <motion.div 
          className="mx-auto mb-6 w-16 h-16 lg:w-20 lg:h-20 mt-16 lg:mt-18 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:shadow-emerald-500/50 group-hover:scale-105 transition-all duration-400 border border-white/20"
          whileHover={{ rotate: 5 }}
        >
          <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-white drop-shadow-lg" />
        </motion.div>

        {/* Clean content */}
        <div className="text-center space-y-3 mt-2">
          <h3 className="text-xl lg:text-2xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors duration-300 leading-tight">
            {feature.title}
          </h3>
          <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
            {feature.description}
          </p>
          
          {/* Simple stats */}
          <div className="flex items-center justify-center gap-4 mt-5 pt-3 border-t border-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pt-3">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400">
              <Users className="w-3.5 h-3.5" />
              <span>2K+</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-teal-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Live</span>
            </div>
          </div>
        </div>

        {/* Simple bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-emerald-400/40 via-emerald-400/70 to-emerald-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mx-6 rounded-full" />
      </motion.div>
    )
  })}
</div>


        {/* Enhanced CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/40 backdrop-blur-xl rounded-2xl p-1.5 shadow-2xl shadow-emerald-500/25 mx-auto max-w-max group hover:shadow-emerald-500/40 hover:border-emerald-400/60 transition-all duration-400">
            <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full shadow-lg animate-pulse" />
            <motion.button
              className="px-10 py-5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white font-bold text-xl lg:text-2xl rounded-xl shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 hover:scale-101 hover:from-emerald-600 hover:to-teal-600 transition-all duration-400 border border-white/30 backdrop-blur-xl font-semibold tracking-wide"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
