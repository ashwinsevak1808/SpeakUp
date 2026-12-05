"use client";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Back-to-top button on long website pages. (We are reachable by email only, so there is no chat bubble.) */
export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  if (!show) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="fixed bottom-[calc(20px+env(safe-area-inset-bottom))] right-5 z-50 grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-brand-800 shadow-md transition-colors hover:bg-brand-50">
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
