"use client"

import { useState, useRef, useEffect } from "react"
import { User, History, LogOut, X } from "lucide-react"
import { InteractiveHoverButton } from "@/registry/magicui/interactive-hover-button"

// Mock search history data
const mockSearchHistory = [
  { query: "machine learning algorithms", time: "2 min ago" },
  { query: "neural network architecture", time: "15 min ago" },
  { query: "transformer models explained", time: "1 hour ago" },
  { query: "deep learning fundamentals", time: "3 hours ago" },
  { query: "natural language processing", time: "Yesterday" },
  { query: "computer vision techniques", time: "Yesterday" },
  { query: "reinforcement learning basics", time: "2 days ago" },
]

export function TopBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [username, setUsername] = useState("Aarush")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [tempUsername, setTempUsername] = useState("")
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // ESC key to close history modal
  useEffect(() => {
    function handleEscKey(event: KeyboardEvent) {
      if (event.key === "Escape" && showHistory) {
        setShowHistory(false)
      }
    }

    document.addEventListener("keydown", handleEscKey)
    return () => document.removeEventListener("keydown", handleEscKey)
  }, [showHistory])

  const openModal = () => {
    setTempUsername(username)
    setIsModalOpen(true)
    setIsOpen(false)
  }

  const openHistory = () => {
    setShowHistory(true)
    setIsOpen(false)
  }

  const handleSave = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername.trim())
    }
    setIsModalOpen(false)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <header className="relative z-10 flex items-center justify-between px-6 py-4">
        {/* Left: Profile with Dropdown */}
        <div className="relative" ref={dropdownRef}>
          {/* Profile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors"
          >
            <svg
              className="w-5 h-5 text-white/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </button>

          {/* Dropdown Menu */}
          <div
            className={`absolute top-full left-0 mt-2 w-56 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl shadow-xl overflow-hidden transition-all duration-200 origin-top-left ${
              isOpen 
                ? "opacity-100 scale-100 pointer-events-auto" 
                : "opacity-0 scale-95 pointer-events-none"
            }`}
          >
            {/* User Info Section */}
            <div className="flex flex-col items-center py-5 px-4">
              <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-3">
                <svg
                  className="w-8 h-8 text-white/60"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <span className="text-white font-semibold">{username}</span>
              <span className="text-white/50 text-sm">Signed in</span>
            </div>

            {/* Separator */}
            <div className="border-t border-white/10" />

            {/* Action Items */}
            <div className="py-2 px-2">
              <button 
                onClick={openModal}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-white/80 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <User size={16} />
                <span>Change Username</span>
              </button>
              <button 
                onClick={openHistory}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-white/80 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <History size={16} />
                <span>Search History</span>
              </button>

              {/* Separator */}
              <div className="border-t border-white/10 my-2" />

              <button className="w-full flex items-center gap-2 px-3 py-2.5 text-white/80 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center: Home */}
        <nav className="absolute left-1/2 -translate-x-1/2">
          <span className="text-white font-medium">Home</span>
        </nav>

        {/* Right: Upload Button */}
        <div>
          <InteractiveHoverButton>Upload Docs</InteractiveHoverButton>
        </div>
      </header>

      {/* Change Username Modal */}
      {isModalOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={handleCancel}
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div 
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg p-6 w-full max-w-sm pointer-events-auto animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white text-lg font-semibold">Change Username</h2>
                <button 
                  onClick={handleCancel}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Input */}
              <input
                type="text"
                value={tempUsername}
                onChange={(e) => setTempUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-colors"
                placeholder="Enter username"
                autoFocus
              />

              {/* Buttons */}
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-lg text-white/80 hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Search History Modal */}
      {showHistory && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Background Overlay */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowHistory(false)}
          />

          {/* Main Modal Container */}
          <div 
            className={`relative w-[75vw] h-[75vh] bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 flex flex-col animate-in fade-in zoom-in-95 duration-200`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-white text-xl font-semibold">Search History</h2>
              <button 
                onClick={() => setShowHistory(false)}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            {/* Gradient Border Line */}
            <div className="h-[2px] w-full mt-2 mb-4 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 opacity-70" />

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {mockSearchHistory.length > 0 ? (
                mockSearchHistory.map((item, index) => (
                  <div 
                    key={index}
                    className="flex justify-between items-center bg-white/5 border border-white/10 rounded-lg px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <span className="text-white">{item.query}</span>
                    <span className="text-white/50 text-sm">{item.time}</span>
                  </div>
                ))
              ) : (
                <div className="text-center text-white/50 mt-10">
                  No search history yet
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
