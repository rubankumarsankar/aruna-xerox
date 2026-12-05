"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <div className="stack-10">
      {faqs.map(({ q, a }, k) => {
        const isOpen = open === k;
        return (
          <div key={q} className={`pop faq${isOpen ? " is-open" : ""}`} style={{ animationRange: `entry ${k * 4}% cover ${26 + k * 4}%` }}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${k}`} onClick={() => setOpen(isOpen ? -1 : k)}>
                {q}
                <span className="faq-ico" aria-hidden="true">+</span>
              </button>
            </h3>
            {isOpen && <p id={`faq-${k}`}>{a}</p>}
          </div>
        );
      })}
    </div>
  );
}
