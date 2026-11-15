import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/profile';
import { Mail, FileDown, Send, Check, Copy, ArrowUpRight, MessageSquare, Globe } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '../components/SocialIcons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const mailtoUrl = `mailto:${PROFILE_DATA.contact.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.open(mailtoUrl, '_blank');
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                08 --- LET'S CONNECT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              Have an interesting problem to solve?
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            I'm interested in conversations around engineering tools, applied AI, intelligent automation, developer productivity, and challenging software problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Direct Connect Channels */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-base text-[#A0AAA7] leading-relaxed">
              For professional opportunities, engineering collaboration, or a thoughtful technical conversation, feel free to reach out.
            </p>

            {/* Direct Email Display */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono text-accent uppercase tracking-widest font-bold block">
                Direct Email
              </span>

              <div className="flex items-center justify-between gap-3 p-4 bg-[#121619] border border-[#2A3335] rounded-xs">
                <div className="flex items-center gap-3 truncate">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-sm sm:text-base font-mono text-[#F2F4F1] truncate">
                    {PROFILE_DATA.contact.email}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 text-xs font-mono text-[#A0AAA7] hover:text-accent bg-[#1A2024] border border-[#2A3335] rounded-xs transition-colors flex items-center gap-1.5 shrink-0 focus:outline-none focus:ring-1 focus:ring-accent"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Links List */}
            <div className="border-t border-[#2A3335] pt-6 space-y-3">
              <span className="text-[11px] font-mono text-[#727D7B] uppercase tracking-widest block mb-2">
                Profiles & Portfolio
              </span>

              {/* LinkedIn */}
              <a
                href={PROFILE_DATA.contact.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-[#121619] hover:bg-[#1A2024] border border-[#2A3335] hover:border-accent/60 rounded-xs transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm font-bold text-[#F2F4F1] group-hover:text-accent transition-colors font-display">
                      LinkedIn
                    </p>
                    <p className="text-xs font-mono text-[#727D7B]">
                      Professional trajectory & network
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#727D7B] group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* GitHub */}
              {PROFILE_DATA.contact.githubUrl && (
                <a
                  href={PROFILE_DATA.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-[#121619] hover:bg-[#1A2024] border border-[#2A3335] hover:border-accent/60 rounded-xs transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-sm font-bold text-[#F2F4F1] group-hover:text-accent transition-colors font-display">
                        GitHub
                      </p>
                      <p className="text-xs font-mono text-[#727D7B]">
                        Repositories & technical experiments
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#727D7B] group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              )}

              {/* Portfolio Domain */}
              <a
                href={PROFILE_DATA.contact.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-[#121619] hover:bg-[#1A2024] border border-[#2A3335] hover:border-accent/60 rounded-xs transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm font-bold text-[#F2F4F1] group-hover:text-accent transition-colors font-display">
                      Live Portfolio
                    </p>
                    <p className="text-xs font-mono text-[#727D7B]">
                      vemuladheeraj.netlify.app
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#727D7B] group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            {/* Resume CTA Card */}
            <div className="p-6 bg-[#121619] border border-[#2A3335] rounded-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">
                  Official Résumé
                </span>
                <span className="text-[10px] font-mono text-[#727D7B]">PDF FORMAT</span>
              </div>
              <p className="text-xs text-[#A0AAA7] leading-relaxed">
                Download a current copy of my comprehensive professional résumé reflecting official employer roles, architecture deliverables, and verified honors.
              </p>
              <a
                href={PROFILE_DATA.contact.resumeUrl}
                download="Dheeraj_Vemula_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xs border border-[#2A3335] hover:border-accent bg-[#1A2024] text-xs font-mono text-[#F2F4F1] hover:text-accent transition-all duration-200"
              >
                <FileDown className="w-4 h-4 text-accent" />
                <span>DOWNLOAD RÉSUMÉ</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#121619] border border-[#2A3335] rounded-xs p-8 sm:p-10 relative overflow-hidden">
              <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#2A3335]">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-accent" />
                  <span className="text-xs font-mono uppercase tracking-wider text-[#F2F4F1] font-bold">
                    Start a Conversation
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#727D7B]">
                  Direct Dispatch
                </span>
              </div>

              {isSubmitted ? (
                <div className="py-16 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#F2F4F1] font-display">
                    Message Dispatched
                  </h3>
                  <p className="text-sm text-[#A0AAA7] max-w-md mx-auto">
                    Thank you for reaching out. Your default email client was opened with your message context. I look forward to connecting with you.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2 rounded-xs border border-[#2A3335] text-xs font-mono text-accent hover:bg-[#1A2024]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-mono text-[#A0AAA7] uppercase tracking-wider block"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 bg-[#0B0D0F] border border-[#2A3335] rounded-xs text-sm text-[#F2F4F1] placeholder-[#727D7B] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-mono"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-mono text-[#A0AAA7] uppercase tracking-wider block"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. alex@company.com"
                        className="w-full px-4 py-3 bg-[#0B0D0F] border border-[#2A3335] rounded-xs text-sm text-[#F2F4F1] placeholder-[#727D7B] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-subject"
                      className="text-xs font-mono text-[#A0AAA7] uppercase tracking-wider block"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="e.g. Architectural Consultation / Engineering Collaboration"
                      className="w-full px-4 py-3 bg-[#0B0D0F] border border-[#2A3335] rounded-xs text-sm text-[#F2F4F1] placeholder-[#727D7B] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-mono text-[#A0AAA7] uppercase tracking-wider block"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Describe your engineering problem, initiative, or role..."
                      className="w-full px-4 py-3 bg-[#0B0D0F] border border-[#2A3335] rounded-xs text-sm text-[#F2F4F1] placeholder-[#727D7B] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-mono resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 rounded-xs bg-accent hover:bg-accent-hover text-[#17200C] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:shadow-[0_0_16px_rgba(197,244,103,0.35)] flex items-center justify-center gap-2 group"
                    >
                      <span>Start a conversation</span>
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    <p className="text-[11px] font-mono text-[#727D7B]">
                      Direct message to vemula.dheeraj@gmail.com
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
