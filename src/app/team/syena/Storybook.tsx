"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language";
import styles from "./storybook.module.css";

export default function Storybook() {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const book = useRef<HTMLButtonElement>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const panel = dialog.current!;
    if (!location.hash && window.scrollY < 5) panel.showModal();
    return () => panel.close();
  }, []);

  function finish() {
    const panel = dialog.current!;
    panel.close();
    document.getElementById("syena-title")?.focus({ preventScroll: true });
  }

  function openBook() {
    const panel = dialog.current!;
    if (opening || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const title = document.getElementById("syena-title")!;
    const bounds = book.current!.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height * 0.52;
    const range = document.createRange();
    const heading = getComputedStyle(title);
    panel.querySelectorAll<HTMLElement>("b").forEach((letter, i) => {
      range.setStart(title.firstChild!, i);
      range.setEnd(title.firstChild!, i + 1);
      const target = range.getBoundingClientRect();
      letter.style.fontSize = heading.fontSize;
      letter.style.fontFamily = heading.fontFamily;
      letter.style.left = target.left + "px";
      letter.style.top = title.getBoundingClientRect().top + "px";
      letter.style.setProperty("--x", x - target.left - target.width / 2 + "px");
      letter.style.setProperty("--y", y - target.top - target.height / 2 + "px");
      letter.style.setProperty("--swing", (i % 2 ? 1 : -1) * (40 + i * 10) + "px");
      letter.style.animationDelay = 780 + i * 105 + "ms";
    });
    setOpening(true);
  }

  return (
    <dialog
      ref={dialog}
      aria-label={t("Buku cerita Syena", "Syena’s storybook")}
      className={styles.stage}
      data-opening={opening}
      onCancel={(event) => {
        event.preventDefault();
        finish();
      }}
    >
      <div
        className={styles.scene}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) finish();
        }}
      >
        <button
          ref={book}
          className={styles.book}
          onClick={openBook}
          aria-label={t("Buka buku Syena", "Open Syena’s book")}
        >
          <span className={styles.pages} aria-hidden="true" />
          <span className={styles.lid} aria-hidden="true">
            <span className={styles.front} />
            <span className={styles.inside} />
          </span>
          <span className={styles.hint} lang="en">
            click to see magic
          </span>
        </button>
      </div>
      <div className={styles.flight} aria-hidden="true">
        {Array.from("Syena", (char) => (
          <b key={char}>{char}</b>
        ))}
      </div>
    </dialog>
  );
}
