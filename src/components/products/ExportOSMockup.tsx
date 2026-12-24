type Row = {
  product: string;
  market: string;
  demand: number;
  hs: string;
  duty: string;
  importers: string;
};

const ROWS: Row[] = [
  { product: "Cotton knit shirts", market: "Germany", demand: 84, hs: "6109.10", duty: "12.0%", importers: "38" },
  { product: "Cast iron fittings", market: "United States", demand: 81, hs: "7307.19", duty: "8.5%", importers: "54" },
  { product: "Engineering ceramics", market: "Japan", demand: 76, hs: "6909.11", duty: "0.0%", importers: "12" },
  { product: "Leather work gloves", market: "France", demand: 71, hs: "4303.10", duty: "6.5%", importers: "21" },
  { product: "Precision fasteners", market: "Netherlands", demand: 68, hs: "7318.15", duty: "3.7%", importers: "17" },
];

const KPIS = [
  { label: "Products analysed", value: "148" },
  { label: "Markets scanned", value: "42" },
  { label: "Importers identified", value: "316" },
];

const NAV_ITEMS = [
  "Catalogue",
  "Markets",
  "Importers",
  "Duties & HS codes",
  "Outreach",
];

/**
 * Export OS interface — an illustrative demonstration with sample data.
 * Not a screenshot of a live deployment.
 */
export default function ExportOSMockup({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden border border-night-line bg-[#0c0e0d] text-night-text ${className}`}
    >
      {/* window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-night-line px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-night-line" />
            <span className="h-2 w-2 rounded-full bg-night-line" />
            <span className="h-2 w-2 rounded-full bg-night-line" />
          </span>
          <span className="ml-1 font-mono text-[10px] tracking-wide text-night-mute">
            Export OS — catalogue analysis
          </span>
        </div>
        <span className="rounded-full border border-amber/50 bg-amber/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-amber">
          Illustrative demo · sample data
        </span>
      </div>

      <div className="grid md:grid-cols-[148px_1fr]">
        {/* sidebar */}
        <nav
          aria-label="Export OS demo navigation"
          className="hidden border-r border-night-line p-3 md:block"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, i) => (
              <li key={item}>
                <span
                  className={`block rounded-sm px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] ${
                    i === 0
                      ? "border-l-2 border-lime bg-lime/10 text-lime"
                      : "text-night-mute"
                  }`}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-night-line pt-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-night-mute">
              Catalogue
            </p>
            <p className="mt-1.5 text-[11px] text-night-text/85">
              product-catalogue-2026.xlsx
            </p>
            <p className="mt-1 font-mono text-[9px] text-night-mute">
              148 rows · analysed
            </p>
          </div>
        </nav>

        {/* main */}
        <div className="min-w-0 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[13px] font-medium tracking-tight">
                Your catalogue → global opportunities
              </p>
              <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-night-mute">
                Demand · competitors · duties · importers
              </p>
            </div>
            <span className="rounded-full bg-lime px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-ink">
              Upload Excel
            </span>
          </div>

          {/* KPIs */}
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {KPIS.map((kpi) => (
              <div
                key={kpi.label}
                className="border border-night-line bg-white/[0.02] p-2.5"
              >
                <p className="text-[17px] font-medium leading-none tracking-tight">
                  {kpi.value}
                </p>
                <p className="mt-1.5 font-mono text-[8.5px] uppercase leading-tight tracking-[0.1em] text-night-mute">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>

          {/* table */}
          <div className="mt-3.5 overflow-x-auto border border-night-line">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b border-night-line bg-white/[0.03]">
                  {["Product", "Market", "Demand", "HS code", "Duty", "Importers"].map(
                    (head) => (
                      <th
                        key={head}
                        scope="col"
                        className="px-3 py-2 font-mono text-[8.5px] font-normal uppercase tracking-[0.12em] text-night-mute"
                      >
                        {head}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr
                    key={row.product}
                    className="border-b border-night-line/70 last:border-b-0"
                  >
                    <td className="px-3 py-2.5 text-[11.5px]">{row.product}</td>
                    <td className="px-3 py-2.5 text-[11.5px] text-night-text/85">
                      {row.market}
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-16 overflow-hidden rounded-full bg-night-line"
                        >
                          <span
                            className="block h-full rounded-full bg-lime"
                            style={{ width: `${row.demand}%` }}
                          />
                        </span>
                        <span className="font-mono text-[9.5px] text-night-mute">
                          {row.demand}
                        </span>
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10.5px] text-night-mute">
                      {row.hs}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10.5px] text-night-text/85">
                      {row.duty}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10.5px] text-lime">
                      {row.importers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* outreach draft */}
          <div className="mt-3.5 border border-night-line bg-white/[0.02] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-night-mute">
                Importer outreach · draft ready
              </p>
              <span className="rounded-full border border-lime/50 bg-lime/10 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-lime">
                Awaiting approval
              </span>
            </div>
            <p className="mt-2 text-[11.5px] text-night-text/90">
              Subject: Indian origin cast iron fittings — duty notes for your
              market
            </p>
            <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-night-mute">
              Hello Anders — your imports of HS 7307.19 into the United States
              grew last quarter. We supply certified cast iron fittings from
              Coimbatore with indicative landed cost and HS-duty breakdown
              attached…
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
