import { useState } from "react";
import { ChefHat } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import BookingForm from "./BookingForm";
import BookingSuccess from "./BookingSuccess";

export default function BookingDialog({ open, onOpenChange, themeClassName = "" }) {
  const [sentName, setSentName] = useState(null);
  const v2Booking = themeClassName.includes("v2-navy-scope");
  const dialogTheme = [themeClassName, v2Booking ? "booking-v2-theme" : ""].filter(Boolean).join(" ");

  const change = (v) => {
    onOpenChange(v);
    if (!v) setSentName(null);
  };

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent className={`w-[calc(100%-2rem)] rounded-lg max-w-2xl max-h-[85vh] overflow-y-auto ${dialogTheme}`}>
        {sentName !== null ? (
          <BookingSuccess name={sentName} onClose={() => change(false)} />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 font-heading text-3xl font-normal">
                <ChefHat className="booking-title-icon w-7 h-7 shrink-0" /> Book Chef
              </DialogTitle>
              <DialogDescription>Pick your service, day and time, and I&apos;ll be in touch to confirm.</DialogDescription>
            </DialogHeader>
            <BookingForm onSent={setSentName} />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}