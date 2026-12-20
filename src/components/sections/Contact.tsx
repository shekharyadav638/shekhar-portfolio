import { profile } from "@/data/profile";
import { SplitWords } from "@/components/ui/SplitWords";
import { Magnetic } from "@/components/ui/Magnetic";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section aria-labelledby="contact-title" id="contact" className="scroll-mt-8 py-[var(--section)]">
      <div className="wrap">
        <div className="mb-8 flex items-center gap-4">
          <span className="label tabular text-accent">(06)</span>
          <span className="label">Contact</span>
          <span data-reveal="line" className="h-px flex-1 bg-line" />
        </div>
        <h2
          id="contact-title"
          data-reveal
          className="max-w-[14ch] text-step-4 leading-[0.95] font-medium tracking-[-0.045em]"
        >
          <SplitWords segments={["Building something?", { text: "Let's talk.", em: true }]} />
        </h2>

        <div className="mt-[clamp(3rem,7vw,6rem)] grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p data-reveal="up" className="max-w-sm text-step-1 leading-relaxed text-fg/95">
              Hiring, or need a backend, an AWS setup or an integration built properly? Tell me about it — the
              form lands straight in my inbox.
            </p>

            <div data-reveal="up" className="mt-10">
              <p className="label mb-3">Email</p>
              <a href={`mailto:${profile.email}`} className="link-u text-step-1 break-all">
                {profile.email}
              </a>
              <div className="mt-4">
                <CopyEmail email={profile.email} />
              </div>
            </div>

            <div data-reveal="up" className="mt-10">
              <p className="label mb-4">Elsewhere</p>
              <ul className="flex flex-wrap gap-3">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <Magnetic strength={0.5}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                        aria-label={`${s.label} (opens in a new tab)`}
                      >
                        {s.label} ↗
                      </a>
                    </Magnetic>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal="up" className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
