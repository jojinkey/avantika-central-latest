/**
 * Made-up figures for the three Founder Desk features that are still being built. They are fixed, the same for every
 * outlet, read nothing from the sheet, and are only ever shown under a "Demo data" label.
 */
import { formatINR } from '../data/sheet'
import { LABEL, Stat } from './ui'
import { DemoAbstraction } from './DemoAbstraction'
import { Ring } from './visuals'
import { inr } from '../data/feeds'

const List = ({ title, rows }: { title: string; rows: [string, string][] }) => (
  <div>
    <p className={LABEL}>{title}</p>
    <div className="mt-3 space-y-1 text-xs text-[var(--ink-soft)]">
      {rows.map(([a, b]) => <div key={a} className="flex justify-between gap-3"><span>{a}</span><span className="shrink-0 text-[var(--ink)]">{b}</span></div>)}
    </div>
  </div>
)
const share = (amount: number, pct: number) => `${formatINR(amount)} (${pct}%)`

export function FounderDemos() {
  return (
    <>
      <DemoAbstraction title="Margin after purchases" sub="Net sales minus purchases.">
        <div className="grid gap-3 sm:grid-cols-4">
          <Stat v={formatINR(2400000)} l="Net sales" />
          <Stat v={formatINR(864000)} l="Purchases" />
          <Stat v={formatINR(1536000)} l="Margin after purchases" />
          <Stat v="36%" l="Purchases % of net sales" />
        </div>
      </DemoAbstraction>

      <DemoAbstraction title="Food cost: where purchases go" sub="Purchase mix, biggest suppliers and items whose price moved.">
        <div className="grid gap-6 md:grid-cols-3">
          <List title="By category" rows={[['Poultry and meat', share(276000, 32)], ['Dairy', share(155000, 18)], ['Vegetables', share(130000, 15)], ['Dry goods', share(121000, 14)]]} />
          <List title="Top suppliers" rows={[['Supplier A', share(216000, 25)], ['Supplier B', share(147000, 17)], ['Supplier C', share(104000, 12)]]} />
          <List title="Price moves of 10% or more" rows={[['Paneer /kg', '320 to 362 (+13%)'], ['Onion /kg', '42 to 34 (-19%)']]} />
        </div>
      </DemoAbstraction>

      <DemoAbstraction title="Stock & wastage" sub="Stock on hand by value, and what was thrown away.">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-3">
            <Stat v={formatINR(412000)} l="Stock value" />
            <Stat v={formatINR(18500)} l="Wastage this month" />
          </div>
          <List title="By category" rows={[['Beverages', share(161000, 39)], ['Dry goods', share(103000, 25)], ['Dairy', share(62000, 15)]]} />
          <List title="Biggest holdings" rows={[['Basmati rice (120 kg)', formatINR(16800)], ['Cooking oil (90 L)', formatINR(13500)], ['Butter (28 kg)', formatINR(15400)]]} />
        </div>
      </DemoAbstraction>
    </>
  )
}

/** Finance pop-up: purchases against sales, still being built. Fixed made-up figures. */
export function PurchasesDemo() {
  return (
    <DemoAbstraction title="Purchases against sales" sub="What was bought against what was sold.">
      <div className="flex items-center gap-4">
        <Ring value={36} label="Purchases as a share of net sales" size={112} />
        <p className="text-xs text-[var(--ink-soft)]">{inr(2160000)} bought against {inr(6000000)} sold.</p>
      </div>
    </DemoAbstraction>
  )
}
