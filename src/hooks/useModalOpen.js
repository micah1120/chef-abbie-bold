import { useEffect, useState } from "react";

// any Radix dialog or drawer currently on screen
const isModalOpen = () => !!document.querySelector('[role="dialog"][data-state="open"]');

export default function useModalOpen() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setOpen(isModalOpen());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-state"],
    });
    return () => observer.disconnect();
  }, []);

  return open;
}