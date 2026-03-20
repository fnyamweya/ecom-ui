import { faqItems } from "@/data/faq";
import { AccordionItem } from "@/components/ui/Accordion";

export default function FAQ() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-500 mb-2">
            FAQ
          </p>
          <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl font-semibold text-brand-950">
            Common Questions
          </h2>
        </div>

        <div className="border-t border-brand-200">
          {faqItems.map((item) => (
            <AccordionItem
              key={item.id}
              id={item.id}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
