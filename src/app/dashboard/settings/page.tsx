"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  User, Bell, Shield, Globe, Palette, Zap, ChevronRight,
  Sun, Moon, Eye, EyeOff, Mail, Phone,
  Lock, Trash2, Download, LogOut, Check, Camera, Edit3,
  MessageSquare, Users, BookOpen, Award, CreditCard
} from "lucide-react";

type ToggleProps = {
  checked: boolean;
  onChange: (v: boolean) => void;
  color?: string;
};

function Toggle({ checked, onChange, color = "#4f8ef7" }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0`}
      style={{ background: checked ? color : "rgba(255,255,255,0.1)" }}
    >
      <motion.div
        layout
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm"
        animate={{ left: checked ? "calc(100% - 22px)" : "2px" }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

type SettingRowProps = {
  label: string;
  description?: string;
  children: React.ReactNode;
  last?: boolean;
};

function SettingRow({ label, description, children, last }: SettingRowProps) {
  return (
    <div className={`flex items-center justify-between py-4 ${!last ? "border-b border-white/8" : ""}`}>
      <div className="flex-1 min-w-0 pr-4">
        <div className="text-sm font-medium text-white">{label}</div>
        {description && <div className="text-xs text-white/50 mt-0.5">{description}</div>}
      </div>
      {children}
    </div>
  );
}

const sections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "account", label: "Account & Security", icon: Lock },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [notifications, setNotifications] = useState({
    connections: true,
    messages: true,
    projects: true,
    clubs: false,
    achievements: true,
    opportunities: true,
    email: true,
    push: false,
    weekly: true,
  });
  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showSchool: true,
    showAge: false,
    showConnections: true,
    showProjects: true,
    showSkills: true,
    allowMessages: true,
    indexProfile: true,
  });
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [accentColor, setAccentColor] = useState("#4f8ef7");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const accentColors = ["#4f8ef7", "#8b5cf6", "#06b6d4", "#f97316", "#10b981", "#ec4899"];

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-space font-bold text-2xl md:text-3xl text-white mb-1">Settings</h1>
        <p className="text-white/50 text-sm">Manage your account preferences and privacy</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar nav */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-56 flex-shrink-0"
        >
          <div className="glass-card p-2 space-y-0.5 sticky top-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeSection === section.id
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                <section.icon className="w-4 h-4 flex-shrink-0" />
                {section.label}
                {activeSection === section.id && <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-60" />}
              </button>
            ))}

            <div className="pt-2 mt-2 border-t border-white/10">
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-all">
                <LogOut className="w-4 h-4 flex-shrink-0" />
                Sign Out
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {/* Profile Section */}
            {activeSection === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="space-y-5"
              >
                {/* Avatar */}
                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Profile Photo</h2>
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-orbitron font-bold text-2xl text-white">
                        AR
                      </div>
                      <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-xl bg-primary flex items-center justify-center text-white border-2 border-[#060612]">
                        <Camera className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div>
                      <p className="text-sm text-white mb-2">Upload a new profile photo</p>
                      <p className="text-xs text-white/40 mb-3">JPG, PNG or GIF. Max 5MB.</p>
                      <button className="px-4 py-2 glass border border-white/10 rounded-xl text-xs font-semibold text-white/70 hover:text-white transition-all">
                        Choose Photo
                      </button>
                    </div>
                  </div>
                </div>

                {/* Profile Info */}
                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Profile Info</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "First Name", value: "Aria", placeholder: "Your first name" },
                      { label: "Last Name", value: "Rivera", placeholder: "Your last name" },
                      { label: "Username", value: "aria.builds", placeholder: "@username" },
                      { label: "School / University", value: "MIT Lab High School", placeholder: "Your institution" },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="text-xs text-white/50 font-medium mb-1.5 block">{field.label}</label>
                        <input
                          defaultValue={field.value}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all"
                        />
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="text-xs text-white/50 font-medium mb-1.5 block">Bio</label>
                      <textarea
                        defaultValue="AI/ML Developer & Researcher · Building the future with code and data science 🚀"
                        rows={3}
                        className="w-full px-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all resize-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 font-medium mb-1.5 block">Location</label>
                      <input
                        defaultValue="Boston, MA"
                        className="w-full px-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 font-medium mb-1.5 block">Website</label>
                      <input
                        defaultValue="https://aria.builds"
                        className="w-full px-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 transition-all"
                      />
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-5 flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-sm font-semibold text-white shadow-glow"
                  >
                    <Check className="w-4 h-4" /> Save Changes
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Notifications Section */}
            {activeSection === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="space-y-5"
              >
                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Activity Notifications</h2>
                  <div className="space-y-0">
                    {[
                      { key: "connections" as const, label: "Connection Requests", desc: "When someone sends you a connection request", icon: Users, color: "#4f8ef7" },
                      { key: "messages" as const, label: "New Messages", desc: "When you receive a direct message", icon: MessageSquare, color: "#8b5cf6" },
                      { key: "projects" as const, label: "Project Activity", desc: "Likes, comments, and stars on your projects", icon: Zap, color: "#06b6d4" },
                      { key: "clubs" as const, label: "Club Updates", desc: "New posts and events from your clubs", icon: BookOpen, color: "#f97316" },
                      { key: "achievements" as const, label: "Achievements Unlocked", desc: "When you earn a new badge or achievement", icon: Award, color: "#10b981" },
                      { key: "opportunities" as const, label: "New Opportunities", desc: "Relevant internships, grants, and fellowships", icon: CreditCard, color: "#ec4899" },
                    ].map((item, i) => (
                      <SettingRow key={item.key} label={item.label} description={item.desc} last={i === 5}>
                        <Toggle
                          checked={notifications[item.key]}
                          onChange={(v) => setNotifications(prev => ({ ...prev, [item.key]: v }))}
                          color={item.color}
                        />
                      </SettingRow>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Delivery Preferences</h2>
                  <SettingRow label="Email Notifications" description="Receive notifications via email">
                    <Toggle checked={notifications.email} onChange={(v) => setNotifications(prev => ({ ...prev, email: v }))} />
                  </SettingRow>
                  <SettingRow label="Push Notifications" description="Browser push notifications">
                    <Toggle checked={notifications.push} onChange={(v) => setNotifications(prev => ({ ...prev, push: v }))} />
                  </SettingRow>
                  <SettingRow label="Weekly Digest" description="A weekly summary of your activity" last>
                    <Toggle checked={notifications.weekly} onChange={(v) => setNotifications(prev => ({ ...prev, weekly: v }))} />
                  </SettingRow>
                </div>
              </motion.div>
            )}

            {/* Privacy Section */}
            {activeSection === "privacy" && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="space-y-5"
              >
                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Profile Visibility</h2>
                  {[
                    { key: "profilePublic" as const, label: "Public Profile", desc: "Allow anyone to view your profile" },
                    { key: "showSchool" as const, label: "Show School", desc: "Display your school/university on profile" },
                    { key: "showAge" as const, label: "Show Age", desc: "Show your age on your profile" },
                    { key: "showConnections" as const, label: "Show Connection Count", desc: "Display number of connections" },
                    { key: "showProjects" as const, label: "Show Projects Publicly", desc: "Projects visible to non-connections" },
                    { key: "showSkills" as const, label: "Show Skill Tree", desc: "Allow others to see your skill progress" },
                    { key: "allowMessages" as const, label: "Allow Messages", desc: "Non-connections can send you messages" },
                    { key: "indexProfile" as const, label: "Search Engine Indexing", desc: "Allow search engines to index your profile" },
                  ].map((item, i, arr) => (
                    <SettingRow key={item.key} label={item.label} description={item.desc} last={i === arr.length - 1}>
                      <Toggle
                        checked={privacy[item.key]}
                        onChange={(v) => setPrivacy(prev => ({ ...prev, [item.key]: v }))}
                      />
                    </SettingRow>
                  ))}
                </div>

                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-3">Data & Privacy</h2>
                  <p className="text-sm text-white/60 mb-5">Manage your personal data stored on ScholarNet.</p>
                  <div className="flex flex-wrap gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-2 px-4 py-2.5 glass border border-white/10 rounded-xl text-xs font-semibold text-white/70 hover:text-white"
                    >
                      <Download className="w-4 h-4" /> Download My Data
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-2 px-4 py-2.5 glass border border-red-500/20 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" /> Delete Account
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Appearance Section */}
            {activeSection === "appearance" && (
              <motion.div
                key="appearance"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="space-y-5"
              >
                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Theme</h2>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { id: "dark", label: "Dark", icon: Moon },
                      { id: "light", label: "Light", icon: Sun },
                      { id: "system", label: "System", icon: Globe },
                    ].map((t) => (
                      <motion.button
                        key={t.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setTheme(t.id as typeof theme)}
                        className={`flex flex-col items-center gap-2 py-4 rounded-xl border transition-all ${
                          theme === t.id
                            ? "bg-primary/20 border-primary/40 text-primary"
                            : "glass border-white/10 text-white/60 hover:text-white"
                        }`}
                      >
                        <t.icon className="w-5 h-5" />
                        <span className="text-xs font-semibold">{t.label}</span>
                        {theme === t.id && (
                          <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>

                  <h3 className="font-space font-semibold text-sm text-white mb-3">Accent Color</h3>
                  <div className="flex items-center gap-3 flex-wrap">
                    {accentColors.map((color) => (
                      <motion.button
                        key={color}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setAccentColor(color)}
                        className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                        style={{
                          background: color,
                          boxShadow: accentColor === color ? `0 0 16px ${color}80` : undefined,
                          outline: accentColor === color ? `3px solid ${color}50` : "none",
                          outlineOffset: "2px",
                        }}
                      >
                        {accentColor === color && <Check className="w-4 h-4 text-white" />}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Display Preferences</h2>
                  <SettingRow label="Compact Mode" description="Show more content with less spacing">
                    <Toggle checked={false} onChange={() => {}} />
                  </SettingRow>
                  <SettingRow label="Reduce Animations" description="Minimize motion for accessibility">
                    <Toggle checked={false} onChange={() => {}} />
                  </SettingRow>
                  <SettingRow label="Show Online Status" description="Let others see when you're active" last>
                    <Toggle checked={true} onChange={() => {}} />
                  </SettingRow>
                </div>
              </motion.div>
            )}

            {/* Account & Security Section */}
            {activeSection === "account" && (
              <motion.div
                key="account"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="space-y-5"
              >
                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Contact Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-white/50 font-medium mb-1.5 flex items-center gap-2 block">
                        <Mail className="w-3.5 h-3.5" /> Email Address
                      </label>
                      <input
                        defaultValue="aria@scholarnet.io"
                        className="w-full px-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 font-medium mb-1.5 flex items-center gap-2 block">
                        <Phone className="w-3.5 h-3.5" /> Phone Number
                      </label>
                      <input
                        defaultValue="+1 (617) 555-0198"
                        className="w-full px-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h2 className="font-space font-bold text-base text-white mb-5">Change Password</h2>
                  <div className="space-y-4">
                    {[
                      { label: "Current Password", show: showCurrentPassword, setShow: setShowCurrentPassword },
                      { label: "New Password", show: showNewPassword, setShow: setShowNewPassword },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="text-xs text-white/50 font-medium mb-1.5 block">{field.label}</label>
                        <div className="relative">
                          <input
                            type={field.show ? "text" : "password"}
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 pr-10 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all"
                          />
                          <button
                            onClick={() => field.setShow(!field.show)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                          >
                            {field.show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-4 flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-sm font-semibold text-white shadow-glow"
                  >
                    <Lock className="w-4 h-4" /> Update Password
                  </motion.button>
                </div>

                <div className="glass-card p-6 border border-red-500/10">
                  <h2 className="font-space font-bold text-base text-red-400 mb-2">Danger Zone</h2>
                  <p className="text-sm text-white/50 mb-5">These actions are permanent and cannot be undone.</p>
                  <div className="flex flex-wrap gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-2 px-4 py-2.5 glass border border-white/10 rounded-xl text-xs font-semibold text-white/60 hover:text-white"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out of All Devices
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 border border-red-500/20 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" /> Permanently Delete Account
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
