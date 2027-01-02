import { useEffect, useState } from "react";

export function Footer() {
  // starts with the build year, then follows the visitor's clock
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-7 text-center text-xs text-muted-foreground sm:px-8">
        © {year} DRMC Youth Club. All rights reserved.
      </div>
    </footer>
  );
}
