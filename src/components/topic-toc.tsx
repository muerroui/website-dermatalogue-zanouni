"use client";

import { useEffect, useRef, useState } from "react";

export interface TopicTocItem {
  id: string;
  label: string;
}

export function TopicToc({
  label,
  items,
}: {
  label: string;
  items: TopicTocItem[];
}) {
  const [activeId, setActiveId] = useState<string>("");
  const listRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const offset = 180;
      let current = "";

      for (const item of items) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > 90) {
          current = item.id;
        }
      }

      if (!current && items.length > 0) {
        const firstSection = document.getElementById(items[0].id);
        if (firstSection && firstSection.getBoundingClientRect().top <= offset) {
          for (const item of items) {
            const el = document.getElementById(item.id);
            if (el && el.getBoundingClientRect().top <= offset) {
              current = item.id;
            }
          }
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  useEffect(() => {
    if (!activeId) return;
    const container = listRef.current;
    const activeEl = linkRefs.current[activeId];
    if (!container || !activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    if (elRect.left < containerRect.left + 12 || elRect.right > containerRect.right - 12) {
      const targetLeft =
        activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeId]);

  return (
    <nav className="topic-editorial-toc" aria-label={label}>
      <div className="topic-editorial-shell topic-editorial-toc-list" ref={listRef}>
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              href={`#${item.id}`}
              className={isActive ? "is-active" : undefined}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
