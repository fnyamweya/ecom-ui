"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
}

export function AccordionItem({ id, question, answer }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `panel-${id}`;
  const triggerId = `trigger-${id}`;

  return (
    <div className="border-b border-brand-200">
      <h3>
        <button
          id={triggerId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between py-5 text-left text-sm font-medium text-brand-950 hover:text-brand-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-sm"
        >
          <span className="pr-4">{question}</span>
          <ChevronDownIcon
            className={`w-4 h-4 shrink-0 text-brand-400 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-sm text-brand-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}
