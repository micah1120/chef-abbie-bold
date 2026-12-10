import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function V2BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-background/70 text-primary backdrop-blur transition-all duration-300 hover:border-primary hover:bg-background ${show ? "opacity-40 hover:opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.25} />
    </button>
  );
}