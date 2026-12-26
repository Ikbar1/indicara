"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = document.querySelectorAll<HTMLElement>(
      "#keahlian h2, #keahlian article, #pengalaman h2, #pengalaman li, #penutup p, #penutup a"
    );
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-story", "reading");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -6% 0px" });

    elements.forEach(element => {
      element.dataset.story = "waiting";
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach(element => delete element.dataset.story);
    };
  }, []);

  return null;
}
