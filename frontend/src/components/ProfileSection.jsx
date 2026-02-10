// COMPLETE User Profile Section - Downloads Activity & Edit Overlay
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  User, Star, Download, Shield, Settings, LogOut, Edit3, 
  Crown, Award, Calendar, MapPin, Mail, BookOpen, Camera, Save,
  X, FileText, Clock, TrendingUp
} from "lucide-react"
import StarBackground from "./util/StarBackground"

const ProfileSection = () => {
  const [activeTab, setActiveTab] = useState("overview")
  const [showEditOverlay, setShowEditOverlay] = useState(false)
  const [userData, setUserData] = useState({
    name: "Sarah Johnson",
    bio: "Full Stack Developer & CS Student | Passionate about creating impactful educational platforms",
    profilePic: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
  })

  // Sample user activity data
  const userActivity = [
    { id: 1, title: "DSA Complete Notes", date: "2026-02-07", credits: 25, size: "2.4 MB", icon: "📚" },
    { id: 2, title: "React Hooks Guide", date: "2026-02-05", credits: 15, size: "1.8 MB", icon: "⚛️" },
    { id: 3, title: "System Design Notes", date: "2026-02-03", credits: 35, size: "3.2 MB", icon: "🔧" },
    { id: 4, title: "Algorithms Handbook", date: "2026-01-28", credits: 20, size: "2.1 MB", icon: "📈" },
    { id: 5, title: "Database Theory", date: "2026-01-25", credits: 18, size: "1.9 MB", icon: "🗄️" }
  ]

  const userStats = {
    totalDownloads: 2841,
    creditPoints: 1567,
    totalNotesDownloaded: userActivity.length,
    rank: "#23"
  }

  const tabs = [
    { id: "overview", label: "Overview", icon: User },
    { id: "activity", label: "Activity", icon: Download },
    { id: "credits", label: "Credits", icon: Star },
    { id: "settings", label: "Settings", icon: Settings }
  ]

  const handleSaveProfile = () => {
    setShowEditOverlay(false)
    // Here you would typically save to backend
    console.log("Profile saved:", userData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white overflow-hidden font-sans py-12 relative">
        <StarBackground/>
      {/* EDIT OVERLAY */}
      <AnimatePresence>
        {showEditOverlay && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowEditOverlay(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-slate-900/95 border border-emerald-500/30 rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto backdrop-blur-2xl shadow-2xl shadow-emerald-500/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Edit Profile
                </h2>
                <motion.button
                  onClick={() => setShowEditOverlay(false)}
                  className="p-2 hover:bg-slate-800/50 rounded-xl transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Profile Picture Upload */}
              <div className="space-y-4 mb-8">
                <label className="block text-sm font-medium text-slate-300 mb-2">Profile Picture</label>
                <div className="relative group cursor-pointer">
                  <img
                    src={userData.profilePic}
                    className="w-24 h-24 rounded-2xl object-cover border-4 border-emerald-500/30 shadow-xl mx-auto hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-emerald-500/30 opacity-0 group-hover:opacity-100 rounded-2xl transition-all flex items-center justify-center backdrop-blur-sm">
                    <Camera className="w-6 h-6 text-white drop-shadow-lg" />
                  </div>
                </div>
                <input 
                  type="file" 
                  className="hidden" 
                  id="profilePic" 
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (e) => {
                        setUserData({...userData, profilePic: e.target.result});
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>

              {/* Name & Bio */}
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                  <input
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-500/30 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all backdrop-blur-sm"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
                  <textarea
                    value={userData.bio}
                    onChange={(e) => setUserData({...userData, bio: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-500/30 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none resize-vertical transition-all backdrop-blur-sm"
                    placeholder="Tell us about yourself..."
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-emerald-500/20">
                <motion.button
                  onClick={handleSaveProfile}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </motion.button>
                <motion.button
                  onClick={() => setShowEditOverlay(false)}
                  className="px-6 py-3 bg-slate-800/60 border border-slate-600/50 text-slate-300 hover:bg-slate-700/60 font-medium rounded-xl transition-all flex items-center gap-2"
                  whileHover={{ scale: 1.02 }}
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Overlay Backdrop */}
        {showEditOverlay && (
          <motion.div 
            className="fixed inset-0 bg-emerald-500/5 backdrop-blur-sm z-40"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="relative mx-auto w-32 h-32 mb-8">
            <div className="w-full h-full rounded-3xl bg-gradient-to-br from-emerald-600/30 to-teal-600/30 border-4 border-emerald-500/40 backdrop-blur-xl shadow-2xl shadow-emerald-500/20">
              <img
                src={userData.profilePic}
                alt="Profile"
                className="w-full h-full rounded-3xl object-cover ring-4 ring-emerald-500/20 hover:scale-105 transition-transform duration-500"
              />
            </div>
            <motion.button
              onClick={() => setShowEditOverlay(true)}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="absolute -bottom-3 -right-3 p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 border-2 border-white/20"
            >
              <Edit3 className="w-5 h-5 text-white" />
            </motion.button>
          </div>
          
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 bg-clip-text text-transparent">
              {userData.name}
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              {userData.bio}
            </p>
            <div className="flex items-center justify-center gap-4 text-emerald-400 mb-2">
              <Crown className="w-6 h-6" />
              <span className="text-2xl font-bold">{userStats.rank}</span>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <motion.div className="lg:col-span-3">
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-3 mb-8 bg-slate-800/40 border border-emerald-500/20 rounded-2xl p-4 backdrop-blur-sm">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 group ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30"
                        : "text-slate-400 hover:text-white hover:bg-slate-700/50 border border-emerald-500/20 hover:border-emerald-500/40"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </motion.button>
                )
              })}
            </div>

            {/* Tab Content */}
            <div className="bg-slate-800/50 border border-emerald-500/20 rounded-3xl backdrop-blur-xl p-8 shadow-2xl">
              {activeTab === "overview" && <OverviewTab stats={userStats} />}
              {activeTab === "activity" && <ActivityTab activity={userActivity} stats={userStats} />}
              {activeTab === "credits" && <CreditsTab stats={userStats} />}
              {activeTab === "settings" && <SettingsTab email="sarah.johnson@email.com" />}
            </div>
          </motion.div>

          {/* Sidebar */}
          <Sidebar stats={userStats} />
        </div>
      </div>
    </div>
  )
}

// Activity Tab
const ActivityTab = ({ activity, stats }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent flex items-center gap-3">
        <Download className="w-8 h-8" />
        Recent Activity
      </h2>
      <div className="text-sm text-slate-400 flex items-center gap-2">
        <span>Total Downloads: {stats.totalNotesDownloaded}</span>
        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
      </div>
    </div>

    <div className="space-y-4 max-h-[600px] overflow-y-auto">
      {activity.map((item) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="group bg-gradient-to-r from-slate-800/70 to-slate-900/70 border border-emerald-500/20 rounded-2xl p-6 hover:border-emerald-500/40 hover:bg-slate-800/90 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:-translate-y-1"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/30 transition-all">
                <span className="text-2xl">{item.icon}</span>
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-lg text-white group-hover:text-emerald-400 line-clamp-1 mb-1">
                  {item.title}
                </h4>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>{item.credits} credits</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full">
              {item.size}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
)

// Overview Tab
const OverviewTab = ({ stats }) => (
  <div>
    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent flex items-center gap-3">
      <User className="w-8 h-8" />
      Profile Overview
    </h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div className="text-center p-8 bg-slate-800/40 border border-emerald-500/20 rounded-2xl group hover:border-emerald-500/40 hover:bg-slate-800/60 backdrop-blur-xl transition-all hover:shadow-2xl">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center group-hover:bg-emerald-500/40 shadow-lg transition-all">
          <Download className="w-10 h-10 text-emerald-400" />
        </div>
        <div className="text-3xl font-black text-white mb-2">{stats.totalDownloads.toLocaleString()}</div>
        <div className="text-slate-400 text-sm uppercase tracking-wide">Total Downloads</div>
      </div>
      <div className="text-center p-8 bg-slate-800/40 border border-amber-500/20 rounded-2xl group hover:border-amber-500/40 hover:bg-slate-800/60 backdrop-blur-xl transition-all hover:shadow-2xl">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-yellow-500/20 flex items-center justify-center group-hover:bg-amber-500/40 shadow-lg transition-all">
          <Star className="w-10 h-10 text-amber-400 fill-amber-400" />
        </div>
        <div className="text-3xl font-black text-white mb-2">{stats.creditPoints.toLocaleString()}</div>
        <div className="text-slate-400 text-sm uppercase tracking-wide">Credit Points</div>
      </div>
    </div>
  </div>
)

// Credits Tab
const CreditsTab = ({ stats }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
        <Star className="w-8 h-8 text-white" />
      </div>
      <div>
        <h2 className="text-3xl font-bold text-white">Credit Balance</h2>
        <p className="text-slate-400">Manage your credits for downloading premium notes</p>
      </div>
    </div>
    <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/30 rounded-3xl p-8 backdrop-blur-xl">
      <div className="text-center">
        <div className="text-5xl font-black bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent mb-4">
          {stats.creditPoints.toLocaleString()}
        </div>
        <div className="text-2xl font-bold text-emerald-400 mb-6">Available Credits</div>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20">
            <div className="text-2xl font-bold text-white">{stats.totalDownloads.toLocaleString()}</div>
            <div className="text-slate-400">Total Spent</div>
          </div>
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
            <div className="text-2xl font-bold text-emerald-400">Earn More</div>
            <div className="text-slate-400 text-sm flex items-center gap-2 mt-1">
              Share notes <Star className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

// Settings Tab
const SettingsTab = ({ email = "sarah.johnson@email.com" }) => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-slate-400 to-slate-300 bg-clip-text text-transparent flex items-center gap-3">
      <Settings className="w-8 h-8" />
      Account Settings
    </h2>
    
    {/* Read-only Email */}
    <div className="bg-slate-800/60 border border-slate-500/30 rounded-2xl p-6 backdrop-blur-xl">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-300">
        <Mail className="w-5 h-5" />
        Email (Cannot be changed)
      </h3>
      <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-xl">
        <span className="font-medium text-white">{email}</span>
        <div className="px-3 py-1 bg-slate-600/50 text-slate-400 text-xs rounded-full font-medium">
          Verified ✓
        </div>
      </div>
    </div>

    {/* Other Settings */}
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div className="p-6 bg-slate-800/60 border border-emerald-500/20 rounded-2xl backdrop-blur-xl">
          <h4 className="font-bold text-lg mb-4 text-emerald-400 flex items-center gap-2">
            Download Preferences
          </h4>
          <div className="space-y-3 text-sm">
            <label className="flex items-center gap-3 p-3 hover:bg-slate-700/50 rounded-xl cursor-pointer transition-all">
              <div className="w-5 h-5 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center shadow-sm">
                <div className="w-2 h-2 bg-white rounded-full shadow" />
              </div>
              <span>Auto-save to Downloads folder</span>
            </label>
            <label className="flex items-center gap-3 p-3 hover:bg-slate-700/50 rounded-xl cursor-pointer transition-all">
              <div className="w-5 h-5 rounded-full border-2 border-slate-500 flex items-center justify-center">
                <div className="w-0 h-0" />
              </div>
              <span>Notify on new downloads</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
)

// Sidebar Component
const Sidebar = ({ stats }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.4 }}
    className="space-y-6 lg:sticky lg:top-24 lg:h-fit"
  >
    {/* Credits Balance */}
    <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
          <Star className="w-6 h-6 text-white drop-shadow-lg" />
        </div>
        <div>
          <h3 className="font-bold text-xl text-white">Credits Balance</h3>
          <p className="text-emerald-400 text-sm font-medium">Available for downloads</p>
        </div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-black bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent mb-2 drop-shadow-2xl">
          {stats.creditPoints.toLocaleString()}
        </div>
        <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
          <span>⭐ Earn more by sharing notes</span>
        </div>
      </div>
    </div>

    {/* Quick Stats */}
    <div className="bg-slate-800/60 border border-emerald-500/20 rounded-2xl p-6 backdrop-blur-xl">
      <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-emerald-400">
        <Award className="w-5 h-5" />
        Stats
      </h3>
      <div className="space-y-3">
        <StatItem icon={Download} label="Total Downloads" value={stats.totalDownloads} />
        <StatItem icon={BookOpen} label="Notes Saved" value={47} />
      </div>
    </div>

    {/* Actions */}
    <div className="space-y-3">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 flex items-center justify-center gap-3"
      >
        <Shield className="w-5 h-5" />
        Go Premium
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-slate-800/60 border border-slate-600/50 text-slate-300 hover:bg-slate-700/60 hover:border-slate-500/50 font-medium py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </motion.button>
    </div>
  </motion.div>
)

// Stat Item Component
const StatItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl group hover:bg-slate-600/50 transition-all cursor-pointer hover:shadow-lg">
    <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/40 p-2 shadow-md transition-all">
      <Icon className="w-5 h-5 text-emerald-400 group-hover:text-emerald-300 drop-shadow-sm" />
    </div>
    <div>
      <div className="font-bold text-white text-lg">{value.toLocaleString()}</div>
      <div className="text-xs text-slate-500 uppercase tracking-wide font-medium">{label}</div>
    </div>
  </div>
)

export default ProfileSection
