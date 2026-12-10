import { CreditCard } from "lucide-react";

export default function PaymentStep() {
  return (
    <div className="border border-border rounded-lg p-8 text-center">
      <CreditCard className="w-7 h-7 mx-auto" />
      <span className="inline-block mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground border border-border rounded-full px-4 py-1">Coming Soon</span>
      <h3 className="text-2xl md:text-3xl leading-tight mt-4">Online Payment</h3>
      <p className="text-sm text-muted-foreground leading-7 mt-3 max-w-md mx-auto">
        Secure online payments are on the way. For now, Chef Abbie will send your invoice with the deposit and balance details.
      </p>
    </div>
  );
}