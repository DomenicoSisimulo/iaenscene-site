import type { FaqItem } from '@/types/database';

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="questions">
      {items.map((item) => (
        <details key={item.id} name="faq">
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
