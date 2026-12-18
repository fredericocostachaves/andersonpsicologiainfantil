"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { faq } from "@/lib/site";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {faq.map((item, index) => {
        const open = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
              open
                ? "border-primary/30 shadow-[0_14px_36px_-24px_rgba(30,99,214,0.55)]"
                : "border-navy/8 hover:border-primary/25"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-7"
              >
                <span className="flex items-center gap-3 text-[1rem] font-bold text-navy sm:text-[1.05rem]">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      open
                        ? "bg-primary text-white"
                        : "bg-lightblue text-primary"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    open
                      ? "rotate-180 bg-primary text-white"
                      : "bg-lightblue text-primary"
                  }`}
                >
                  <Icon name="chevron" size={18} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-3 border-t border-navy/5 px-5 pb-6 pt-4 text-[0.95rem] leading-relaxed text-ink/85 sm:px-7 sm:pl-[4.4rem]">
                  {item.answer.map((block, i) =>
                    block.type === "p" ? (
                      <p key={i}>{block.text}</p>
                    ) : (
                      <ul key={i} className="space-y-2.5">
                        {block.items.map((listItem) => (
                          <li
                            key={listItem.text}
                            className="flex gap-2.5 rounded-xl bg-mist px-4 py-3"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky/15 text-sky">
                              <Icon name="check" size={13} />
                            </span>
                            <span>
                              {listItem.label && (
                                <strong className="font-bold text-navy">
                                  {listItem.label}{" "}
                                </strong>
                              )}
                              {listItem.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
