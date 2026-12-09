import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useI18n } from "../i18n";

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(reducedMotion);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export default function TypingCodeWindow() {
  const { lang } = useI18n();
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(reducedMotion).matches);

  // Zależne od języka
  const LINES = useMemo<string[]>(() => {
    if (lang === "pl") {
      return [
        `// Technologia, którą lubię:`,
        'const stack = ["HTML","CSS","JavaScript","React","Node.js","TypeScript"];',
        "stack.forEach(s => console.log(`✔ ${s}`));",
      ];
    }
    return [
      `// Technologies I enjoy:`,
      'const stack = ["HTML","CSS","JavaScript","React","Node.js","TypeScript"];',
      "stack.forEach(s => console.log(`✔ ${s}`));",
    ];
  }, [lang]);

  const [text, setText] = useState<string>("");
  const [line, setLine] = useState<number>(0);
  const [idx, setIdx] = useState<number>(0);
  const [blink, setBlink] = useState<boolean>(true);

  const blinkIntervalRef = useRef<number | null>(null);
  const tickTimeoutRef = useRef<number | null>(null);

  // Kursor
  useEffect(() => {
    if (reduced) return;
    blinkIntervalRef.current = window.setInterval(() => {
      setBlink((b) => !b);
    }, 500);
    return () => {
      if (blinkIntervalRef.current) window.clearInterval(blinkIntervalRef.current);
    };
  }, [reduced]);

  // Maszyna do pisania
  useEffect(() => {
    if (reduced) return;
    const current = LINES[line] ?? "";

    if (idx < current.length) {
      tickTimeoutRef.current = window.setTimeout(() => {
        setText((prev) => prev + current.charAt(idx));
        setIdx((i) => i + 1);
      }, 40);
    } else {
      tickTimeoutRef.current = window.setTimeout(() => {
        if (line < LINES.length - 1) {
          setText((prev) => prev + "\n");
          setLine((l) => l + 1);
          setIdx(0);
        } else {
          tickTimeoutRef.current = window.setTimeout(() => {
            setText("");
            setLine(0);
            setIdx(0);
          }, 1500);
        }
      }, 600);
    }

    return () => {
      if (tickTimeoutRef.current) window.clearTimeout(tickTimeoutRef.current);
    };
  }, [idx, line, LINES, reduced]);

  // Reset animacji przy zmianie języka
  useEffect(() => {
    setText("");
    setLine(0);
    setIdx(0);
  }, [lang]);

  return (
    <div className="rounded-2xl border border-violet-outline bg-surface text-foreground code-window-glow">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-violet-outline bg-violet-placeholder">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-emerald" />
        <span className="ml-3 text-xs text-foreground">
          Malwina.jsx — Visual Studio Code
        </span>
      </div>
      <pre className="p-4 text-sm font-mono whitespace-pre-wrap min-h-[180px]">
        {reduced ? LINES.join("\n") : text}
        <span
          className={`inline-block w-2 h-5 align-[-2px] ${
            !reduced && blink ? "bg-violet" : "bg-transparent"
          }`}
        />
      </pre>
    </div>
  );
}
