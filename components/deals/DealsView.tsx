import { MoreHorizontal, Send } from "lucide-react";
import type { DealItem } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SmallDatum } from "@/components/ui/SmallDatum";
import { StatusPill } from "@/components/ui/StatusPill";

export function DealsView({ deals, onCreate }: { deals: DealItem[]; onCreate: () => void }) {
  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Deals" title="Scope, terms, and conversion" action={<button className="rounded-2xl bg-ink px-3 py-2 text-sm font-medium text-paper" onClick={onCreate}>New deal</button>} />
      <div className="grid gap-4 lg:grid-cols-3">
        {deals.map((deal) => (
          <section key={deal.title} className="rounded-2xl border border-line bg-white/75 p-4 shadow-soft">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <StatusPill status={deal.status} />
                <h3 className="mt-3 font-semibold">{deal.title}</h3>
                <p className="mt-1 text-sm text-muted">{deal.client}</p>
              </div>
              <button aria-label="Deal actions" className="text-muted">
                <MoreHorizontal size={18} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <SmallDatum label="Total" value={deal.total} />
              <SmallDatum label="Terms" value={deal.terms} />
              <SmallDatum label="Age" value={deal.age} />
            </div>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-paper py-2 text-sm font-medium transition hover:border-teal hover:text-teal">
              <Send size={15} />
              Convert
            </button>
          </section>
        ))}
      </div>
    </div>
  );
}
