import { useState } from "react";
import { ArrowRight } from "lucide-react";
import BookingDialog from "@/components/booking/BookingDialog";
import Reveal from "@/components/site/Reveal";

export default function V2Cta() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Reveal>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group block w-full bg-primary px-5 py-7 text-left text-primary-foreground transition-colors hover:bg-primary/90 lg:px-10 lg:py-10"
        >
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6">
            <span className="font-body text-[17vw] font-bold uppercase leading-[0.88] tracking-tight lg:text-[9vw]">
              Book Chef
            </span>
            <ArrowRight
              className="h-12 w-12 shrink-0 transition-transform duration-300 group-hover:translate-x-3 lg:h-24 lg:w-24"
              strokeWidth={2.5}
            />
          </div>
        </button>
      </Reveal>
      <BookingDialog open={open} onOpenChange={setOpen} themeClassName="v2-navy-scope" />
    </>
  );
}