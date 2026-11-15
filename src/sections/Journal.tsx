import React, { useState } from 'react';
import { JOURNAL_ARTICLES } from '../data/journal';
import type { JournalArticle } from '../data/journal';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { BookOpen, ArrowUpRight, Clock, ListChecks } from 'lucide-react';

export const Journal: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>('All');

  const topics = ['All', ...Array.from(new Set(JOURNAL_ARTICLES.map((j) => j.topic)))];

  const filteredArticles =
    selectedTopic === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((j) => j.topic === selectedTopic);

  return (
    <section id="notes" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative">
      {/* Anchor bridge for backwards compatibility with tests / links */}
      <span id="journal" className="sr-only">Notes</span>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                07 --- THINKING IN PUBLIC
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              Notes from the engineering process.
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            Working notes, technical breakdowns, and lessons from building and evaluating engineering systems.
          </p>
        </div>

        {/* Clean Editorial Notice */}
        <div className="mb-12 p-4 bg-[#121619] border border-[#2A3335] rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#A0AAA7]">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent shrink-0" />
            <span>
              <strong className="text-[#F2F4F1]">Planned Topics:</strong> Planned article outlines and architectural working notes. Outlines can be inspected below.
            </span>
          </div>
          <span className="text-accent shrink-0">TOPIC OUTLINES</span>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {topics.map((top) => (
            <button
              key={top}
              onClick={() => setSelectedTopic(top)}
              className={`px-3 py-1 text-xs font-mono rounded-xs transition-colors focus:outline-none focus:ring-1 focus:ring-accent ${
                selectedTopic === top
                  ? 'bg-accent text-[#17200C] font-bold shadow-sm'
                  : 'bg-[#121619] text-[#A0AAA7] hover:text-[#F2F4F1] hover:bg-[#1A2024] border border-[#2A3335]'
              }`}
            >
              {top}
            </button>
          ))}
        </div>

        {/* Articles List / Table */}
        <div className="border-t border-[#2A3335] divide-y divide-[#2A3335]">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="py-8 transition-all duration-200 cursor-pointer group flex flex-col md:flex-row md:items-baseline justify-between gap-6 hover:pl-2"
            >
              <div className="space-y-2.5 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-mono font-bold text-accent">
                    NOTE #{article.number}
                  </span>
                  <span className="text-[#3D494B]">•</span>
                  <span className="text-xs font-mono text-[#727D7B] uppercase tracking-wider">
                    {article.topic}
                  </span>
                  <span className="text-[#3D494B]">•</span>
                  <StatusBadge label={article.status} variant={article.status === 'Published' ? 'accent' : 'subtle'} />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#F2F4F1] group-hover:text-accent transition-colors tracking-tight font-display">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#A0AAA7] line-clamp-2 leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="shrink-0 flex items-center md:flex-col md:items-end gap-3 pt-2 md:pt-0">
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#727D7B]">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  <span>{article.estimatedReadTime}</span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-mono text-accent group-hover:underline">
                  <span>View outline</span>
                  <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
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
            subtitle={selectedArticle.topic}
            badge={`NOTE #${selectedArticle.number} // STATUS: ${selectedArticle.status.toUpperCase()}`}
          >
            <div className="space-y-8">
              {/* Abstract */}
              <div>
                <h4 className="text-xs font-mono text-accent uppercase tracking-wider font-bold mb-2">
                  Topic Abstract
                </h4>
                <p className="text-sm text-[#A0AAA7] leading-relaxed">
                  {selectedArticle.summary}
                </p>
              </div>

              {/* Detailed Syllabus Outline */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono text-accent uppercase tracking-wider font-bold">
                  Working Outline & Architecture
                </h4>
                <div className="space-y-4">
                  {selectedArticle.outline.map((sec, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#0B0D0F] border border-[#2A3335] rounded-xs space-y-2"
                    >
                      <h5 className="text-xs font-mono text-[#F2F4F1] font-bold">
                        {sec.sectionTitle}
                      </h5>
                      <ul className="space-y-1 text-xs text-[#A0AAA7]">
                        {sec.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="p-4 bg-[#0B0D0F] border border-[#2A3335] rounded-xs space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <ListChecks className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">
                    Key Architectural Takeaways:
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#A0AAA7]">
                  {selectedArticle.keyTakeaways.map((takeaway, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2">
                      <span className="text-accent shrink-0">→</span>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Target Audience & Notice */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#727D7B] pt-4 border-t border-[#2A3335]">
                <span>Target Audience: {selectedArticle.targetAudience}</span>
                <span className="text-accent">Full article coming soon</span>
              </div>
            </div>
          </Modal>
        )}

      </div>
    </section>
  );
};
