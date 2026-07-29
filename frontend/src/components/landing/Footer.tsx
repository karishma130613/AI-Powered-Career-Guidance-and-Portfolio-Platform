"use client";

import Link from "next/link";
import { Brain, Code2, Globe, Share2, Heart } from "lucide-react";

const footerLinks = {
  Product: ["Features", "How It Works", "Pricing", "Changelog"],
  Resources: ["Documentation", "API Reference", "Blog", "Support"],
  Company: ["About", "Careers", "Privacy Policy", "Terms of Service"],
};

const socialLinks = [
  { icon: Code2, href: "https://github.com", label: "GitHub" },
  { icon: Globe, href: "https://twitter.com", label: "Twitter" },
  { icon: Share2, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 sm:gap-10 lg:gap-12 mb-10 sm:mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <Brain size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Pathfolio <span className="gradient-text">AI</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-xs">
              Your documents become your intelligent digital identity. Stop organizing files, start building your story.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-9 h-9 rounded-xl glass border border-border flex items-center justify-center text-muted hover:text-foreground hover:border-primary/50 transition-all duration-200"
                >
                  <link.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-foreground text-sm mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted text-sm hover:text-foreground transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-muted">
          <p>© 2025 Pathfolio AI. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={12} className="text-red-400 fill-red-400" /> for students & professionals
          </p>
        </div>
      </div>
    </footer>
  );
}
