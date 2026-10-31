import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/profile';
import { Mail, FileDown, Send, Check, Copy, ArrowUpRight, MessageSquare } from 'lucide-react';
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

    // Direct mailto trigger fallback
    const mailtoUrl = `mailto:${PROFILE_DATA.contact.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.open(mailtoUrl, '_blank');
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 border-t border-border-subtle bg-[#17191D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                // 08 — Direct Communication
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
              Let's Build Something Meaningful.
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md">
            Interested in quality engineering, automation architecture, intelligent testing or interesting engineering challenges? I'd be happy to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Connect Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Card */}
            <div className="bg-[#1C2028] border border-border-subtle rounded-sm p-6 space-y-4">
              <span className="text-[11px] font-mono text-accent uppercase font-bold tracking-wider block">
                Direct Inquiries
              </span>

              <div className="flex items-center justify-between gap-3 p-3 bg-[#16181F] border border-border-subtle rounded-sm">
                <div className="flex items-center gap-2.5 truncate">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs sm:text-sm font-mono text-text-primary truncate">
                    {PROFILE_DATA.contact.email}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 text-xs font-mono text-text-secondary hover:text-accent bg-[#20242D] border border-border-subtle rounded-sm transition-colors flex items-center gap-1 shrink-0"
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

              <div className="space-y-3 pt-2">
                {/* LinkedIn */}
                <a
                  href={PROFILE_DATA.contact.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-[#171A21] hover:bg-[#202530] border border-border-subtle hover:border-accent rounded-sm flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="w-4 h-4 text-accent" />
                    <div>
                      <span className="text-xs font-bold text-text-primary block font-mono">
                        LinkedIn Profile
                      </span>
                      <span className="text-[11px] text-text-muted">
                        Connect professionally & view network
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
                </a>

                {/* Resume Download */}
                <a
                  href={PROFILE_DATA.contact.resumeUrl}
                  download="Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf"
                  className="p-3.5 bg-[#171A21] hover:bg-[#202530] border border-border-subtle hover:border-accent rounded-sm flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <FileDown className="w-4 h-4 text-accent" />
                    <div>
                      <span className="text-xs font-bold text-text-primary block font-mono">
                        Download Comprehensive Resume
                      </span>
                      <span className="text-[11px] text-text-muted">
                        Verified 12-Year Quality Engineering History
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
                </a>

                {/* GitHub (Placeholder) */}
                <a
                  href={PROFILE_DATA.contact.githubPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-[#171A21] hover:bg-[#202530] border border-border-subtle hover:border-accent rounded-sm flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="w-4 h-4 text-accent" />
                    <div>
                      <span className="text-xs font-bold text-text-primary block font-mono">
                        GitHub Profile
                      </span>
                      <span className="text-[10px] font-mono text-text-muted">
                        Configurable code repository placeholder
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
                </a>
              </div>
            </div>

            {/* Privacy & Confidentiality Notice */}
            <div className="p-4 bg-[#181B22] border border-border-subtle rounded-sm text-xs font-mono text-text-muted">
              <span className="text-text-primary font-semibold block mb-1">
                Communication Policy:
              </span>
              Direct phone number is withheld from public indexation. Legitimate recruitment, consulting, and engineering dialogue is actively answered via email and LinkedIn.
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#1C2028] border border-border-subtle rounded-sm p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="w-4 h-4 text-accent" />
                <h3 className="text-base font-bold text-text-primary font-mono uppercase tracking-wider">
                  Transmit Engineering Inquiry
                </h3>
              </div>

              {isSubmitted ? (
                <div className="p-8 text-center bg-[#181C23] border border-accent/40 rounded-sm space-y-4 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent flex items-center justify-center mx-auto text-accent">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-text-primary">
                    Inquiry Formulated
                  </h4>
                  <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
                    Your client has triggered an email dispatch to <strong>{PROFILE_DATA.contact.email}</strong>. Thank you for reaching out!
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-4 py-2 bg-[#222731] border border-border-subtle text-xs font-mono text-accent hover:border-accent rounded-sm"
                  >
                    Send Another Transmission
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Jane Doe"
                        className="w-full bg-[#16181F] border border-border-subtle focus:border-accent text-text-primary text-xs sm:text-sm p-3 rounded-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. jane@company.com"
                        className="w-full bg-[#16181F] border border-border-subtle focus:border-accent text-text-primary text-xs sm:text-sm p-3 rounded-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                      Topic / Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Enterprise Automation Architecture Consultation"
                      className="w-full bg-[#16181F] border border-border-subtle focus:border-accent text-text-primary text-xs sm:text-sm p-3 rounded-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                      Engineering Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Detail your engineering requirements, quality challenges, or consultation scope..."
                      className="w-full bg-[#16181F] border border-border-subtle focus:border-accent text-text-primary text-xs sm:text-sm p-3 rounded-sm outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3.5 bg-accent hover:bg-accent-hover text-[#17191D] font-mono text-xs uppercase tracking-wider font-bold rounded-sm transition-all shadow-md hover:shadow-[0_0_15px_rgba(163,230,53,0.3)] flex items-center justify-center gap-2"
                  >
                    <span>TRANSMIT MESSAGE</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
