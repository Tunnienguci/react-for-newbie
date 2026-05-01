"use client";

import Link from "next/link";
import { COURSE_DATA } from "@/lib/course-data";
import { motion } from "framer-motion";

export default function Home() {
  const totalLessons = COURSE_DATA.reduce((a, s) => a + s.lessons.length, 0);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans">
      
      {/* Header / Nav */}
      <header className="h-[52px] border-b border-[var(--border)] flex items-center px-6 md:px-12 bg-[rgba(12,14,20,0.92)] backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[var(--accent)] rounded-md flex items-center justify-center text-white font-bold text-[10px]">⚛</div>
          <span className="font-bold tracking-tight uppercase text-sm">FE MasterClass</span>
        </div>
        <nav className="ml-auto flex items-center gap-6">
          <Link href="/learn" className="text-[11px] font-bold uppercase tracking-widest text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
            Bài học
          </Link>
          <Link href="/learn" className="px-5 py-1.5 bg-[var(--accent)] text-white rounded-md text-[11px] font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-lg shadow-indigo-500/10">
            Học ngay
          </Link>
        </nav>
      </header>

      <main className="max-w-[1100px] mx-auto px-6 py-16 md:py-24">
        
        {/* Welcome Hero */}
        <section className="mb-24 text-center md:text-left max-w-[800px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(124,106,247,0.12)] border border-[rgba(124,106,247,0.3)] text-[var(--accent)] text-[11px] font-bold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Bootcamp 2026 Ready
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] mb-8 tracking-tighter">
              Master React 19 cho <span className="text-[var(--accent)]">Angular Devs</span>.
            </h1>
            <p className="text-xl text-[var(--muted-foreground)] leading-relaxed mb-10 max-w-[640px]">
              Hệ thống học tập tối giản, tập trung vào tư duy map concept Angular → React. 
              Không video rườm rà, chỉ có kiến thức cô đọng và thực chiến.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/learn" className="px-10 py-4 bg-[var(--accent)] text-white rounded-lg font-bold uppercase tracking-widest text-center hover:opacity-90 transition-all shadow-xl shadow-indigo-500/20">
                Bắt đầu học ngay
              </Link>
              <div className="px-10 py-4 bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] rounded-lg font-bold uppercase tracking-widest text-center text-xs flex items-center justify-center">
                {totalLessons} bài học chuyên sâu
              </div>
            </div>
          </motion.div>
        </section>

        {/* Course Grid */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Lộ trình học tập</h2>
            <div className="flex-1 h-px bg-[var(--border)]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSE_DATA.map((section, idx) => {
              let icon = "⚡";
              if (section.tag === 'tag-js' || section.id === 'es6') icon = "📘";
              else if (section.tag === 'tag-ts' || section.id === 'typescript') icon = "🔷";
              else if (section.tag === 'tag-react' || section.id === 'react-basic') icon = "⚛️";
              else icon = "🚀";

              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative"
                >
                  <Link href="/learn" className="block h-full">
                    <div className="h-full bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 hover:border-[var(--accent)] hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500">
                      <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all">{icon}</div>
                      <h3 className="font-bold text-xl mb-3 group-hover:text-[var(--accent)] transition-colors tracking-tight">{section.title}</h3>
                      <p className="text-[14px] text-[var(--muted-foreground)] leading-relaxed mb-6 line-clamp-2">
                        Kiến thức chuyên sâu về {section.title.toLowerCase()} dành cho frontend developer.
                      </p>
                      <div className="flex items-center gap-2 mt-auto pt-6 border-t border-[rgba(255,255,255,0.05)] text-[10px] font-bold text-[var(--muted-foreground)] uppercase tracking-[0.15em]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"></span>
                        {section.lessons.length} bài học
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Footer info */}
        <footer className="mt-40 pt-12 border-t border-[var(--border)] text-center text-[var(--muted-foreground)] text-[11px] font-medium uppercase tracking-widest">
          <p>© 2026 FE MasterClass. Thiết kế theo chuẩn Syne & DM Sans.</p>
        </footer>

      </main>

    </div>
  );
}
