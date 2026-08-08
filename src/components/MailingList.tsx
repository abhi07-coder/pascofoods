"use client";

import { useState } from "react";
import Media from "./Media";
import { mailingList } from "@/data/content";

type Errors = { email?: string; firstName?: string };

export default function MailingList() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [subscribed, setSubscribed] = useState(false);

  /** Validation runs here; wire the submit to Mailchimp (or any list provider) in one place. */
  function handleSubmit() {
    const next: Errors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "That email address is not valid.";
    if (!firstName.trim()) next.firstName = "Enter your first name.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubscribed(true);
  }

  const fieldClass =
    "w-full rounded-2xl border border-white/30 bg-white/10 px-5 py-3.5 text-white placeholder:text-white/50 focus:border-white focus:outline-none";

  return (
    <section id="mailing-list" className="bg-magenta-deep relative isolate overflow-hidden">
      <Media
        src={mailingList.image}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full opacity-25"
      />

      <div className="shell relative grid gap-10 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow text-brass-light">{mailingList.eyebrow}</p>
          <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)] text-white">{mailingList.title}</h2>
          <p className="mt-4 max-w-md text-lg text-cream-deep/85">{mailingList.body}</p>
        </div>

        <div className="lg:pt-10">
          {subscribed ? (
            <div className="rounded-3xl border border-white/25 bg-white/10 px-8 py-10">
              <p className="meta text-brass-light tracking-[0.2em] uppercase">Subscribed</p>
              <p className="mt-3 text-white">
                Thanks {firstName.trim()} — you are on the list. Recipes, competitions and Pasco
                promotions will arrive at {email.trim()}.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="meta text-cream-deep/70">{mailingList.required}</p>

              <div>
                <label htmlFor="email" className="meta mb-2 block tracking-[0.16em] text-white uppercase">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClass}
                  placeholder="you@example.co.uk"
                />
                {errors.email && (
                  <p id="email-error" className="meta mt-2 text-brass-light">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="firstName" className="meta mb-2 block tracking-[0.16em] text-white uppercase">
                  First name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? "firstName-error" : undefined}
                  className={fieldClass}
                  placeholder="First name"
                />
                {errors.firstName && (
                  <p id="firstName-error" className="meta mt-2 text-brass-light">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="meta bg-cream text-magenta-deep shadow-soft w-full rounded-full px-8 py-4 tracking-[0.2em] uppercase transition-colors hover:bg-white sm:w-auto"
              >
                {mailingList.cta}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
