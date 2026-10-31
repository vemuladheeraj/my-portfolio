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
    <section id="journal" className="py-24 border-t border-border-subtle bg-[#15171C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                // 07 — Technical Journal
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
              Engineering Notes & Syllabi
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md">
            Architectural frameworks, design patterns, and engineering philosophies formatted as in-progress editorial concept notes.
          </p>
        </div>

        {/* Status Notice Banner */}
        <div className="mb-8 p-3.5 bg-[#1C2028] border border-border-subtle rounded-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-text-muted">
            <BookOpen className="w-4 h-4 text-accent" />
            <span>
              <strong className="text-text-primary">Editorial Status:</strong> Entries below are verified draft concept outlines and architecture notes prepared by Dheeraj Vemula.
            </span>
          </div>
          <span className="shrink-0 text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
            Concept Notes
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {topics.map((top) => (
            <button
              key={top}
              onClick={() => setSelectedTopic(top)}
              className={`px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors ${
                selectedTopic === top
                  ? 'bg-accent text-[#17191D] border-accent font-bold'
                  : 'bg-[#1C2028] text-text-secondary border-border-subtle hover:border-text-secondary/50'
              }`}
            >
              {top}
            </button>
          ))}
        </div>

        {/* Articles Editorial Table / Grid */}
        <div className="space-y-4">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="bg-[#1C2027] border border-border-subtle hover:border-accent/40 rounded-sm p-5 sm:p-6 transition-all duration-200 cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-mono font-bold text-accent">
                    IDEA #{article.number}
                  </span>
                  <span className="text-border-strong">•</span>
                  <span className="text-xs font-mono text-text-muted">
                    {article.topic}
                  </span>
                  <span className="text-border-strong">•</span>
                  <StatusBadge label={article.status} variant="subtle" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 max-w-3xl leading-relaxed">
                  {article.abstract}
                </p>
              </div>

              <div className="shrink-0 flex items-center justify-between md:flex-col md:items-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-border-subtle">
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
            <div className="space-y-6">
              {/* Abstract */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent font-bold mb-2">
                  Article Abstract & Core Thesis
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed bg-[#171A21] p-4 rounded-sm border border-border-subtle">
                  {selectedArticle.abstract}
                </p>
              </div>

              {/* Target Audience */}
              <div className="flex items-center gap-2 text-xs font-mono text-text-primary bg-[#1C2028] p-3 rounded-sm border border-border-subtle">
                <UserCheck className="w-4 h-4 text-accent" />
                <span>
                  <strong>Target Audience:</strong> {selectedArticle.targetAudience}
                </span>
              </div>

              {/* Planned Syllabus Outline */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-accent" />
                  <span>Proposed Syllabus & Technical Sections</span>
                </h4>
                <div className="space-y-3">
                  {selectedArticle.outline.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 bg-[#181B22] border border-border-subtle rounded-sm"
                    >
                      <h5 className="text-xs font-bold text-accent font-mono mb-2">
                        {sec.sectionTitle}
                      </h5>
                      <ul className="space-y-1.5 pl-2">
                        {sec.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="text-xs text-text-secondary flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent/70 mt-1.5 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Takeaways */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-3 flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-accent" />
                  <span>Key Architectural Takeaways</span>
                </h4>
                <div className="space-y-2">
                  {selectedArticle.keyTakeaways.map((take, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-3 bg-[#1A1D25] border border-accent/20 rounded-sm text-xs text-text-secondary flex items-start gap-2"
                    >
                      <span className="font-mono text-accent font-bold">✓</span>
                      <span>{take}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editorial disclaimer */}
              <div className="p-3 bg-[#14161B] border border-border-subtle rounded-sm text-[11px] font-mono text-text-muted">
                Note: This is an unreleased draft syllabus. Full technical publication will appear upon final review and peer validation.
              </div>
            </div>
          </Modal>
        )}

      </div>
    </section>
  );
};
