import { BookMarked } from 'lucide-react';
import {
  CKE_FORMULA_CARD_ITEMS,
  CKE_METHODOLOGY_RULES,
  CKE_OPERATIONAL_VERBS,
} from '../content/cke-reference';

export function CkeCheatSheetPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="font-display text-3xl md:text-4xl font-normal tracking-[-0.02em] text-ink-primary">
          Ściąga na maturę
        </h1>
        <p className="text-sm text-ink-secondary max-w-2xl">
          Jak pisać odpowiedzi pod klucz CKE, co dostaniesz w Karcie Wzorów na ławce i jak
          poprawnie opisywać doświadczenia biologiczne.
        </p>
      </header>

      <section className="bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
        <div className="px-6 py-3.5 bg-sidebar/60 border-b border-border-hairline">
          <h2 className="text-sm font-semibold text-ink-primary">
            Czasowniki operacyjne CKE — wzorzec i pułapka
          </h2>
        </div>
        <div className="divide-y divide-border-hairline">
          {CKE_OPERATIONAL_VERBS.map((item) => (
            <div
              key={item.verb}
              className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-brand-green-soft text-brand-green inline-block">
                  {item.verb}
                </span>
              </div>
              <div className="md:col-span-5 space-y-1">
                <p className="text-sm text-ink-primary leading-relaxed">{item.requirement}</p>
                <p className="text-xs font-medium text-brand-green">{item.template}</p>
              </div>
              <div className="md:col-span-4 px-3 py-2 rounded-lg bg-warn-soft border border-warn-border text-xs text-warn leading-relaxed">
                <span className="font-semibold">Pułapka CKE: </span>
                {item.trap}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
          <div className="px-6 py-3.5 bg-sidebar/60 border-b border-border-hairline flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-primary">
              Co masz w Karcie Wzorów CKE na ławce
            </h2>
            <BookMarked className="w-4 h-4 text-brand-green" strokeWidth={1.5} />
          </div>
          <div className="divide-y divide-border-hairline">
            {CKE_FORMULA_CARD_ITEMS.map((item) => (
              <div key={item.pages} className="px-6 py-4 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-ink-primary">{item.title}</h3>
                  <span className="font-mono text-xs font-medium text-brand-green shrink-0">
                    {item.pages}
                  </span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">{item.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
          <div className="px-6 py-3.5 bg-sidebar/60 border-b border-border-hairline">
            <h2 className="text-sm font-semibold text-ink-primary">
              Metodologia doświadczeń i SD
            </h2>
          </div>
          <div className="divide-y divide-border-hairline">
            {CKE_METHODOLOGY_RULES.map((m) => (
              <div key={m.term} className="px-6 py-4 space-y-1">
                <div className="font-mono text-xs font-semibold text-brand-green">{m.term}</div>
                <p className="text-xs text-ink-secondary leading-relaxed">{m.rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
