import { useEffect, useState, useSyncExternalStore } from "react";

const source = `const developer = {
  name: "Malwina",
  skills: [
    "JavaScript",
    "React"
  ],
  learning: true
};

console.log("Hello, World!");`;

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(reducedMotion);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function highlight(token: string) {
  if (token.startsWith('"')) return "text-emerald";
  if (token === "const" || token === "true" || token === "log") return "text-violet";
  return "";
}

// Keep the entire snippet in layout, including soft wraps, while typing.
const lines = Array.from(source.matchAll(/^.*$/gm), (line) => ({
  end: line.index + line[0].length,
  tokens: Array.from(line[0].matchAll(/"[^"]*"|\w+|[^\w"]+/g), (match) => ({
    start: line.index + match.index,
    text: match[0],
    color: highlight(match[0]),
  })),
}));

function Cursor() {
  return <span className="code-cursor" />;
}

export default function TypingCodeWindow() {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(reducedMotion).matches);
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const done = position === source.length;
    const delay = done ? 2100 : source[position] === "\n" ? 600 : 40;
    const timer = window.setTimeout(() => setPosition(done ? 0 : position + 1), delay);
    return () => window.clearTimeout(timer);
  }, [position, reduced]);

  return (
    <div className="code-window-glow w-full min-w-0 rounded-2xl border border-violet-outline bg-surface text-foreground">
      <div className="flex items-center gap-2 rounded-t-2xl border-b border-violet-outline bg-violet-placeholder px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-emerald" />
        <span className="ml-2 font-mono text-sm font-medium">developer.ts</span>
      </div>
      <pre className="sr-only"><code>{source}</code></pre>
      <pre aria-hidden="true" className="px-3 py-5 font-mono text-[clamp(0.8125rem,3.5vw,0.9375rem)] leading-6 sm:px-5">
        <code>
          {lines.map((line, index) => (
            <span key={index} className="flex min-h-6">
              <span className="mr-4 hidden w-[2ch] shrink-0 select-none text-right text-muted-foreground sm:block">
                {index + 1}
              </span>
              <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">
                {line.tokens.map(({ start, text, color }) => {
                  const count = reduced ? text.length : Math.max(0, position - start);
                  return (
                    <span key={start} className={color}>
                      {text.slice(0, count)}
                      {!reduced && position >= start && count < text.length && <Cursor />}
                      <span className="invisible">{text.slice(count)}</span>
                    </span>
                  );
                })}
                {!reduced && position === line.end && <Cursor />}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
