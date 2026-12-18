import { formatUsd } from "@/lib/workOrder";

export default function WorkOrderSheet({ order, signatureUrl }) {
  if (!order) return null;
  const rows = [
    ["Client", order.clientName],
    ["Email", order.email],
    ["Phone", order.phone],
    ["Date", order.eventDate],
    ["Location", order.location],
  ].filter(([, value]) => value);

  return (
    <section className="border border-border rounded-lg p-5 md:p-6">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">Work order</p>
      <h3 className="text-2xl leading-tight mt-1">{order.serviceTitle}</h3>
      <dl className="mt-4 grid gap-1 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-2">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm">{order.line}</p>
      {order.unpriced ? (
        <p className="mt-1 text-sm">Expected audience: {order.guests}</p>
      ) : (
        <>
          <p className="mt-1 text-sm">{order.billedGuests} guests × {formatUsd(order.rateUsd)}</p>
          {order.billedGuests > order.guests ? (
            <p className="mt-1 text-sm text-muted-foreground">
              Head count entered: {order.guests}. Billed at the {order.minimum}-guest minimum.
            </p>
          ) : null}
        </>
      )}
      <p className="mt-2 text-sm text-muted-foreground leading-6">{order.detail}</p>
      {order.unpriced ? null : (
        <dl className="mt-4 space-y-1 text-sm">
          <div className="flex justify-between gap-4"><dt>Subtotal</dt><dd>{formatUsd(order.subtotalUsd)}</dd></div>
          <div className="flex justify-between gap-4 font-medium"><dt>Deposit due</dt><dd>{formatUsd(order.depositUsd)}</dd></div>
          <div className="flex justify-between gap-4 font-medium"><dt>Balance due</dt><dd>{formatUsd(order.balanceUsd)}</dd></div>
        </dl>
      )}
      <p className="mt-3 text-sm text-muted-foreground leading-6">{order.depositNote} {order.balanceNote}</p>
      {order.notes ? <p className="mt-3 text-sm"><span className="text-muted-foreground">Notes. </span>{order.notes}</p> : null}
      {typeof signatureUrl === "string" && signatureUrl.startsWith("data:image/png") ? (
        <img src={signatureUrl} alt={`Signature of ${order.clientName || "the client"}`} className="mt-4 h-24 rounded-md bg-white" />
      ) : null}
    </section>
  );
}
