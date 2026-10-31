import React, { useState } from 'react';
import { JOURNAL_IDEAS } from '../data/journal';
import type { JournalArticleIdea } from '../data/journal';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { BookOpen, ArrowUpRight, Clock, UserCheck, ListChecks, FileText } from 'lucide-react';

export const Journal: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticleIdea | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>('All');

  const topics = ['All', ...Array.from(new Set(JOURNAL_IDEAS.map((j) => j.topic)))];

  const filteredArticles =
    selectedTopic === 'All'
      ? JOURNAL_IDEAS
      : JOURNAL_IDEAS.filter((j) => j.topic === selectedTopic);

  return (
    <section id="journal" className="py-32 border-t border-border-subtle/80 bg-[#15171C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                // 07 — Technical Journal
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              Engineering Notes & Syllabi
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md leading-relaxed">
            Architectural frameworks, design patterns, and engineering philosophies formatted as in-progress editorial concept notes.
          </p>
        </div>

        {/* Clean Status Notice */}
        <div className="mb-12 pb-4 border-b border-border-subtle/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-text-muted">
          <div className="flex items-center gap-2 text-text-secondary">
            <BookOpen className="w-4 h-4 text-accent" />
            <span>
              <strong className="text-text-primary">Editorial Status:</strong> Verified draft concept outlines and architecture notes authored by Dheeraj Vemula.
            </span>
          </div>
          <span className="text-accent/90">CONCEPT SYLLABI</span>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {topics.map((top) => (
            <button
              key={top}
              onClick={() => setSelectedTopic(top)}
              className={`px-3.5 py-1.5 text-xs font-mono rounded-sm transition-colors ${
                selectedTopic === top
                  ? 'bg-accent text-[#17191D] font-bold shadow-sm'
                  : 'bg-[#1C2028] text-text-secondary hover:text-text-primary hover:bg-[#222731]'
              }`}
            >
              {top}
            </button>
          ))}
        </div>

        {/* Articles Editorial Table (Ruled Lines, Clean Open Spacing) */}
        <div className="border-t border-border-subtle/80 divide-y divide-border-subtle/60">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="py-8 transition-all duration-200 cursor-pointer group flex flex-col md:flex-row md:items-baseline justify-between gap-6 hover:pl-2"
            >
              <div className="space-y-2.5 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-mono font-bold text-accent">
                    IDEA #{article.number}
                  </span>
                  <span className="text-border-strong">•</span>
                  <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                    {article.topic}
                  </span>
                  <span className="text-border-strong">•</span>
                  <StatusBadge label={article.status} variant="subtle" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-text-primary group-hover:text-accent transition-colors tracking-tight">
                  {article.title}
                </h3>

                <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
                  {article.abstract}
                </p>
              </div>

              <div className="shrink-0 flex items-center md:flex-col md:items-end gap-3 pt-2 md:pt-0">
                <div className="flex items-center gap-1.5 text-xs font-mono text-text-muted">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  <span>{article.readTimeEstimate}</span>
                </div>

                <div className="inline-flex items-center gap-1 text-xs font-mono text-accent group-hover:text-accent-hover font-semibold">
                  <span>Read Syllabus</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Article Outline Modal */}
        {selectedArticle && (
          <Modal
            isOpen={!!selectedArticle}
            onClose={() => setSelectedArticle(null)}
            title={selectedArticle.title}
            subtitle={`Topic: ${selectedArticle.topic} · ${selectedArticle.readTimeEstimate}`}
            badge={`DRAFT ARTICLE IDEA #${selectedArticle.number}`}
          >
            <div className="space-y-8">
              {/* Abstract */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-accent font-bold mb-2">
                  Article Abstract & Core Thesis
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed bg-[#171A21] p-5 rounded-sm border border-border-subtle/80">
                  {selectedArticle.abstract}
                </p>
              </div>

              {/* Target Audience */}
              <div className="flex items-center gap-2.5 text-xs font-mono text-text-primary bg-[#1C2028] p-4 rounded-sm border border-border-subtle/80">
                <UserCheck className="w-4 h-4 text-accent" />
                <span>
                  <strong>Target Audience:</strong> {selectedArticle.targetAudience}
                </span>
              </div>

              {/* Planned Syllabus Outline */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold mb-4 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-accent" />
                  <span>Proposed Syllabus & Technical Sections</span>
                </h4>
                <div className="space-y-4">
                  {selectedArticle.outline.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-5 bg-[#181B22] border border-border-subtle/80 rounded-sm"
                    >
                      <h5 className="text-xs font-bold text-accent font-mono mb-2.5">
                        {sec.sectionTitle}
                      </h5>
                      <ul className="space-y-2 pl-2">
                        {sec.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="text-xs text-text-secondary flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent/70 mt-1.5 shrink-0" />
                            <span className="leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Takeaways */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold mb-4 flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-accent" />
                  <span>Key Architectural Takeaways</span>
                </h4>
                <div className="space-y-2.5">
                  {selectedArticle.keyTakeaways.map((take, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-3.5 bg-[#1A1D25] border border-accent/20 rounded-sm text-xs text-text-secondary flex items-start gap-2.5"
                    >
                      <span className="font-mono text-accent font-bold">✓</span>
                      <span>{take}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editorial disclaimer */}
              <div className="p-3.5 bg-[#14161B] border border-border-subtle/80 rounded-sm text-[11px] font-mono text-text-muted">
                Note: This is an unreleased draft syllabus. Full technical publication will appear upon final review and peer validation.
              </div>
            </div>
          </Modal>
        )}

      </div>
    </section>
  );
};
