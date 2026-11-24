import { useId } from "react";

export function Field({ label, error, as: Tag = "input", children, className = "", ...props }) {
  const id = useId();
  const base = Tag === "textarea" ? "textarea" : Tag === "select" ? "select" : "input";
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold">
        {label}
      </label>
      <Tag
        id={id}
        className={`${base} w-full bg-white ${error ? "border-[#a8442b]" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        {children}
      </Tag>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-[#a8442b]">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormError({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-md bg-[#f8e6e0] px-3 py-2.5 text-sm text-[#8a3520]">
      {children}
    </p>
  );
}

export function SubmitButton({ busy, children, className = "" }) {
  return (
    <button type="submit" disabled={busy} className={`btn btn-neutral ${className}`}>
      {busy && <span className="loading loading-spinner loading-sm" />}
      {children}
    </button>
  );
}

export function Spinner() {
  return (
    <div className="grid min-h-48 place-items-center" role="status" aria-label="Loading">
      <span className="loading loading-spinner loading-lg text-[#8ca234]" />
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="rounded-md border border-dashed border-[#cfd3c6] px-6 py-12 text-center">
      <h3 className="font-[Manrope,sans-serif] text-lg font-bold">{title}</h3>
      <div className="mt-2 text-sm text-[#686e65]">{children}</div>
    </div>
  );
}

/** Shows the loading and error states of useFetch, then its content. */
export function Loaded({ state, children }) {
  if (state.error) {
    return (
      <EmptyState title="That didn’t load.">
        <p>{state.error.message}</p>
        <button className="btn btn-neutral btn-sm mt-4" onClick={state.reload}>
          Try again
        </button>
      </EmptyState>
    );
  }
  return state.data ? children(state.data) : <Spinner />;
}

export function PageHeading({ title, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <h1 className="font-[Manrope,sans-serif] text-3xl font-bold tracking-[-0.05em]">{title}</h1>
      {children}
    </div>
  );
}

const STATUS_COLORS = {
  pending: "bg-[#f5ecc8] text-[#6b5610]",
  approved: "bg-[#e6f0bd] text-[#4c5c12]",
  active: "bg-[#d6f05a] text-[#17211a]",
  completed: "bg-[#e1e6dc] text-[#3d473b]",
  rejected: "bg-[#f8e6e0] text-[#8a3520]",
  cancelled: "bg-[#ebebe6] text-[#62675f]",
};
export function StatusBadge({ status }) {
  return (
    <span className={`rounded-sm px-2 py-1 text-[11px] font-bold capitalize ${STATUS_COLORS[status]}`}>{status}</span>
  );
}

export function Rating({ average, count }) {
  if (!count) return <span>New</span>;
  return (
    <span>
      ★ <b>{average.toFixed(1)}</b> ({count})
    </span>
  );
}
