import React, { useState } from "react";
import { Mail, Phone, Copy, Check, ArrowUpRight, Send } from "lucide-react";
import GitHubIcon from "../ui/GitHubIcon";
import { profileData } from "../../data/profileData";
import SectionIntro from "../ui/SectionIntro";
import Reveal from "../ui/Reveal";

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const [composed, setComposed] = useState(false);

  const copyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCompose = (e) => {
    e.preventDefault();
    const subject = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`;
    const bodyLines = [
      form.message.trim(),
      "",
      `— ${form.name.trim() || "Portfolio Visitor"}`
    ].join("\n");

    const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setComposed(true);
  };

  return (
    <section id="contact" className="bg-[#0D1524] text-[#F8F7F3] py-20 sm:py-28 border-t border-[#F8F7F3]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionIntro
          index="05"
          eyebrow="Contact"
          title="Let’s build something clear and dependable."
          description="Use the direct email, phone, or GitHub details below—or draft a message that opens straight in your email client."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Direct Channels (5 cols) */}
          <Reveal className="lg:col-span-5 space-y-4">
            {/* Email */}
            <div className="p-5 rounded-2xl bg-[#182235] border border-[#F8F7F3]/12 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8791A3] flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#C4E86B]" aria-hidden="true" />
                  Email
                </p>
                <a
                  href={`mailto:${profileData.email}`}
                  className="mt-1 block font-display text-sm sm:text-base font-bold text-[#F8F7F3] hover:text-[#C4E86B] transition-colors truncate"
                >
                  {profileData.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue("email", profileData.email)}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#101827] hover:bg-[#C4E86B] text-[#F8F7F3] hover:text-[#101827] border border-[#F8F7F3]/14 hover:border-[#C4E86B] text-xs font-semibold transition-colors cursor-pointer"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C4E86B]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="p-5 rounded-2xl bg-[#182235] border border-[#F8F7F3]/12 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8791A3] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#C4E86B]" aria-hidden="true" />
                  Phone
                </p>
                <a
                  href={profileData.phoneHref}
                  className="mt-1 block font-display text-sm sm:text-base font-bold text-[#F8F7F3] hover:text-[#C4E86B] transition-colors"
                >
                  {profileData.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue("phone", profileData.phone)}
                aria-label="Copy phone number"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#101827] hover:bg-[#C4E86B] text-[#F8F7F3] hover:text-[#101827] border border-[#F8F7F3]/14 hover:border-[#C4E86B] text-xs font-semibold transition-colors cursor-pointer"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C4E86B]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* GitHub */}
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-[#182235] border border-[#F8F7F3]/12 hover:border-[#C4E86B]/55 text-[#F8F7F3] flex items-center justify-between gap-4 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C4E86B] flex items-center gap-1.5">
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                </p>
                <p className="mt-1 font-display text-sm sm:text-base font-bold truncate">
                  {profileData.githubHandle}
                </p>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#C4E86B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          {/* Working Mailto Message Composer (7 cols) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleCompose}
              className="p-6 sm:p-8 rounded-[1.75rem] bg-[#182235] border border-[#F8F7F3]/12 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#A8B0BE] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#101827] border border-[#F8F7F3]/14 text-sm text-[#F8F7F3] placeholder-[#8791A3] focus:border-[#C4E86B] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#A8B0BE] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Web project or opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-[#101827] border border-[#F8F7F3]/14 text-sm text-[#F8F7F3] placeholder-[#8791A3] focus:border-[#C4E86B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#A8B0BE] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share a quick note about your project, role, or question..."
                  className="w-full px-4 py-3 rounded-xl bg-[#101827] border border-[#F8F7F3]/14 text-sm text-[#F8F7F3] placeholder-[#8791A3] focus:border-[#C4E86B] focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C4E86B] hover:bg-[#B1D952] text-[#101827] text-sm font-bold shadow-[0_14px_32px_-12px_rgba(196,232,107,0.4)] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
                <p className="text-xs text-[#8791A3]">
                  {composed
                    ? "Your email app was triggered. You can also copy the email address directly."
                    : "Opens a pre-filled draft in your default mail client."}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
