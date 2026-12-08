import { useState } from 'react';
import { Check, Copy, FileDown, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { email, linkedIn, github, resume } = PROFILE.contact;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="section border-t border-line">
      <div className="container-page">
        <div className="reveal card relative overflow-hidden p-8 sm:p-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <p className="eyebrow">Contact</p>
          <h2 className="section-title max-w-2xl">Let’s talk about automation, tooling or AI in testing.</h2>
          <p className="mt-4 max-w-xl text-text-secondary">
            Happy to talk test automation, tooling or any of my side projects. Email is the fastest way to reach me.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={`mailto:${email}`} className="btn-primary">
              <Mail className="h-4 w-4" /> {email}
            </a>
            <button type="button" onClick={copyEmail} className="btn-ghost" aria-live="polite">
              {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 border-t border-line pt-8 text-sm">
            <a href={linkedIn} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-text-secondary hover:text-accent">
              <LinkedInIcon /> LinkedIn
            </a>
            <a href={github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-text-secondary hover:text-accent">
              <GitHubIcon /> GitHub
            </a>
            <a href={resume} download className="flex items-center gap-2 text-text-secondary hover:text-accent">
              <FileDown className="h-4 w-4" /> Résumé (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
