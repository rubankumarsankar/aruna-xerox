"use client";

import { useEffect } from "react";

/**
 * Typewriter reveal for every `.type` element: the first time it scrolls into
 * view its characters are "printed" one by one. Text is server-rendered, so it
 * stays readable without JS and for screen readers / search engines.
 */
export default function TypeOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".type:not([data-typed])"));
    if (!els.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.setAttribute("data-typed", "done"));
      return;
    }

    for (const el of els) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) nodes.push(walker.currentNode as Text);

      const total = nodes.reduce((n, t) => n + t.data.replace(/\s/g, "").length, 0);
      // Headings type at ~35ms/char; long text is capped to ~1.6s overall.
      const step = Math.min(35, 1600 / Math.max(total, 1));
      let i = 0;

      for (const node of nodes) {
        const frag = document.createDocumentFragment();
        for (const part of node.data.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const word = document.createElement("span");
          word.className = "tw";
          for (const ch of part) {
            const s = document.createElement("span");
            s.className = "ch";
            s.textContent = ch;
            s.style.animationDelay = `${Math.round(i++ * step)}ms`;
            word.append(s);
          }
          frag.append(word);
        }
        node.replaceWith(frag);
      }
      el.style.setProperty("--step", `${Math.max(Math.round(step), 16)}ms`);
      el.querySelectorAll(".ch").item(i - 1)?.classList.add("last");
      el.setAttribute("data-typed", "ready");
    }

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute("data-typed", "play");
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -12% 0px" });

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
