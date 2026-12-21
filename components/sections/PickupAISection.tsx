import { ArrowUpRight, Check, Phone, PhoneIncoming } from "lucide-react";

const benefits = [
  "Answers calls and common questions, 24/7",
  "Captures booking requests and callback details",
  "Hands conversations to your team with context"
];

export function PickupAISection() {
  return (
    <section
      id="pickupai"
      aria-labelledby="pickupai-heading"
      className="py-16 sm:py-24"
    >
      <div className="studio-container">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <p className="studio-eyebrow text-[rgb(var(--accent))]">Featured product</p>
          <p className="studio-eyebrow text-body/60">Built here. Ready to answer.</p>
        </div>

        <div className="grid overflow-hidden rounded-lg border border-body/15 lg:grid-cols-[1.2fr_1fr]">
          <div className="bg-body/[0.025] p-6 sm:p-10 lg:p-12">
            <p className="text-2xl font-semibold tracking-tight text-body">
              PickUp <span className="text-[rgb(var(--accent))]">AI</span>
            </p>
            <h2
              id="pickupai-heading"
              className="mt-6 text-4xl font-medium leading-[1.05] tracking-tight text-body sm:text-5xl lg:text-6xl"
            >
              Your next customer<br className="hidden sm:block" /> is calling.
              <span className="font-serif-display mt-1 block italic text-[rgb(var(--accent))]">
                Be there to answer.
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-body/70">
              Meet our AI phone receptionist for PEI businesses. PickUp AI keeps
              your phone covered while you focus on the people in front of you,
              from the lunch rush to after hours.
            </p>

            <ul className="my-7 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-body/80">
                  <Check className="mt-1 size-4 shrink-0 text-[rgb(var(--accent))]" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://listedpei.ca/pickupai"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button w-full sm:w-auto"
            >
              Explore PickUp AI
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className="flex flex-col justify-between bg-[#28362d] p-6 text-[#f6f4ee] sm:p-10 lg:p-12">
            <div className="flex items-center justify-between gap-4">
              <p className="studio-eyebrow text-[#f6f4ee]/75">Hear it at work</p>
              <span className="flex items-center gap-2 rounded-full border border-[#f6f4ee]/25 px-3 py-1.5 text-xs">
                <span className="size-1.5 rounded-full bg-[#dbe8b7]" aria-hidden="true" />
                Live demo
              </span>
            </div>

            <div className="py-10 sm:py-12">
              <div aria-hidden="true" className="mb-8 grid size-24 place-items-center rounded-full border border-[#dbe8b7]/30 bg-[#dbe8b7]/10">
                <PhoneIncoming className="size-10 text-[#dbe8b7]" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif-display text-4xl leading-tight sm:text-5xl">
                Meet our receptionist.
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-7 text-[#f6f4ee]/75">
                PickUp AI answers the phone for PEI Web Studio. Call to ask about
                a website, request a quote, or leave a message for our team.
              </p>
            </div>

            <div className="border-t border-[#f6f4ee]/20 pt-6">
              <a
                href="tel:+19028136359"
                className="group flex min-h-12 items-center justify-between gap-3 rounded-sm text-[#f6f4ee] underline-offset-4 hover:underline focus-visible:ring-[#dbe8b7] focus-visible:ring-offset-[#28362d]"
              >
                <span>
                  <span className="studio-eyebrow block text-[#dbe8b7]">Call the live demo</span>
                  <span className="mt-1 block text-2xl font-medium tracking-tight sm:text-3xl">902 813 6359</span>
                </span>
                <Phone className="size-6 shrink-0 transition-transform group-hover:-rotate-12" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs leading-5 text-[#f6f4ee]/65">
                A real conversation with our AI receptionist.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
