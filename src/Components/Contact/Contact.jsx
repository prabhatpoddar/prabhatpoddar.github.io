import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
} from "lucide-react";

const ADDRESS_URL =
  "https://www.google.com/maps/place/Ganganagar,+Doharia+Shailesh+Nagar,+Chandigarh,+Madhyamgram,+Kolkata,+West+Bengal+700132/@22.6777221,88.4535752,15.44z/data=!4m5!3m4!1s0x39f89f131ef801dd:0xb888c99cae24e8b9!8m2!3d22.6754637!4d88.4591673";

const Contact = () => {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const contactItems = [
    {
      key: "phone",
      label: "Phone",
      value: "+91 9330159522",
      href: "tel:+919330159522",
      copyable: true,
      icon: Phone,
      accent: "text-emerald-500 bg-emerald-500/12",
    },
    {
      key: "email",
      label: "Email",
      value: "pk041222@gmail.com",
      href: "mailto:pk041222@gmail.com",
      copyable: true,
      icon: Mail,
      accent: "text-sky-500 bg-sky-500/12",
    },
    {
      key: "location",
      label: "Location",
      value: "Ganganagar, Kolkata (Working in Noida, IN)",
      href: ADDRESS_URL,
      copyable: false,
      icon: MapPin,
      accent: "text-indigo-500 bg-indigo-500/12",
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Get In Touch
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Have an AI engineering challenge, full-stack role, or collaboration
            in mind? Drop a message or copy my details directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const isCopied = copiedKey === item.key;
              return (
                <div
                  key={item.key}
                  className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-sky-500/40 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      <a
                        href={item.href}
                        target={
                          item.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          item.href.startsWith("http")
                            ? "noreferrer"
                            : undefined
                        }
                        className="mt-0.5 block truncate text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-sky-500 transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>

                  {item.copyable ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-1.5 text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-sky-500/50 hover:text-sky-500 transition-colors cursor-pointer"
                      aria-label={`Copy ${item.label}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span className="text-emerald-500">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open map"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:border-sky-500/50 hover:text-sky-500 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8">
            <form
              action="https://getform.io/f/5ed0fbc4-9d5b-40e5-8e56-c74357705252"
              method="POST"
              encType="multipart/form-data"
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="Name"
                    required
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="Email"
                    required
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Mobile Number (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  pattern="[0-9]{10}"
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:brightness-110 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Send Message
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
