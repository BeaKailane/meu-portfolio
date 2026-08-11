import { useEffect, useState } from "react";
import { bootLines } from "../data/profile";

// Sequência de "boot" que revela as linhas do terminal uma a uma.
// Sem dependências externas — apenas setTimeout controlado por estado.
export default function TerminalBoot() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= bootLines.length) return;
    const delay = bootLines[count].prompt ? 480 : 260;
    const timer = setTimeout(() => setCount((c) => c + 1), delay);
    return () => clearTimeout(timer);
  }, [count]);

  const done = count >= bootLines.length;

  return (
    <div className="w-full max-w-md rounded-lg border border-line bg-panel2 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-copperdim" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
        <span className="ml-2 font-mono text-xs text-muted">status.sh</span>
      </div>
      <div className="min-h-[220px] px-5 py-4 font-mono text-[13px] leading-relaxed">
        {bootLines.slice(0, count).map((line, i) => (
          <div key={i}>
            {line.prompt && <div className="text-teal">{line.prompt}</div>}
            {line.output && <div className="pl-3 text-muted">{line.output}</div>}
          </div>
        ))}
        <span
          className={`inline-block h-4 w-2 translate-y-0.5 bg-copper ${
            done ? "animate-blink" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
