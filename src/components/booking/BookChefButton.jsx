import { useState } from "react";
import { ChefHat } from "lucide-react";
import PillLink from "@/components/site/PillLink";
import BookingDialog from "./BookingDialog";

export default function BookChefButton({ variant, className = "", dialogClassName = "", children = <><ChefHat className="w-4 h-4" /> Book Chef</> }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <PillLink variant={variant} className={className} onClick={() => setOpen(true)}>{children}</PillLink>
      <BookingDialog open={open} onOpenChange={setOpen} themeClassName={dialogClassName} />
    </>
  );
}