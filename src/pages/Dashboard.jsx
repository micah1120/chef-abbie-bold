import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import { ChefHat, Download, Inbox, LayoutDashboard, Loader2, LogOut, Mail, Mic, Pencil, Plus, Printer, ScrollText, Send, Trash2, UtensilsCrossed } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { IMAGES } from "@/lib/images";
import { useAuth } from "@/contexts/AuthContext";
import RecordForm from "@/components/dashboard/RecordForm";
import { RECORD_FORMS, formValues, sendServiceAgreement, signedAgreementFor, writeDashboardRecord } from "@/lib/dashboardRecords";
import { getTerms } from "@/lib/agreementTerms";
import { buildWorkOrder, formatUsd } from "@/lib/workOrder";
import { downloadAgreementPdf, printAgreement } from "@/lib/agreementExport";
import { downloadWorkOrderPdf, printWorkOrder } from "@/lib/workOrderExport";
import WorkOrderSheet from "@/components/agreement/WorkOrderSheet";
import GhostTitle from "@/components/site/GhostTitle";

const SERVICE_DESKS = [
  { key: "special_appearance", path: "appearances", label: "Appearances", icon: Mic, form: "appearance", empty: "No appearance requests yet.", count: (n) => `${n} in the audience` },
  { key: "private_chef", path: "private-chef", label: "Private Chef", icon: ChefHat, form: "private_chef", empty: "No private chef dinners yet.", count: (n) => `${n} at the table` },
  { key: "catering", path: "catering", label: "Catering", icon: UtensilsCrossed, form: "catering", empty: "No catering events yet.", count: (n) => `${n} guests` },
];

const TABS = [
  { to: "/dashboard", end: true, label: "Overview", icon: LayoutDashboard },
  ...SERVICE_DESKS.map((desk) => ({ to: `/dashboard/${desk.path}`, label: desk.label, icon: desk.icon })),
  { to: "/dashboard/subscribers", label: "Subscribers", icon: Mail },
  { to: "/dashboard/contacts", label: "Contact", icon: Inbox },
  { to: "/dashboard/agreements", label: "Agreements", icon: ScrollText },
];

function when(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return format(date, "MMM d, yyyy");
}

function person(row) {
  if (row.name) return row.name;
  return [row.first_name, row.last_name].filter(Boolean).join(" ");
}

function Card({ children }) {
  return <article className="v2-surface rounded-2xl p-5">{children}</article>;
}

function Empty({ children }) {
  return (
    <Card>
      <p className="text-sm">{children}</p>
    </Card>
  );
}

function LoginScreen() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await signIn(email.trim(), password);
      navigate("/dashboard");
    } catch (err) {
      setError(err?.message || "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="v2-theme flex min-h-[100dvh] items-center justify-center bg-[hsl(0_0%_97%)] px-5">
      <form onSubmit={onSubmit} className="v2-surface w-full max-w-sm rounded-3xl px-6 py-8">
        <img src={IMAGES.chefMark} alt="" className="mb-4 h-auto w-16 max-w-full object-contain" />
        <p className="font-label text-primary">Chef Abbie</p>
        <GhostTitle as="h1" text="Dashboard" className="mt-2 font-body text-3xl font-bold uppercase tracking-tight text-primary" />
        <p className="mt-2 text-sm">Sign in to see bookings, subscribers, and contact notes.</p>
        <label className="mt-6 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Email
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-xl bg-[hsl(0_0%_97%)] px-3 py-2.5 text-sm text-foreground outline-none ring-primary focus:ring-2"
          />
        </label>
        <label className="mt-4 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-xl bg-[hsl(0_0%_97%)] px-3 py-2.5 text-sm text-foreground outline-none ring-primary focus:ring-2"
          />
        </label>
        {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Sign in
        </button>
      </form>
    </main>
  );
}

function SetupScreen() {
  return (
    <main className="v2-theme flex min-h-[100dvh] items-center justify-center bg-[hsl(0_0%_97%)] px-5">
      <div className="v2-surface w-full max-w-lg rounded-3xl px-6 py-8">
        <h1 className="font-body text-3xl font-bold uppercase tracking-tight text-primary">Supabase first</h1>
        <p className="mt-3 text-sm leading-relaxed">
          The dashboard signs in through Supabase and reads bookings, subscribers, and contact submissions from that database.
          Add the project URL and anon key, then run <span className="text-foreground">supabase/migrations/001_chef_abbie_forms.sql</span> in the Supabase SQL editor.
        </p>
      </div>
    </main>
  );
}

function NavTip({ label }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-[calc(100%+0.7rem)] top-1/2 z-30 -translate-y-1/2 whitespace-nowrap rounded-lg bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground opacity-0 shadow-[0_8px_24px_rgb(10_22_40/0.16)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {label}
    </span>
  );
}

function SideNav({ onSignOut }) {
  const itemClass = (active) =>
    `group relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
      active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary hover:text-primary-foreground"
    }`;

  return (
    <nav className="relative z-30 flex w-[72px] shrink-0 flex-col items-center justify-between overflow-visible border-r border-transparent bg-background py-4 shadow-[4px_0_24px_rgb(10_22_40/0.06)]">
      <div className="flex flex-col items-center gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              aria-label={tab.label}
              className={({ isActive }) => itemClass(isActive)}
            >
              <Icon className="h-5 w-5" strokeWidth={1.85} />
              <NavTip label={tab.label} />
            </NavLink>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Sign out"
        onClick={onSignOut}
        className={itemClass(false)}
      >
        <LogOut className="h-5 w-5" strokeWidth={1.85} />
        <NavTip label="Sign out" />
      </button>
    </nav>
  );
}

function Overview({ data }) {
  const stats = [
    ...SERVICE_DESKS.map((desk) => ({
      label: desk.label,
      value: data.bookings.filter((row) => row.service === desk.key).length,
    })),
    { label: "Subscribers", value: data.signups.length },
    { label: "Contact notes", value: data.contacts.length },
    { label: "Agreements", value: data.agreements.length },
  ];
  const latest = [
    ...data.bookings.slice(0, 3).map((row) => ({
      id: row.id,
      kind: SERVICE_DESKS.find((desk) => desk.key === row.service)?.label || "Booking",
      title: person(row) || "Guest",
      meta: when(row.created_at),
    })),
    ...data.contacts.slice(0, 3).map((row) => ({
      id: `contact-${row.id}`,
      kind: "Contact note",
      title: row.name,
      meta: when(row.created_at),
    })),
  ].slice(0, 4);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <p className="text-xs uppercase tracking-[0.18em]">{stat.label}</p>
            <p className="mt-2 font-body text-4xl font-bold text-primary">{stat.value}</p>
          </Card>
        ))}
      </div>
      {latest.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {latest.map((item) => (
            <Card key={item.id}>
              <p className="text-xs uppercase tracking-[0.18em]">{item.kind}</p>
              <p className="mt-2 font-medium text-primary">{item.title}</p>
              <p className="mt-1 text-sm">{item.meta}</p>
            </Card>
          ))}
        </div>
      ) : (
        <Empty>Nothing has come in yet.</Empty>
      )}
    </div>
  );
}

function RowActions({ onEdit, onDelete, viewTo }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {viewTo ? (
        <Link to={viewTo} className="inline-flex items-center rounded-full bg-primary px-3 py-1.5 text-xs text-primary-foreground">
          View
        </Link>
      ) : null}
      <button type="button" onClick={onEdit} className="inline-flex items-center gap-1 rounded-full border border-primary px-3 py-1.5 text-xs text-primary">
        <Pencil className="h-3.5 w-3.5" /> Edit
      </button>
      <button type="button" onClick={onDelete} className="inline-flex items-center gap-1 rounded-full border border-destructive px-3 py-1.5 text-xs text-destructive">
        <Trash2 className="h-3.5 w-3.5" /> Delete
      </button>
    </div>
  );
}

function Collection({ table, editorKey = "", form: formOverride, editor, setEditor, onSave, children }) {
  const form = formOverride || RECORD_FORMS[table];
  const open = editor?.table === table && (editor?.key || "") === editorKey;
  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => setEditor({ table, key: editorKey })}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> New {form.title.toLowerCase()}
        </button>
      </div>
      {open ? (
        <RecordForm
          key={editor.row?.id || "new"}
          title={editor.row ? `Edit ${form.title}` : `New ${form.title}`}
          fields={form.fields}
          initial={formValues(table, editor.row)}
          onSubmit={onSave}
          onCancel={() => setEditor(null)}
        />
      ) : null}
      {children}
    </div>
  );
}

function SendAgreement({ session, row }) {
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");

  async function send() {
    setSending(true);
    setError("");
    try {
      const result = await sendServiceAgreement(session, row.id);
      setSentTo(result.email || row.email);
    } catch (err) {
      setError(err?.message || "The agreement email could not be sent.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={send}
        disabled={sending || !row.email}
        className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs text-primary-foreground disabled:opacity-60"
      >
        {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
        {sentTo ? "Send agreement again" : "Send agreement"}
      </button>
      {sentTo ? <p className="mt-2 text-xs">Sent to {sentTo}</p> : null}
      {error ? <p className="mt-2 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

function ServiceDesk({ desk, data, session, editor, setEditor, onSave, onDelete }) {
  const rows = data.bookings.filter((row) => row.service === desk.key);
  const party = (row) => {
    const details = bookingParty(row);
    const count = details.guests ? desk.count(details.guests) : "";
    return [count, details.city].filter(Boolean).join(" · ");
  };
  return (
    <Collection
      table="booking_requests"
      editorKey={desk.key}
      form={RECORD_FORMS[desk.form]}
      editor={editor}
      setEditor={setEditor}
      onSave={(values) => onSave({ ...values, service: desk.key })}
    >
      {!rows.length ? <Empty>{desk.empty}</Empty> : (
        <div className="grid gap-4 md:grid-cols-2">
          {rows.map((row) => {
            const details = bookingParty(row);
            return (
              <Card key={row.id}>
                <p className="font-medium text-primary">{person(row) || "Guest"}</p>
                <p className="mt-1 text-sm">{row.status || "new"} · {when(row.event_date)} {row.event_time ? String(row.event_time).slice(0, 5) : ""}</p>
                {party(row) ? <p className="mt-1 text-sm">{party(row)}</p> : null}
                <p className="mt-2 text-sm">{row.email}</p>
                {row.phone ? <p className="text-sm">{row.phone}</p> : null}
                {details.notes ? <p className="mt-2 text-sm">{details.notes}</p> : null}
                <SignedBooking signed={signedAgreementFor(row, data.agreements)} />
                {signedAgreementFor(row, data.agreements) ? null : <SendAgreement session={session} row={row} />}
                <RowActions onEdit={() => setEditor({ table: "booking_requests", key: desk.key, row })} onDelete={() => onDelete("booking_requests", row)} />
              </Card>
            );
          })}
        </div>
      )}
    </Collection>
  );
}

function Subscribers({ data, editor, setEditor, onSave, onDelete }) {
  return (
    <Collection table="newsletter_signups" editor={editor} setEditor={setEditor} onSave={onSave}>
      {!data.signups.length ? <Empty>No subscribers yet.</Empty> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.signups.map((row) => (
            <Card key={row.id}>
              <p className="font-medium text-primary">{row.email}</p>
              <p className="mt-1 text-sm">{when(row.created_at)}</p>
              <RowActions onEdit={() => setEditor({ table: "newsletter_signups", row })} onDelete={() => onDelete("newsletter_signups", row)} />
            </Card>
          ))}
        </div>
      )}
    </Collection>
  );
}

function agreementRecord(row) {
  return {
    id: row.id,
    client_name: row.signer_name,
    email: row.signer_email,
    phone: row.phone,
    event_date: row.event_date,
    guest_count: row.guest_count,
    location: row.location,
    notes: row.notes,
    signature_name: row.signer_name,
    signature_data_url: row.signature_data_url,
    signed_at: row.signed_at,
  };
}

function agreementOrder(row) {
  const order = buildWorkOrder({
    id: row.id,
    service: row.service,
    menu_style: row.tier && row.tier !== "small" ? row.tier : "",
    guest_count: row.guest_count,
    subtotal_usd: row.service_subtotal_usd,
    deposit_usd: row.deposit_usd,
    client_name: row.signer_name,
    email: row.signer_email,
    phone: row.phone,
    event_date: row.event_date,
    location: row.location,
    notes: row.notes,
    signature_name: row.signer_name,
    signed_at: row.signed_at,
  });
  return order ? { ...order, signatureDataUrl: row.signature_data_url } : null;
}

function bookingParty(row) {
  const guests = /^\d+$/.test(String(row.party_size || "")) ? String(row.party_size) : "";
  const city = String(row.notes || "").match(/^City: ([^\n]*)/)?.[1]?.trim() || "";
  return { guests, city, notes: String(row.notes || "").replace(/^City: [^\n]*\n?/, "") };
}

function SignedBooking({ signed }) {
  if (!signed) return null;
  const order = agreementOrder(signed);
  const terms = getTerms(signed.service);
  const record = agreementRecord(signed);
  return (
    <div className="mt-3 space-y-2">
      <p className="text-xs uppercase tracking-[0.16em] text-primary">Agreement signed</p>
      <div className="flex flex-wrap gap-2">
        <Link to={`/dashboard/agreements/${signed.id}`} className="inline-flex items-center rounded-full bg-primary px-3 py-1.5 text-xs text-primary-foreground">
          View
        </Link>
        {order ? (
          <button type="button" onClick={() => printWorkOrder(order)} className="inline-flex items-center gap-1 rounded-full border border-primary px-3 py-1.5 text-xs text-primary">
            <Printer className="h-3.5 w-3.5" /> Print
          </button>
        ) : null}
        {terms ? (
          <button type="button" onClick={() => printAgreement(terms, record)} className="inline-flex items-center gap-1 rounded-full border border-primary px-3 py-1.5 text-xs text-primary">
            <Printer className="h-3.5 w-3.5" /> Print agreement
          </button>
        ) : null}
      </div>
    </div>
  );
}

function AgreementDetail({ row, onEdit, onDelete }) {
  const navigate = useNavigate();
  if (!row) return <Empty>That agreement is not in this list.</Empty>;
  const order = agreementOrder(row);
  const terms = getTerms(row.service);
  const record = agreementRecord(row);
  return (
    <div className="max-w-2xl space-y-4">
      <Link to="/dashboard/agreements" className="text-sm text-primary">All agreements</Link>
      {order ? <WorkOrderSheet order={order} signatureUrl={row.signature_data_url} /> : (
        <Card>
          <p className="font-medium text-primary">{row.signer_name}</p>
          <p className="mt-1 text-sm">{row.signer_email}</p>
          {typeof row.signature_data_url === "string" && row.signature_data_url.startsWith("data:image") ? (
            <img src={row.signature_data_url} alt={`Signature of ${row.signer_name}`} className="mt-4 h-24 rounded-md bg-white" />
          ) : null}
        </Card>
      )}
      <div className="flex flex-wrap gap-3">
        {order ? (
          <button type="button" onClick={() => downloadWorkOrderPdf(order)} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">
            <Download className="h-4 w-4" /> Work order
          </button>
        ) : null}
        {order ? (
          <button type="button" onClick={() => printWorkOrder(order)} className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm text-primary">
            <Printer className="h-4 w-4" /> Print
          </button>
        ) : null}
        {terms ? (
          <button type="button" onClick={() => downloadAgreementPdf(record, terms)} className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm text-primary">
            <Download className="h-4 w-4" /> Agreement
          </button>
        ) : null}
        {terms ? (
          <button type="button" onClick={() => printAgreement(terms, record)} className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm text-primary">
            <Printer className="h-4 w-4" /> Print agreement
          </button>
        ) : null}
        <button type="button" onClick={() => onEdit(row)} className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm text-primary">
          <Pencil className="h-4 w-4" /> Edit
        </button>
        <button
          type="button"
          onClick={async () => {
            if (await onDelete("signed_agreements", row)) navigate("/dashboard/agreements");
          }}
          className="inline-flex items-center gap-2 rounded-full border border-destructive px-4 py-2 text-sm text-destructive"
        >
          <Trash2 className="h-4 w-4" /> Delete
        </button>
      </div>
    </div>
  );
}

function Agreements({ data, editor, setEditor, onSave, onDelete }) {
  const { agreementId } = useParams();
  if (agreementId) {
    const row = data.agreements.find((item) => item.id === agreementId);
    const editing = editor?.table === "signed_agreements" && editor.row?.id === agreementId;
    return (
      <div>
        {editing ? (
          <RecordForm
            key={agreementId}
            title="Edit Agreement"
            fields={RECORD_FORMS.signed_agreements.fields}
            initial={formValues("signed_agreements", row)}
            onSubmit={onSave}
            onCancel={() => setEditor(null)}
          />
        ) : null}
        <AgreementDetail row={row} onEdit={(item) => setEditor({ table: "signed_agreements", row: item })} onDelete={onDelete} />
      </div>
    );
  }
  return (
    <Collection table="signed_agreements" editor={editor} setEditor={setEditor} onSave={onSave}>
      {!data.agreements.length ? <Empty>No signed agreements yet.</Empty> : (
        <div className="grid gap-4 md:grid-cols-2">
          {data.agreements.map((row) => (
            <Card key={row.id}>
              <Link to={`/dashboard/agreements/${row.id}`} className="font-medium text-primary underline-offset-4 hover:underline">{row.signer_name}</Link>
              <p className="mt-1 text-sm">{row.service || "Agreement"} · {when(row.event_date || row.signed_at)}</p>
              <p className="mt-2 text-sm">{row.signer_email}</p>
              {row.service_subtotal_usd ? <p className="mt-2 text-sm">{formatUsd(row.service_subtotal_usd)} · deposit {formatUsd(row.deposit_usd)}</p> : null}
              <SignedBooking signed={row} />
              <RowActions onEdit={() => setEditor({ table: "signed_agreements", row })} onDelete={() => onDelete("signed_agreements", row)} />
            </Card>
          ))}
        </div>
      )}
    </Collection>
  );
}

function Contacts({ data, editor, setEditor, onSave, onDelete }) {
  return (
    <Collection table="contact_submissions" editor={editor} setEditor={setEditor} onSave={onSave}>
      {!data.contacts.length ? <Empty>No contact submissions yet.</Empty> : (
        <div className="grid gap-4 lg:grid-cols-2">
          {data.contacts.map((row) => (
            <Card key={row.id}>
              <p className="font-medium text-primary">{row.name}</p>
              <p className="mt-1 text-sm">{row.email}{row.phone ? ` · ${row.phone}` : ""}</p>
              {row.services ? <p className="mt-2 text-sm">{row.services}</p> : null}
              <p className="mt-2 text-sm">{row.message}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.16em]">{when(row.created_at)}</p>
              <RowActions onEdit={() => setEditor({ table: "contact_submissions", row })} onDelete={() => onDelete("contact_submissions", row)} />
            </Card>
          ))}
        </div>
      )}
    </Collection>
  );
}

export function dashboardTitle(pathname) {
  const tab = TABS.find((item) => (item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`)));
  return tab?.label || "Overview";
}

function Workspace({ session, onSignOut }) {
  const { pathname } = useLocation();
  const title = dashboardTitle(pathname);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [editor, setEditor] = useState(null);
  const [revision, setRevision] = useState(0);

  async function saveRecord(values) {
    await writeDashboardRecord(session, {
      action: editor?.row ? "update" : "create",
      table: editor.table,
      id: editor.row?.id,
      values,
    });
    setEditor(null);
    setRevision((current) => current + 1);
  }

  async function removeRecord(table, row) {
    const label = row.signer_name || row.name || row.email || "this record";
    if (!window.confirm(`Delete ${label}?`)) return false;
    setError("");
    try {
      await writeDashboardRecord(session, { action: "delete", table, id: row.id });
      setEditor(null);
      setRevision((current) => current + 1);
      return true;
    } catch (err) {
      setError(err.message || "This record was not deleted.");
      return false;
    }
  }

  useEffect(() => {
    let cancelled = false;
    setError("");
    if (!supabase) {
      setError("Supabase is not configured.");
      return undefined;
    }
    const columns = {
      bookings: "id, service, event_date, event_time, name, first_name, last_name, email, phone, notes, party_size, status, created_at",
      contacts: "id, name, email, phone, message, services, event_date, guest_count, location, created_at",
      signups: "id, email, created_at",
      agreements: "id, booking_request_id, service, tier, signer_name, signer_email, phone, event_date, guest_count, location, notes, service_subtotal_usd, deposit_usd, deposit_status, signature_data_url, signed_at, created_at",
    };
    Promise.all([
      supabase.from("booking_requests").select(columns.bookings).order("created_at", { ascending: false }).limit(250),
      supabase.from("contact_submissions").select(columns.contacts).order("created_at", { ascending: false }).limit(250),
      supabase.from("newsletter_signups").select(columns.signups).order("created_at", { ascending: false }).limit(250),
      supabase.from("signed_agreements").select(columns.agreements).order("signed_at", { ascending: false }).limit(250),
    ])
      .then(([bookings, contacts, signups, agreements]) => {
        if (cancelled) return;
        const failed = [bookings, contacts, signups, agreements].find((result) => result.error);
        if (failed?.error) {
          const blocked = failed.error.code === "42501" || /permission denied/i.test(failed.error.message || "");
          setError(
            blocked
              ? "The database is blocking this read. Run supabase/migrations/002_dashboard_read.sql in the Supabase SQL editor, then refresh."
              : failed.error.message || "Could not load the dashboard",
          );
          return;
        }
        setData({
          bookings: bookings.data ?? [],
          contacts: contacts.data ?? [],
          signups: signups.data ?? [],
          agreements: agreements.data ?? [],
        });
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Could not load the dashboard");
      });
    return () => {
      cancelled = true;
    };
  }, [session.access_token, revision]);

  return (
    <div className="v2-theme flex min-h-[100dvh] bg-[hsl(0_0%_97%)] text-foreground">
      <SideNav onSignOut={onSignOut} />
      <main className="min-w-0 flex-1 px-5 py-8 lg:px-10">
        <GhostTitle key={title} as="h1" text={title} className="font-body text-3xl font-bold uppercase tracking-tight text-primary" />
        {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
        {!data && !error ? (
          <p className="mt-6 flex items-center gap-2 text-sm"><Loader2 className="h-4 w-4 animate-spin" /> Loading records</p>
        ) : null}
        {data ? (
          <div className="mt-6">
            <Routes>
              <Route index element={<Overview data={data} />} />
              <Route path="bookings" element={<Navigate to="/dashboard/private-chef" replace />} />
              {SERVICE_DESKS.map((desk) => (
                <Route
                  key={desk.key}
                  path={desk.path}
                  element={<ServiceDesk desk={desk} data={data} session={session} editor={editor} setEditor={setEditor} onSave={saveRecord} onDelete={removeRecord} />}
                />
              ))}
              <Route path="subscribers" element={<Subscribers data={data} editor={editor} setEditor={setEditor} onSave={saveRecord} onDelete={removeRecord} />} />
              <Route path="contacts" element={<Contacts data={data} editor={editor} setEditor={setEditor} onSave={saveRecord} onDelete={removeRecord} />} />
              <Route path="agreements/:agreementId?" element={<Agreements data={data} editor={editor} setEditor={setEditor} onSave={saveRecord} onDelete={removeRecord} />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default function Dashboard() {
  const { session, loading, signOut } = useAuth();
  const { pathname } = useLocation();

  if (!isSupabaseConfigured) return <SetupScreen />;
  if (loading) {
    return (
      <main className="v2-theme flex min-h-[100dvh] items-center justify-center bg-[hsl(0_0%_97%)]">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </main>
    );
  }
  if (!session) return <LoginScreen />;
  if (pathname === "/login") return <Navigate to="/dashboard" replace />;
  return <Workspace session={session} onSignOut={signOut} />;
}
