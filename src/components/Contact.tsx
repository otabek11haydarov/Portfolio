import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import { useReveal } from "@/hooks/useReveal";
import { usePortfolio } from "@/context/PortfolioContext";

export default function Contact() {
  const { ref, visible } = useReveal();
  const { data } = usePortfolio();
  const { profile } = data;

  const formId = import.meta.env.VITE_FORMSPREE_ID || "mjyyvdpq";
  const [state, handleSubmit, reset] = useForm(formId);

  return (
    <section id="contact" className="relative py-28 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto reveal ${visible ? "is-visible" : ""}`}
      >
        <p className="text-[#f07f3c] font-display font-semibold text-sm tracking-widest uppercase mb-3">
          Contact
        </p>
        <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 text-white">
          Let's build something together
        </h2>
        <p className="text-amber-200/75 max-w-xl mb-12">
          Whether you need a data pipeline, a dashboard, or a full-stack
          collaborator — I'd love to hear about your project.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-6">
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Send direct email to ${profile.email}`}
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#21140e]/60 border border-amber-900/40 hover:border-[#f07f3c]/40 transition-colors group btn-interactive"
            >
              <div className="w-11 h-11 rounded-xl bg-[#f07f3c]/10 flex items-center justify-center text-[#f07f3c]">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-amber-200/75">Email</p>
                <p className="text-amber-100 group-hover:text-[#f07f3c] transition-colors">
                  {profile.email}
                </p>
              </div>
            </a>

            <div className="interactive-card flex items-center gap-4 p-5 rounded-2xl bg-[#21140e]/60 border border-amber-900/40">
              <div className="w-11 h-11 rounded-xl bg-[#f07f3c]/10 flex items-center justify-center text-[#f07f3c]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-amber-200/75">Location</p>
                <p className="text-amber-100">{profile.location}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Otabek Haydarov's GitHub profile"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#21140e]/60 border border-amber-900/40 text-amber-200/80 hover:text-[#f07f3c] hover:border-[#f07f3c]/40 transition-colors btn-interactive"
              >
                <Github className="w-5 h-5" aria-hidden="true" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Otabek Haydarov's LinkedIn profile"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#21140e]/60 border border-amber-900/40 text-amber-200/80 hover:text-[#f07f3c] hover:border-[#f07f3c]/40 transition-colors btn-interactive"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </div>

          {/* Contact form */}
          {state.succeeded ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl bg-[#21140e]/70 border border-emerald-500/40 p-8 text-center space-y-4 flex flex-col items-center justify-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Message Sent Successfully!
              </h3>
              <p className="text-sm text-amber-100/90 max-w-sm leading-relaxed">
                Thank you for reaching out! Your message has been sent directly
                to my inbox via Formspree. I'll get back to you as soon as
                possible.
              </p>
              <button
                type="button"
                onClick={() => reset()}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white/5 border border-amber-900/40 text-amber-100 hover:text-white hover:bg-white/10 hover:border-[#f07f3c]/40 text-sm font-medium transition-colors cursor-pointer btn-interactive"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-[#21140e]/60 border border-amber-900/40 p-6 space-y-5"
            >
              {Boolean(state.errors) && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm"
                >
                  <AlertCircle
                    className="w-4 h-4 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <span>
                    Failed to send message. Please verify your details or email
                    directly.
                  </span>
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm text-amber-200/80 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-[#150d09] border border-amber-900/40 text-amber-100 text-base sm:text-sm focus-visible:outline-none focus-visible:border-[#f07f3c] focus-visible:ring-2 focus-visible:ring-[#f07f3c]/60 transition-colors placeholder:text-amber-200/45"
                  placeholder="Your name"
                />
                <ValidationError
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                  className="text-red-400 text-xs mt-1"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm text-amber-200/80 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-[#150d09] border border-amber-900/40 text-amber-100 text-base sm:text-sm focus-visible:outline-none focus-visible:border-[#f07f3c] focus-visible:ring-2 focus-visible:ring-[#f07f3c]/60 transition-colors placeholder:text-amber-200/45"
                  placeholder="you@example.com"
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                  className="text-red-400 text-xs mt-1"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm text-amber-200/80 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#150d09] border border-amber-900/40 text-amber-100 text-base sm:text-sm focus-visible:outline-none focus-visible:border-[#f07f3c] focus-visible:ring-2 focus-visible:ring-[#f07f3c]/60 transition-colors resize-none placeholder:text-amber-200/45"
                  placeholder="Tell me about your project…"
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="text-red-400 text-xs mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-[#ea580c] to-[#f07f3c] hover:from-[#c2410c] hover:to-[#ea580c] text-white font-medium text-sm transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-orange-500/25 btn-interactive btn-cta-glow"
              >
                {state.submitting ? (
                  <>
                    <Loader2
                      className="w-4 h-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending message…</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
