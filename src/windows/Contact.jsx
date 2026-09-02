import { WindowControls, Breadcrumbs } from "#components";
import { socials } from "#constants";
import WindowWrapper from "#hoc/windowWrapper";
import { Mail, Copy, Check, Send, MapPin, Sparkles, UserCheck } from "lucide-react";
import React, { useState } from "react";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const emailAddress = "samirrgpv@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <div className="flex flex-col w-full h-full min-w-[360px] min-h-[350px] bg-slate-50 dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden">
      {/* Window Title Header */}
      <div id="window-header" className="flex items-center justify-between px-4 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700/80 shrink-0 select-none">
        <WindowControls target="contact" />
        <div className="flex-1 px-3 overflow-hidden">
          <Breadcrumbs item={{ name: "Contact & Reach Out", kind: "folder" }} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
        {/* Profile Card */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 border border-blue-500/20 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src="/my-images/samir-dp.jpeg"
                alt="Samir Kumar Singh"
                className="size-16 rounded-2xl object-cover ring-2 ring-blue-500/40 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 size-4 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900" title="Available for hire" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Samir Kumar Singh
                <Sparkles size={16} className="text-amber-500" />
              </h3>
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 mt-0.5">
                <MapPin size={13} /> Bhopal, MP, India • AI & Full Stack Engineer
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                <UserCheck size={13} className="text-emerald-500" /> Available for Full-Time Roles & Projects
              </p>
            </div>
          </div>

          {/* Quick Copy Email Pill */}
          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm shrink-0">
            <Mail size={16} className="text-blue-500 shrink-0" />
            <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{emailAddress}</span>
            <button
              onClick={handleCopyEmail}
              className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-300 transition-colors"
              title="Copy Email"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* Social Links Cards */}
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Connect on Social Platforms</h4>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {socials.map(({ id, bg, link, icon, text }) => (
              <li key={id} style={{ backgroundColor: bg }} className="rounded-xl p-3.5 hover:scale-[1.03] transition-transform shadow-md">
                <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    <img src={icon} alt={text} className="size-5 shrink-0 invert" />
                    <span className="font-bold text-sm">{text}</span>
                  </div>
                  <span className="text-xs opacity-75">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Message Form */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Send size={15} className="text-blue-500" /> Send Direct Message
          </h4>

          {formSubmitted ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <Check size={16} /> Thank you! Your message has been submitted successfully.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:border-blue-500"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:border-blue-500"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Write your message or inquiry..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:border-blue-500 resize-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Send size={13} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
