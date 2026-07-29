"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Kim",
    role: "CS Graduate Student",
    avatar: "SK",
    avatarColor: "#2563EB",
    rating: 5,
    text: "I uploaded 20 random files and Pathfolio AI organized everything automatically. It even found connections between my Python cert and my ML project that I never thought about.",
  },
  {
    name: "Marcus Patel",
    role: "Software Engineer at Meta",
    avatar: "MP",
    avatarColor: "#7C3AED",
    rating: 5,
    text: "This feels like Google Search for my entire academic life. I searched 'show my distributed systems work' and got exactly the right project reports and certificates instantly.",
  },
  {
    name: "Rohan Li",
    role: "Product Manager",
    avatar: "RL",
    avatarColor: "#14B8A6",
    rating: 5,
    text: "The relationship graph helped me understand how my certifications connect to my projects and internships. During my Google interview, I could articulate my skill journey perfectly.",
  },
  {
    name: "Aisha Johnson",
    role: "Data Scientist",
    avatar: "AJ",
    avatarColor: "#F59E0B",
    rating: 5,
    text: "The AI Career Assistant is insane. I asked 'what are my strongest technical skills' and it analyzed all my documents and gave me a data-driven answer. Game changer.",
  },
  {
    name: "Daniel Torres",
    role: "Full-Stack Developer",
    avatar: "DT",
    avatarColor: "#EF4444",
    rating: 5,
    text: "Finally, a portfolio tool that actually thinks. The timeline view showed my entire 4-year journey from my first Python tutorial to landing a FAANG internship.",
  },
  {
    name: "Emma Chen",
    role: "UX Designer",
    avatar: "EC",
    avatarColor: "#6366F1",
    rating: 5,
    text: "The design is stunning and it works perfectly on mobile. I uploaded my design portfolio and got instant categorization with skill tags. My recruiter was impressed.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-50" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-secondary/30 text-sm text-secondary font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Star size={14} />
            Loved by Students & Professionals
          </motion.div>
          <motion.h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            What people are{" "}
            <span className="gradient-text">saying</span>
          </motion.h2>
          <motion.p
            className="text-muted text-base sm:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Join thousands of students and professionals transforming how they manage their career documents.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="glass rounded-2xl p-6 border border-white/5 card-hover relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Quote Icon */}
              <Quote
                size={40}
                className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity"
                style={{ color: t.avatarColor }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted text-sm leading-relaxed mb-6 relative z-10">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.avatarColor}, ${t.avatarColor}99)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
