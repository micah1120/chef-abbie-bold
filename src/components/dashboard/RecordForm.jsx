import { useState } from "react";
import { Loader2 } from "lucide-react";

const inputClass = "mt-2 w-full rounded-xl bg-[hsl(0_0%_97%)] px-3 py-2.5 text-sm text-foreground outline-none ring-primary focus:ring-2";

function Field({ field, value, onChange }) {
  const common = {
    id: field.name,
    required: field.required,
    value: value ?? "",
    onChange: (event) => onChange(field.name, event.target.value),
    className: inputClass,
  };
  return (
    <label className="block text-xs uppercase tracking-[0.16em] text-muted-foreground" htmlFor={field.name}>
      {field.label}
      {field.type === "textarea" ? (
        <textarea {...common} rows={3} />
      ) : field.type === "select" ? (
        <select {...common}>
          <option value="">Choose</option>
          {field.options.map((option) => (
            <option key={option} value={option}>{option.replaceAll("_", " ")}</option>
          ))}
        </select>
      ) : (
        <input {...common} type={field.type || "text"} min={field.type === "number" ? "0" : undefined} />
      )}
    </label>
  );
}

export default function RecordForm({ title, fields, initial, onSubmit, onCancel }) {
  const [values, setValues] = useState(initial || {});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err?.message || "This change was not saved.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="v2-surface mb-4 rounded-2xl p-5">
      <h2 className="font-body text-2xl font-bold uppercase tracking-tight text-primary">{title}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : undefined}>
            <Field
              field={field}
              value={values[field.name]}
              onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
            />
          </div>
        ))}
      </div>
      {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
      <div className="mt-5 flex gap-3">
        <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Save
        </button>
        <button type="button" onClick={onCancel} disabled={busy} className="rounded-full border border-primary px-4 py-2 text-sm text-primary disabled:opacity-60">
          Cancel
        </button>
      </div>
    </form>
  );
}
