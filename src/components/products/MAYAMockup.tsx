const INBOUND = [
  {
    from: "Ravi Traders",
    subject: "Requesting pricing for 500 units",
    tag: "Hot lead",
    tagClass: "border-lime-deep/40 bg-lime/40 text-lime-deep",
  },
  {
    from: "Sundhar Exports",
    subject: "Do you ship to HS 6109 markets?",
    tag: "Research",
    tagClass: "border-amber/50 bg-amber/10 text-[#8a5b00]",
  },
  {
    from: "Weekly digest",
    subject: "Unsubscribe from market updates",
    tag: "Filed",
    tagClass: "border-paper-line bg-paper-deep text-ink-mute",
  },
];

const SIGNALS = [
  "Imports from India — 3 shipments this year",
  "Active supplier on 2 trade platforms",
  "Hiring a procurement lead",
];

/**
 * MAYA interface — an illustrative demonstration with sample data.
 * Not a screenshot of a live deployment.
 */
export default function MAYAMockup({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden border border-paper-line bg-white text-ink ${className}`}
    >
      {/* window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper-line bg-paper/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-paper-line" />
            <span className="h-2 w-2 rounded-full bg-paper-line" />
            <span className="h-2 w-2 rounded-full bg-paper-line" />
          </span>
          <span className="ml-1 font-mono text-[10px] tracking-wide text-ink-mute">
            MAYA — business development
          </span>
        </div>
        <span className="rounded-full border border-amber/60 bg-amber/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#8a5b00]">
          Illustrative demo · sample data
        </span>
      </div>

      <div className="grid md:grid-cols-3">
        {/* inbound triage */}
        <div className="border-b border-paper-line p-3.5 md:border-b-0 md:border-r">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-mute">
            Inbound today · classified
          </p>
          <ul className="mt-3 space-y-2">
            {INBOUND.map((mail) => (
              <li
                key={mail.from}
                className="border border-paper-line bg-paper/40 p-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11.5px] font-medium tracking-tight">
                    {mail.from}
                  </p>
                  <span
                    className={`shrink-0 rounded-full border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] ${mail.tagClass}`}
                  >
                    {mail.tag}
                  </span>
                </div>
                <p className="mt-1 text-[10.5px] leading-snug text-ink-mute">
                  {mail.subject}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* prospect research */}
        <div className="border-b border-paper-line p-3.5 md:border-b-0 md:border-r">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-mute">
            Prospect research
          </p>
          <div className="mt-3 border border-paper-line p-3">
            <p className="text-[13px] font-medium tracking-tight">
              Nordic Home AS
            </p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-mute">
              Retail · Norway
            </p>
            <div className="mt-3">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-ink-mute">
                <span>Fit score</span>
                <span className="text-ink">86</span>
              </div>
              <span
                aria-hidden="true"
                className="mt-1.5 block h-1.5 w-full overflow-hidden rounded-full bg-paper-deep"
              >
                <span
                  className="block h-full rounded-full bg-lime"
                  style={{ width: "86%" }}
                />
              </span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {SIGNALS.map((signal) => (
                <li
                  key={signal}
                  className="flex items-start gap-2 text-[10.5px] leading-snug text-ink-soft"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 bg-lime-deep"
                  />
                  {signal}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* drafted reply */}
        <div className="p-3.5">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-mute">
            Drafted reply · awaiting approval
          </p>
          <div className="mt-3 border border-paper-line bg-paper/40 p-3">
            <p className="font-mono text-[9.5px] text-ink-mute">Subject</p>
            <p className="mt-1 text-[11.5px] font-medium leading-snug">
              Re: Pricing for 500 units — landed cost breakdown
            </p>
            <div className="mt-2.5 space-y-1.5" aria-hidden="true">
              <span className="block h-1.5 w-full rounded-full bg-paper-deep" />
              <span className="block h-1.5 w-[92%] rounded-full bg-paper-deep" />
              <span className="block h-1.5 w-[96%] rounded-full bg-paper-deep" />
              <span className="block h-1.5 w-[64%] rounded-full bg-paper-deep" />
            </div>
            <div className="mt-3.5 flex gap-2">
              <span className="rounded-full bg-ink px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-paper">
                Approve &amp; send
              </span>
              <span className="rounded-full border border-ink/30 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-soft">
                Edit
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
