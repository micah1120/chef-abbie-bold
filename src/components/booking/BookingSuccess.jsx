import { CheckCircle2 } from "lucide-react";
import PillLink from "@/components/site/PillLink";

export default function BookingSuccess({ name, onClose }) {
  return (
    <div className="text-center py-10">
      <CheckCircle2 className="booking-success-icon mx-auto h-12 w-12 text-sage" />
      <h3 className="text-3xl mt-5">Thank you{name ? `, ${name.split(" ")[0]}` : ""}!</h3>
      <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
        Your request is in. I'll personally reply within two days to confirm your date and begin your menu.
      </p>
      <PillLink variant="solid" data-variant="solid" className="booking-nav-btn mt-8" onClick={onClose}>
        Close
      </PillLink>
    </div>
  );
}