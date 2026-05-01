"use client";

import { useState } from 'react';
import { COURSE_DATA } from '@/lib/course-data';
import ContentRenderer from './ContentRenderer';
import { motion, AnimatePresence } from 'framer-motion';

export default function CourseViewer() {
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedSectionIdx, setExpandedSectionIdx] = useState<number | null>(0);

  const section = COURSE_DATA[activeSectionIdx];
  const lesson = section.lessons[activeLessonIdx];

  const handleSelect = (sIdx: number, lIdx: number) => {
    setActiveSectionIdx(sIdx);
    setActiveLessonIdx(lIdx);
    setSidebarOpen(false);
  };

  const toggleAccordion = (sIdx: number) => {
    setExpandedSectionIdx(expandedSectionIdx === sIdx ? null : sIdx);
  };

  const goNext = () => {
    if (activeLessonIdx < section.lessons.length - 1) {
      handleSelect(activeSectionIdx, activeLessonIdx + 1);
      setExpandedSectionIdx(activeSectionIdx);
    } else if (activeSectionIdx < COURSE_DATA.length - 1) {
      handleSelect(activeSectionIdx + 1, 0);
      setExpandedSectionIdx(activeSectionIdx + 1);
    }
  };

  const goPrev = () => {
    if (activeLessonIdx > 0) {
      handleSelect(activeSectionIdx, activeLessonIdx - 1);
      setExpandedSectionIdx(activeSectionIdx);
    } else if (activeSectionIdx > 0) {
      const prevSection = COURSE_DATA[activeSectionIdx - 1];
      handleSelect(activeSectionIdx - 1, prevSection.lessons.length - 1);
      setExpandedSectionIdx(activeSectionIdx - 1);
    }
  };

  const isFirst = activeSectionIdx === 0 && activeLessonIdx === 0;
  const isLast = activeSectionIdx === COURSE_DATA.length - 1 && activeLessonIdx === section.lessons.length - 1;

  // Calculate overall progress
  const totalLessons = COURSE_DATA.reduce((acc, curr) => acc + curr.lessons.length, 0);
  let completedLessons = 0;
  for (let i = 0; i < activeSectionIdx; i++) {
    completedLessons += COURSE_DATA[i].lessons.length;
  }
  completedLessons += activeLessonIdx + 1;
  const progressPct = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)] font-sans">
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm" 
            onClick={() => setSidebarOpen(false)} 
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed lg:static top-0 left-0 h-full w-[280px] bg-[var(--background)] border-r border-[var(--border)] flex flex-col z-50 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-[52px] px-6 border-b border-[var(--border)] flex items-center gap-3 flex-shrink-0">
          <div className="w-6 h-6 bg-[var(--accent)] rounded-md flex items-center justify-center text-white font-bold text-[10px]">⚛</div>
          <div className="font-bold text-[13px] tracking-tight uppercase">FE MasterClass</div>
        </div>

        <div className="p-5 border-b border-[var(--border)] flex-shrink-0">
          <div className="flex justify-between text-[10px] font-bold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">
            <span>Tiến độ học tập</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-1 bg-[var(--border)] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[var(--accent)] rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(124,106,247,0.4)]" 
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1 pt-6">
          {COURSE_DATA.map((sec, sIdx) => {
            const isSectionActive = activeSectionIdx === sIdx;
            const isExpanded = expandedSectionIdx === sIdx;
            
            return (
              <div key={sec.id} className="border-b border-[rgba(255,255,255,0.03)] last:border-0 pb-1 mb-1">
                <button 
                  onClick={() => toggleAccordion(sIdx)}
                  className="w-full px-3 py-2 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className={`text-[9px] font-bold rounded px-1.5 py-0.5 uppercase tracking-tighter transition-colors ${isSectionActive ? 'bg-[var(--accent)] text-white' : 'bg-[rgba(124,106,247,0.1)] text-[var(--accent)] border border-[rgba(124,106,247,0.2)]'}`}>
                      {sIdx + 1}
                    </span>
                    <span className={`text-[11px] font-bold uppercase tracking-widest truncate transition-colors ${isSectionActive || isExpanded ? 'text-[var(--foreground)]' : 'text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]'}`}>
                      {sec.title}
                    </span>
                  </div>
                  <svg 
                    className={`shrink-0 text-[var(--muted-foreground)] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                    width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
                  >
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-0.5 py-1">
                        {sec.lessons.map((les, lIdx) => {
                          const isActive = isSectionActive && activeLessonIdx === lIdx;
                          return (
                            <button
                              key={les.id}
                              onClick={() => handleSelect(sIdx, lIdx)}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-all text-left ${
                                isActive 
                                  ? 'bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] shadow-sm' 
                                  : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[rgba(255,255,255,0.02)]'
                              }`}
                            >
                              {isActive ? (
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_6px_var(--accent)] shrink-0" />
                              ) : (
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--border)] shrink-0" />
                              )}
                              <span className="truncate">{les.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <div className="h-[52px] border-b border-[var(--border)] flex items-center px-4 md:px-8 gap-4 flex-shrink-0 bg-[rgba(12,14,20,0.92)] backdrop-blur-md sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-md hover:bg-[var(--card)] text-[var(--foreground)]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          </button>

          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase">
            <span className="text-[var(--muted-foreground)] hidden sm:inline">Frontend Bootcamp</span>
            <span className="text-[var(--border)] hidden sm:inline">/</span>
            <span className="text-[var(--accent)]">{section.title}</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button 
              onClick={goPrev}
              disabled={isFirst}
              className="p-1.5 rounded-md border border-[var(--border)] hover:bg-[var(--card)] disabled:opacity-30 transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button 
              onClick={goNext}
              disabled={isLast}
              className="flex items-center gap-2 px-4 py-1.5 bg-[var(--accent)] text-white rounded-md text-[12px] font-bold uppercase tracking-wider hover:opacity-90 disabled:opacity-30 transition-all shadow-lg shadow-indigo-500/10"
            >
              Tiếp theo
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div id="content-area" className="flex-1 overflow-y-auto">
          <div className="max-w-[860px] mx-auto w-full px-6 py-10 md:px-10 md:py-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {/* Hero Section */}
                <div className="mb-12 pb-10 border-b border-[var(--border)]">
                  <div className="inline-flex items-center gap-2 bg-[rgba(124,106,247,0.12)] border border-[rgba(124,106,247,0.3)] rounded-full px-4 py-1.5 text-[11px] font-bold text-[var(--accent)] uppercase tracking-widest mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                    Lesson Concept
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 tracking-tight text-[var(--foreground)]">
                    {lesson.title}
                  </h1>
                  <p className="text-[17px] text-[var(--muted-foreground)] max-w-[600px] font-medium leading-relaxed">
                    Học cách chuyển đổi tư duy từ Angular sang React 19 một cách trực quan và thực chiến nhất.
                  </p>
                </div>

                {/* Main Content Render */}
                <div className="prose-content">
                  <ContentRenderer blocks={lesson.content} />
                </div>

                {/* Footer Navigation */}
                <div className="mt-20 pt-10 border-t border-[var(--border)] flex items-center justify-between">
                  {!isFirst ? (
                    <button
                      onClick={goPrev}
                      className="flex flex-col gap-1 text-left group hover:opacity-80 transition-opacity"
                    >
                      <span className="text-[10px] font-bold text-[var(--muted-foreground)] uppercase tracking-widest">Quay lại</span>
                      <span className="text-[14px] font-bold text-[var(--accent)] flex items-center gap-1.5">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
                        Bài học trước
                      </span>
                    </button>
                  ) : <div />}

                  {!isLast && (
                    <button
                      onClick={goNext}
                      className="flex flex-col gap-1 text-right group hover:opacity-80 transition-opacity"
                    >
                      <span className="text-[10px] font-bold text-[var(--muted-foreground)] uppercase tracking-widest">Tiếp theo</span>
                      <span className="text-[14px] font-bold text-[var(--accent)] flex items-center gap-1.5">
                        Chuyển bài mới
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
                      </span>
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

