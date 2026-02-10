import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Download,
  Upload,
  ChevronRight,
  Star,
  Users,
  FileText,
  Shield,
  Menu,
  X,
  User,
  LogOut,
} from "lucide-react";

const Navigation = ({
  user =null,
  onUserClick,
  onSignInClick,
  onSignUpClick,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleUserClick = (e) => {
    e.stopPropagation();
    if (onUserClick) onUserClick();
  };

  return (
    <nav className="fixed z-150 w-full border-b border-emerald-500/20 backdrop-blur-xl bg-gradient-to-r from-slate-900/40 via-slate-900/40 to-slate-900/40 shadow-lg shadow-emerald-500/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-19">
          {/* Logo - Perfect Responsive */}
          <motion.div
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-500 drop-shadow-lg" />
            <span className="text-lg sm:text-xl md:text-2xl font-black bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 bg-clip-text text-transparent tracking-tight">
              NotesShare
            </span>
          </motion.div>

          {/* Desktop Navigation - Hidden on Mobile */}
          <div className="hidden md:flex items-center gap-2 sm:gap-4 lg:gap-6 xl:gap-8">
            <a
              href="#features"
              className="text-sm lg:text-base text-slate-300 hover:text-emerald-400 font-medium px-3 py-2 rounded-lg hover:bg-emerald-500/10 transition-all duration-300"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm lg:text-base text-slate-300 hover:text-emerald-400 font-medium px-3 py-2 rounded-lg hover:bg-emerald-500/10 transition-all duration-300"
            >
              How It Works
            </a>
            <a
              href="#about"
              className="text-sm lg:text-base text-slate-300 hover:text-emerald-400 font-medium px-3 py-2 rounded-lg hover:bg-emerald-500/10 transition-all duration-300"
            >
              About
            </a>
          </div>

          {/* Right Section - Responsive Actions */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
            {/* Auth/User Section */}
            <div className="flex items-center gap-2">
              {user ? (
                // USER EXISTS - Show Profile Avatar + Name + Role
                <>
                  {/* DESKTOP: Avatar + Name + Role */}
                  <motion.div
                    className="hidden md:flex items-center gap-3 cursor-pointer group relative"
                    onClick={handleUserClick}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Avatar */}
                    <div className="flex-shrink-0">
                      {user.profilePic ? (
                        <img
                          src={user.profilePic}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover border-3 border-emerald-500/40 shadow-lg ring-2 ring-emerald-500/20 group-hover:ring-emerald-500/50 transition-all duration-300"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-xl ring-2 ring-emerald-500/30 group-hover:shadow-emerald-500/50 group-hover:ring-emerald-500/50 transition-all duration-300 font-semibold text-white text-base drop-shadow-lg border-2 border-white/20">
                          {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                      )}
                    </div>

                    {/* Name + Role */}
                    <div className="min-w-0 flex-1 max-w-32 sm:max-w-48">
                      <p className="text-sm font-semibold text-white truncate group-hover:text-emerald-300 transition-colors line-clamp-1">
                        {user.name}
                      </p>
                      <p className="text-xs text-emerald-400 font-medium uppercase tracking-wide">
                        User
                      </p>
                    </div>
                  </motion.div>

                  {/* MOBILE: Avatar Only */}
                  <motion.div
                    className="md:hidden relative group cursor-pointer flex-shrink-0"
                    onClick={handleUserClick}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {user.profilePic ? (
                      <img
                        src={user.profilePic}
                        alt={user.name}
                        className="w-9 h-9 rounded-full object-cover border-3 border-emerald-500/40 shadow-lg ring-2 ring-emerald-500/20 group-hover:ring-emerald-500/40 transition-all duration-300"
                      />
                    ) : (
                      <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-xl ring-2 ring-emerald-500/30 group-hover:shadow-emerald-500/50 group-hover:ring-emerald-500/50 transition-all duration-300 font-semibold text-white text-sm drop-shadow-lg">
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                    )}
                  </motion.div>

                  {/* SHARED DROPDOWN - NO LAG PERFORMANCE */}
                  <SmoothDropdown
                    user={user}
                    onProfileClick={handleUserClick}
                    onSignOut={onSignOut}
                    isMobile={window.innerWidth < 768}
                  />
                </>
              ) : (
                // NO USER - Auth Buttons (Desktop)
                <div className="hidden md:flex items-center gap-3">
                  <motion.button
                    onClick={onSignInClick}
                    className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Sign In
                  </motion.button>
                  <motion.button
                    onClick={onSignUpClick}
                    className="px-5 py-2.5 text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 hover:from-emerald-600 hover:to-teal-600 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Started
                  </motion.button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button - Always Visible on Mobile */}
            <motion.button
              className="md:hidden p-1.5 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-emerald-500/30 text-slate-300 hover:text-white transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu - Perfect Responsive */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-emerald-500/20 bg-slate-900/95 backdrop-blur-2xl"
            >
              <div className="py-4 px-2 space-y-1">
                <a
                  href="#features"
                  className="block py-3 px-4 text-slate-300 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-xl font-medium transition-all duration-300"
                >
                  Features
                </a>
                <a
                  href="#how-it-works"
                  className="block py-3 px-4 text-slate-300 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-xl font-medium transition-all duration-300"
                >
                  How It Works
                </a>
                <a
                  href="#about"
                  className="block py-3 px-4 text-slate-300 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-xl font-medium transition-all duration-300"
                >
                  About
                </a>

                {/* Mobile Auth/User Section */}
                {user ? (
                  <div className="pt-4 border-t border-emerald-500/20 mt-4">
                    <div className="flex items-center gap-3 p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/30 mb-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm bg-gradient-to-br from-emerald-500 to-teal-500 text-white`}
                      >
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">
                          {user.name}
                        </p>
                        <p className="text-xs text-emerald-400">Member</p>
                      </div>
                    </div>
                    <motion.button
                      onClick={handleUserClick}
                      className="w-full text-left py-3 px-4 text-sm text-slate-300 hover:bg-emerald-500/20 hover:text-emerald-400 transition-all rounded-xl flex items-center gap-3 mb-2"
                      whileHover={{ x: 4 }}
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </motion.button>
                    <motion.button
                      onClick={onSignOut}
                      className="w-full text-left py-3 px-4 text-sm text-slate-300 hover:bg-red-500/20 hover:text-red-400 transition-all rounded-xl flex items-center gap-3"
                      whileHover={{ x: 4 }}
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </motion.button>
                  </div>
                ) : (
                  <div className="pt-4 border-t border-emerald-500/20 mt-4 space-y-2">
                    <motion.button
                      onClick={onSignInClick}
                      className="w-full py-3 px-4 text-sm font-medium text-slate-300 hover:bg-emerald-500/20 hover:text-emerald-400 transition-all rounded-xl flex items-center justify-center"
                      whileHover={{ scale: 1.02 }}
                    >
                      Sign In
                    </motion.button>
                    <motion.button
                      onClick={onSignUpClick}
                      className="w-full py-3 px-4 font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all flex items-center justify-center"
                      whileHover={{ scale: 1.02 }}
                    >
                      Get Started
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;

const SmoothDropdown = ({ user, onProfileClick, onSignOut }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef(null);
  const timeoutRef = React.useRef(null);

  // PERFECT RESPONSIVE POSITIONING
  const getPositionClass = () => {
    if (typeof window === "undefined") return "right-0";
    const isMobile = window.innerWidth < 768;
    return isMobile ? "right-0" : "left-0 -top-2";
  };

  // SMOOTH STATE MANAGEMENT - NO LAG
  React.useEffect(() => {
    if (isOpen) {
      timeoutRef.current = setTimeout(() => {}, 100); // Preload animations
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isOpen]);

  // CLICK OUTSIDE - PERFECT CLEANUP
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative md:block hidden" ref={dropdownRef}>
      <div
        className={`absolute ${getPositionClass()} mt-2 w-48 z-50 pointer-events-none`}
        style={{
          opacity: isOpen ? 1 : 0,
          transform: isOpen
            ? "scale(1) translateY(0)"
            : "scale(0.95) translateY(10px)",
          transition:
            "opacity 0.15s ease-out, transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          pointerEvents: isOpen ? "auto" : "none",
        }}
      >
        <motion.div
          className="bg-slate-900/98 backdrop-blur-xl border border-emerald-500/40 rounded-2xl py-2 shadow-2xl shadow-emerald-500/25 overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.12, ease: "easeOut" }}
        >
          {/* User Info */}
          <div className="px-4 py-3 border-b border-emerald-500/30 bg-gradient-to-b from-emerald-500/5 to-transparent">
            <p className="text-sm font-semibold text-white truncate">
              {user.name}
            </p>
            <p className="text-xs text-emerald-400 font-medium uppercase tracking-wide flex items-center gap-1">
              User{" "}
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            </p>
          </div>

          {/* Profile Action */}
          <motion.button
            onClick={() => {
              onProfileClick();
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-emerald-500/20 hover:text-emerald-400 transition-all  flex items-center gap-3 group/item"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <User className="w-4 h-4 group-hover/item:text-emerald-400 flex-shrink-0" />
            Profile
          </motion.button>

          {/* Sign Out */}
          <motion.button
            onClick={() => {
              onSignOut();
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-red-500/20 hover:text-red-400 transition-all  flex items-center gap-3 group/item"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut className="w-4 h-4 group-hover/item:text-red-400 flex-shrink-0" />
            Sign Out
          </motion.button>
        </motion.div>
      </div>

      {/* CLICK TRIGGER - DESKTOP HOVER */}
      <div
        className="absolute inset-0 z-40 cursor-pointer md:block hidden"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      />

      {/* CLICK TRIGGER - MOBILE TAP */}
      <div
        className="absolute inset-0 z-40 cursor-pointer md:hidden block"
        onClick={() => setIsOpen(!isOpen)}
      />
    </div>
  );
};
