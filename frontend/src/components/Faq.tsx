import { useId, useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { FAQS } from '../data/faq';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby={`${baseId}-title`} className="space-y-6 scroll-mt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="pb-4 border-b border-zinc-200">
        <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-semibold">
          FAQ
        </span>
        <h2 id={`${baseId}-title`} className="text-xl font-bold tracking-tight text-zinc-900 mt-0.5">
          Frequently asked questions
        </h2>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm divide-y divide-zinc-100">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-panel-${i}`;
          const buttonId = `${baseId}-button-${i}`;
          return (
            <div key={item.q}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-zinc-900 hover:bg-zinc-50 transition-colors first:rounded-t-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-zinc-500 transition-transform duration-300 group-hover:text-zinc-900 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h3>
              {/* grid-rows 0fr → 1fr animates to the content's natural height */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                {/* inert keeps collapsed answers out of tab order and screen readers */}
                <div className="overflow-hidden" inert={!isOpen}>
                  <div className="px-5 pb-4 space-y-2">
                    <p className="text-sm text-zinc-600 leading-relaxed">{item.a}</p>
                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:underline"
                      >
                        {item.link.label}
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
