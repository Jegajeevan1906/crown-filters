import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/faqs';

interface FaqAccordionProps {
  items: FaqItem[];
  showCategories?: boolean;
}

export function FaqAccordion({ items, showCategories = false }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [category, setCategory] = useState<string>('All');

  const categories = ['All', 'Selection', 'Technology', 'Maintenance', 'Services'];
  const visibleItems =
    category === 'All' ? items : items.filter((item) => item.category === category);

  return (
    <div>
      {showCategories && (
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'border-[#073B5C] bg-[#073B5C] text-white'
                  : 'border-[#C6DAEA] bg-[#E8F1F8] text-[#172B3A] hover:border-[#80DDE5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="crown-surface divide-y divide-[#C6DAEA] rounded-xl border border-[#C6DAEA]">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition hover:bg-[#DCE8F2]/60 sm:px-6"
              >
                <span className="font-[Manrope] text-[15px] font-bold text-[#073B5C] sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#1261A0] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="border-t border-[#C6DAEA]/70 bg-[#DFEBF5]/60 px-5 py-4 text-sm leading-relaxed text-[#172B3A] sm:px-6"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

