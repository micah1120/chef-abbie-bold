import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import { CalendarDays, Download, Inbox, LayoutDashboard, Loader2, LogOut, Mail, Printer, ScrollText } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { getTerms } from "@/lib/agreementTerms";
import { buildWorkOrder, formatUsd } from "@/lib/workOrder";
import { downloadAgreementPdf, printAgreement } from "@/lib/agreementExport";
import { downloadWorkOrderPdf, printWorkOrder } from "@/lib/workOrderExport";
import WorkOrderSheet from "@/components/agreement/WorkOrderSheet";

const TABS = [
  { to: "/dashboard", end: true, label: "Overview", icon: LayoutDashboard },
  { to: "/dashboard/bookings", label: "Bookings", icon: CalendarDays },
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
        <p className="font-label text-primary">Chef Abbie</p>
        <h1 className="mt-2 font-body text-3xl font-bold uppercase tracking-tight text-primary">Dashboard</h1>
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

function SideNav({ onSignOut }) {
  return (
    <nav className="flex w-[72px] shrink-0 flex-col items-center justify-between border-r border-transparent bg-background py-4 shadow-[4px_0_24px_rgb(10_22_40/0.06)]">
      <div className="flex flex-col items-center gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              aria-label={tab.label}
              title={tab.label}
              className={({ isActive }) =>
                `flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                }`
              }
            >
              <Icon className="h-5 w-5" strokeWidth={1.85} />
            </NavLink>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Sign out"
        title="Sign out"
        onClick={onSignOut}
        className="flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        <LogOut className="h-5 w-5" strokeWidth={1.85} />
      </button>
    </nav>
  );
}

function Overview({ data }) {
  const stats = [
    { label: "Bookings", value: data.bookings.length },
    { label: "Subscribers", value: data.signups.length },
    { label: "Contact notes", value: data.contacts.length },
    { label: "Agreements", value: data.agreements.length },
  ];
  const latest = [
    ...data.bookings.slice(0, 3).map((row) => ({ id: row.id, title: person(row) || "Booking", meta: when(row.created_at) })),
    ...data.contacts.slice(0, 3).map((row) => ({ id: row.id, title: row.name, meta: when(row.created_at) })),
  ].slice(0, 4);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
              <p className="font-medium text-primary">{item.title}</p>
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

function Bookings({ data }) {
  if (!data.bookings.length) return <Empty>No booking requests yet.</Empty>;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {data.bookings.map((row) => (
        <Card key={row.id}>
          <p className="font-medium text-primary">{person(row) || "Guest"}</p>
          <p className="mt-1 text-sm">{row.service || "Booking"} · {when(row.event_date)} {row.event_time ? String(row.event_time).slice(0, 5) : ""}</p>
          <p className="mt-2 text-sm">{row.email}</p>
          {row.phone ? <p className="text-sm">{row.phone}</p> : null}
          {row.notes ? <p className="mt-2 text-sm">{row.notes}</p> : null}
        </Card>
      ))}
    </div>
  );
}

function Subscribers({ data }) {
  if (!data.signups.length) return <Empty>No subscribers yet.</Empty>;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.signups.map((row) => (
        <Card key={row.id}>
          <p className="font-medium text-primary">{row.email}</p>
          <p className="mt-1 text-sm">{when(row.created_at)}</p>
        </Card>
      ))}
    </div>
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

function AgreementDetail({ row }) {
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
      </div>
    </div>
  );
}

function Agreements({ data }) {
  const { agreementId } = useParams();
  if (agreementId) {
    return <AgreementDetail row={data.agreements.find((item) => item.id === agreementId)} />;
  }
  if (!data.agreements.length) return <Empty>No signed agreements yet.</Empty>;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {data.agreements.map((row) => (
        <Link key={row.id} to={`/dashboard/agreements/${row.id}`} className="v2-surface block rounded-2xl p-5">
          <p className="font-medium text-primary">{row.signer_name}</p>
          <p className="mt-1 text-sm">{row.service || "Agreement"} · {when(row.event_date || row.signed_at)}</p>
          <p className="mt-2 text-sm">{row.signer_email}</p>
          {row.service_subtotal_usd ? <p className="mt-2 text-sm">{formatUsd(row.service_subtotal_usd)} · deposit {formatUsd(row.deposit_usd)}</p> : null}
        </Link>
      ))}
    </div>
  );
}

function Contacts({ data }) {
  if (!data.contacts.length) return <Empty>No contact submissions yet.</Empty>;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {data.contacts.map((row) => (
        <Card key={row.id}>
          <p className="font-medium text-primary">{row.name}</p>
          <p className="mt-1 text-sm">{row.email}{row.phone ? ` · ${row.phone}` : ""}</p>
          {row.services ? <p className="mt-2 text-sm">{row.services}</p> : null}
          <p className="mt-2 text-sm">{row.message}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.16em]">{when(row.created_at)}</p>
        </Card>
      ))}
    </div>
  );
}

function Workspace({ session, onSignOut }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setError("");
    if (!supabase) {
      setError("Supabase is not configured.");
      return undefined;
    }
    const columns = {
      bookings: "id, service, event_date, event_time, name, first_name, last_name, email, phone, notes, status, created_at",
      contacts: "id, name, email, phone, message, services, event_date, guest_count, location, created_at",
      signups: "id, email, created_at",
      agreements: "id, service, tier, signer_name, signer_email, phone, event_date, guest_count, location, notes, service_subtotal_usd, deposit_usd, deposit_status, signature_data_url, signed_at, created_at",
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
  }, [session.access_token]);

  return (
    <div className="v2-theme flex min-h-[100dvh] bg-[hsl(0_0%_97%)] text-foreground">
      <SideNav onSignOut={onSignOut} />
      <main className="min-w-0 flex-1 px-5 py-8 lg:px-10">
        <h1 className="font-body text-3xl font-bold uppercase tracking-tight text-primary">Dashboard</h1>
        {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
        {!data && !error ? (
          <p className="mt-6 flex items-center gap-2 text-sm"><Loader2 className="h-4 w-4 animate-spin" /> Loading records</p>
        ) : null}
        {data ? (
          <div className="mt-6">
            <Routes>
              <Route index element={<Overview data={data} />} />
              <Route path="bookings" element={<Bookings data={data} />} />
              <Route path="subscribers" element={<Subscribers data={data} />} />
              <Route path="contacts" element={<Contacts data={data} />} />
              <Route path="agreements/:agreementId?" element={<Agreements data={data} />} />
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
