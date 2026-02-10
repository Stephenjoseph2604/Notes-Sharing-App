// NotesPage.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Download,
  Star,
  FileText,
  Clock,
  User,
  Filter,
  X,
  ChevronLeft,
} from "lucide-react";
import StarBackground from "./util/StarBackground";
import FloatingSphere from "./util/FloatingSphere";

const NotesPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // Sample notes data in JSON format
  const notesData = [
    {
      id: 1,
      thumbnail:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      title: "Data Structures & Algorithms",
      description:
        "Complete notes covering arrays, linked lists, trees, graphs, sorting, searching, and dynamic programming with 50+ practice problems.",
      fileSize: "2.4 MB",
      format: "PDF",
      downloads: 1247,
      creditPoints: 25,
      uploadedBy: "Prof. Rajesh Kumar",
      uploadDate: "Feb 5, 2026",
      subject: "DSA",
    },
    {
      id: 2,
      thumbnail:
        "https://images.unsplash.com/photo-1524178232363-933d15b35131?w=400&h=300&fit=crop",
      title: "Operating Systems Complete Notes",
      description:
        "Process management, memory management, file systems, deadlock handling, and Linux kernel internals with practical examples.",
      fileSize: "1.8 MB",
      format: "PDF",
      downloads: 892,
      creditPoints: 20,
      uploadedBy: "Dr. Priya Sharma",
      uploadDate: "Feb 3, 2026",
      subject: "OS",
    },
    {
      id: 3,
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      title: "Database Management Systems",
      description:
        "ER diagrams, normalization, SQL queries, transactions, concurrency control, and NoSQL databases with 100+ query examples.",
      fileSize: "3.1 MB",
      format: "PDF",
      downloads: 1563,
      creditPoints: 30,
      uploadedBy: "Prof. Anil Gupta",
      uploadDate: "Jan 28, 2026",
      subject: "DBMS",
    },
    {
      id: 4,
      thumbnail:
        "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400&h=300&fit=crop",
      title: "Computer Networks Revision Notes",
      description:
        "OSI model, TCP/IP, routing algorithms, network security, and wireless networks with protocol diagrams and examples.",
      fileSize: "1.2 MB",
      format: "PDF",
      downloads: 2034,
      creditPoints: 15,
      uploadedBy: "Ms. Neha Singh",
      uploadDate: "Feb 7, 2026",
      subject: "Networking",
    },
    {
      id: 5,
      thumbnail:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
      title: "Software Engineering Principles",
      description:
        "SDLC models, agile methodologies, design patterns, testing strategies, and project management best practices.",
      fileSize: "2.1 MB",
      format: "PDF",
      downloads: 734,
      creditPoints: 22,
      uploadedBy: "Prof. Suresh Reddy",
      uploadDate: "Feb 1, 2026",
      subject: "SE",
    },
    {
      id: 6,
      thumbnail:
        "https://images.unsplash.com/photo-1518777668558-7f8f494b24b4?w=400&h=300&fit=crop",
      title: "Web Technologies Full Notes",
      description:
        "HTML5, CSS3, JavaScript ES6+, React, Node.js, REST APIs, and modern web development practices with projects.",
      fileSize: "2.8 MB",
      format: "PDF",
      downloads: 2891,
      creditPoints: 28,
      uploadedBy: "Dr. Meena Devi",
      uploadDate: "Feb 8, 2026",
      subject: "WebTech",
    },
  ];

  const filters = ["all", "DSA", "OS", "DBMS", "Networking", "SE", "WebTech"];

  const filteredNotes = notesData.filter(
    (note) =>
      (activeFilter === "all" || note.subject === activeFilter) &&
      (searchTerm === "" ||
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.description.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  return (
    <>
      
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white overflow-x-hidden font-sans">
    <StarBackground/>
      {/* Header with Back Button */}
      <div className="border-b border-emerald-500/20 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Notes Library
            </h1>
          </div>
        </div>
      </div>
      <main className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8 py-12">

     
        {/* Search & Filter Bar */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          {/* Fixed Search Bar - Crystal Clear Icon */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none z-10 drop-shadow-md" />
            <input
              type="text"
              placeholder="Search notes by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-12 py-4 bg-slate-800/80 backdrop-blur-none border border-emerald-500/30 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/60 focus:ring-0 focus:ring-emerald-500/20 focus:ring-offset-2 focus:ring-offset-slate-900 shadow-2xl transition-all duration-300 relative z-0"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-700/80 rounded-lg transition-all duration-200 backdrop-blur-none z-10 drop-shadow-md"
              >
                <X className="w-4 h-4 text-slate-400 hover:text-white" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-slate-800/50 border border-emerald-500/20 text-slate-300 hover:border-emerald-500/40 hover:bg-slate-700/50"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter === "all" ? "All Notes" : filter}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Notes Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 text-sm text-slate-400">
          <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-emerald-500/20">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {notesData.length}
              </div>
              <div>Total Notes</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-teal-500/20">
            <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
              <Download className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {notesData.reduce((sum, note) => sum + note.downloads, 0)}
              </div>
              <div>Total Downloads</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-green-500/20">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Star className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {notesData.reduce((sum, note) => sum + note.creditPoints, 0)}
              </div>
              <div>Total Credits</div>
            </div>
          </div>
        </div>

        {/* Notes Grid */}
        <AnimatePresence>
          {filteredNotes.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-32"
            >
              <FileText className="w-24 h-24 text-slate-600 mx-auto mb-8" />
              <h3 className="text-2xl font-bold text-white mb-2">
                No notes found
              </h3>
              <p className="text-slate-400 max-w-md mx-auto">
                Try adjusting your search terms or filters to find relevant
                notes.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
              {filteredNotes.map((note, index) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative bg-slate-800/60 border border-emerald-500/20 rounded-2xl overflow-hidden hover:border-emerald-500/40 hover:bg-slate-800/80 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                >
                  {/* Card Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Thumbnail */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={note.thumbnail}
                      alt={note.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 bg-emerald-500/90 text-white text-xs font-bold rounded-full">
                        {note.format}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-start justify-between">
                      <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-emerald-400 transition-colors pr-8">
                        {note.title}
                      </h3>
                      <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-bold text-amber-400">
                          {note.creditPoints}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
                      {note.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between pt-3 border-t border-emerald-500/20">
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>{note.uploadedBy}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{note.uploadDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-slate-500">{note.fileSize}</span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300"
                        >
                          <Download className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
    </>
  );
};

export default NotesPage;
