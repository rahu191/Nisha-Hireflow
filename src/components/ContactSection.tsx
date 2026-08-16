import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Mail,
  Linkedin,
  Copy,
  Check,
  ArrowRight,
  Send,
  Sparkles,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy email', err);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Recruitment AI Automation Inquiry from ${name || 'Recruitment Team'}`
    );
    const body = encodeURIComponent(
      `Hi Nisha,\n\nName: ${name}\nEmail: ${email}\n\nWhat I would like to automate:\n${message}\n\nLooking forward to discussing recruitment automation.`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
            <span>// 07. Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white mb-3">
            Let's Talk About Your Recruitment System
          </h2>
          <p className="text-sm text-zinc-400">
            Reach out directly for consultation, workflow audits, or recruitment automation architecture.
          </p>
        </div>

        {/* Split Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Reachout Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-[#151515] border border-zinc-800 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-800 text-[#00f2ff] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-400">
                    Direct Email
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    {PERSONAL_INFO.email}
                  </h4>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#00f2ff] hover:bg-[#00d0dc] text-black transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Mail</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-mono bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors border border-zinc-700 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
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

            {/* LinkedIn Card */}
            <div className="p-6 rounded-2xl bg-[#151515] border border-zinc-800 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-800 text-[#00f2ff] flex items-center justify-center">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-400">
                    Professional Network
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    Nisha Katre on LinkedIn
                  </h4>
                </div>
              </div>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-zinc-800 hover:bg-zinc-700 text-white transition-colors border border-zinc-700"
              >
                <span>View LinkedIn Profile →</span>
              </a>
            </div>

            {/* Consultation Note */}
            <div className="p-5 rounded-2xl bg-black/60 border border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Response Time</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Inquiries are typically reviewed within 24 hours. We begin with a brief workflow audit to identify quick-win automation opportunities.
              </p>
            </div>
          </div>

          {/* Right Column: Mailto-Powered Contact Form */}
          <div className="lg:col-span-7">
            <form
              id="contact-form"
              onSubmit={handleFormSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-[#111] border border-[#222] shadow-2xl space-y-5"
            >
              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-widest mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#00f2ff] focus:ring-1 focus:ring-[#00f2ff] transition-all placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-widest mb-2">
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. sarah@talentagency.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#00f2ff] focus:ring-1 focus:ring-[#00f2ff] transition-all placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-widest mb-2">
                  What would you like to automate? *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your current bottlenecks (e.g. manual resume parsing, WhatsApp candidate follow-ups, ATS integration...)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-sm text-white focus:outline-none focus:border-[#00f2ff] focus:ring-1 focus:ring-[#00f2ff] transition-all placeholder:text-zinc-500 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold bg-[#00f2ff] text-black hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)] cursor-pointer group"
                >
                  <span>Let's Talk</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <p className="text-[11px] font-mono text-center text-zinc-500 pt-1">
                Direct mailto dispatch • No spam or unrequested marketing
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

