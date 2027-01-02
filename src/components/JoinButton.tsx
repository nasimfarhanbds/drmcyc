import { useEffect, useState } from "react";

import { JOIN_URL } from "@/lib/site-data";

export function JoinButton({ className = "" }: { className?: string }) {
  const [soon, setSoon] = useState(false);
  const style = `gradient-action inline-flex shrink-0 items-center justify-center rounded-lg px-4 py-2 text-sm font-bold whitespace-nowrap text-white ${className}`;

  useEffect(() => {
    if (!soon) return;
    const timer = window.setTimeout(() => setSoon(false), 2000);
    return () => window.clearTimeout(timer);
  }, [soon]);

  if (JOIN_URL) {
    return (
      <a href={JOIN_URL} target="_blank" rel="noreferrer" className={style}>
        Join Us
      </a>
    );
  }

  return (
    <button type="button" onClick={() => setSoon(true)} className={style}>
      <span aria-live="polite">{soon ? "Coming Soon" : "Join Us"}</span>
    </button>
  );
}
