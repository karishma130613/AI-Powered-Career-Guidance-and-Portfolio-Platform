"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, User, Bell, Shield, Palette, Database,
  Save, Trash2, ChevronRight, Moon, Sun, Monitor, Check
} from "lucide-react";
import { DEMO_USER } from "@/lib/utils";
import Button from "@/components/ui/Button";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy & Security", icon: Shield },
  { id: "data", label: "Data & Storage", icon: Database },
];

const themeOptions = [
  { id: "dark", label: "Dark", icon: Moon, desc: "Easy on the eyes" },
  { id: "light", label: "Light", icon: Sun, desc: "Classic look" },
  { id: "system", label: "System", icon: Monitor, desc: "Follow OS setting" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [theme, setTheme] = useState("dark");
  const [saved, setSaved] = useState(false);
  const [notifs, setNotifs] = useState({
    uploads: true,
    insights: true,
    weekly: false,
    security: true,
  });
  const [profile, setProfile] = useState({
    name: DEMO_USER.name,
    email: DEMO_USER.email,
    bio: "AI/ML Engineer · 3 years experience · Google SWE Intern",
    profession: "Software Engineer",
  });

  const handleSave = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings size={22} className="text-primary" />
          Settings
        </h1>
        <p className="text-muted text-sm mt-1">Manage your account and preferences</p>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <motion.div
          className="glass rounded-2xl p-3 border border-white/5 h-fit"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-primary/15 text-primary border border-primary/20"
                    : "text-muted hover:text-foreground hover:bg-surface-2"
                }`}
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
                <ChevronRight size={12} className="ml-auto" />
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Content */}
        <motion.div
          className="md:col-span-3 glass rounded-2xl p-6 border border-white/5 space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          key={activeTab}
        >
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <>
              <h2 className="text-lg font-semibold text-foreground">Profile Settings</h2>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center text-xl font-bold text-white shadow-glow">
                  {DEMO_USER.avatar}
                </div>
                <div>
                  <Button variant="outline" size="sm">Change Photo</Button>
                  <p className="text-xs text-muted mt-1">JPG, PNG. Max 2MB.</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { key: "name", label: "Full Name", placeholder: "Your full name" },
                  { key: "profession", label: "Profession", placeholder: "e.g. Software Engineer" },
                  { key: "email", label: "Email Address", placeholder: "you@example.com" },
                  { key: "bio", label: "Bio", placeholder: "Tell us about yourself" },
                ].map((field) => (
                  <div key={field.key} className={field.key === "bio" ? "sm:col-span-2" : ""}>
                    <label className="block text-xs font-medium text-muted uppercase tracking-wider mb-2">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={profile[field.key as keyof typeof profile]}
                      onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-2.5 bg-surface-2 border border-border rounded-xl text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Appearance Tab */}
          {activeTab === "appearance" && (
            <>
              <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
              <div>
                <p className="text-sm text-muted mb-4">Choose your preferred theme</p>
                <div className="grid grid-cols-3 gap-3">
                  {themeOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setTheme(opt.id)}
                      className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        theme === opt.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-border-light bg-surface-2"
                      }`}
                    >
                      {theme === opt.id && (
                        <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                          <Check size={10} className="text-white" />
                        </div>
                      )}
                      <opt.icon size={20} className={`mb-2 ${theme === opt.id ? "text-primary" : "text-muted"}`} />
                      <p className="text-sm font-medium text-foreground">{opt.label}</p>
                      <p className="text-xs text-muted">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-foreground mb-3">Color Accent</p>
                <div className="flex gap-3">
                  {["#2563EB", "#7C3AED", "#14B8A6", "#F59E0B", "#EF4444"].map((c) => (
                    <button
                      key={c}
                      className="w-8 h-8 rounded-full border-2 border-transparent hover:border-white/50 transition-all"
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <>
              <h2 className="text-lg font-semibold text-foreground">Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { key: "uploads", label: "Upload Complete", desc: "Get notified when document processing finishes" },
                  { key: "insights", label: "New AI Insights", desc: "When AI discovers new connections in your portfolio" },
                  { key: "weekly", label: "Weekly Summary", desc: "Weekly digest of your portfolio growth" },
                  { key: "security", label: "Security Alerts", desc: "Important account and security notifications" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-surface-2 border border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifs({ ...notifs, [item.key]: !notifs[item.key as keyof typeof notifs] })}
                      className={`w-11 h-6 rounded-full transition-all duration-300 relative ${
                        notifs[item.key as keyof typeof notifs] ? "bg-primary" : "bg-surface-3"
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${
                          notifs[item.key as keyof typeof notifs] ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Privacy Tab */}
          {activeTab === "privacy" && (
            <>
              <h2 className="text-lg font-semibold text-foreground">Privacy & Security</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
                  <p className="text-sm font-medium text-accent mb-1">🔒 Your data is stored locally</p>
                  <p className="text-xs text-muted">Documents are stored on your device. No data is sent to external servers without your consent.</p>
                </div>
                <button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-2 border border-border text-sm hover:border-border-light transition-colors">
                  <span className="text-foreground">Change Password</span>
                  <ChevronRight size={14} className="text-muted" />
                </button>
                <button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-2 border border-border text-sm hover:border-border-light transition-colors">
                  <span className="text-foreground">Two-Factor Authentication</span>
                  <span className="text-xs text-accent border border-accent/30 px-2 py-0.5 rounded">Soon</span>
                </button>
                <button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-2 border border-border text-sm hover:border-border-light transition-colors">
                  <span className="text-foreground">Export All Data</span>
                  <ChevronRight size={14} className="text-muted" />
                </button>
              </div>
            </>
          )}

          {/* Data Tab */}
          {activeTab === "data" && (
            <>
              <h2 className="text-lg font-semibold text-foreground">Data & Storage</h2>
              <div className="space-y-4">
                {[
                  { label: "Total Documents", value: "42 files", sub: "~148 MB used" },
                  { label: "Vector Embeddings", value: "ChromaDB", sub: "42 vectors indexed" },
                  { label: "Metadata Database", value: "SQLite", sub: "Local storage" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-surface-2 border border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted">{item.sub}</p>
                    </div>
                    <span className="text-sm font-semibold text-primary">{item.value}</span>
                  </div>
                ))}

                <div className="pt-2 border-t border-border">
                  <button className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors">
                    <Trash2 size={14} />
                    Delete all documents and data
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Save Button */}
          <div className="pt-4 border-t border-border flex items-center justify-between">
            <p className="text-xs text-muted">Changes are saved to your local profile</p>
            <Button
              variant={saved ? "secondary" : "gradient"}
              size="md"
              onClick={handleSave}
            >
              {saved ? (
                <><Check size={14} /> Saved!</>
              ) : (
                <><Save size={14} /> Save Changes</>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
