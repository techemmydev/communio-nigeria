import { useState } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";

const base =
  "w-full rounded-xl border bg-white py-3 text-sm outline-none transition focus:ring-4";
const ok =
  "border-emerald-950/15 focus:border-emerald-700 focus:ring-emerald-700/10";
const bad = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

function Label({ id, children }) {
  return (
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-semibold text-[#123d2a]"
    >
      {children}
    </label>
  );
}

function ErrorText({ id, error }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-600">
      {error}
    </p>
  );
}

export function TextField({
  id,
  label,
  icon: Icon,
  type = "text",
  error,
  ...props
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <Label id={id}>{label}</Label>
      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-900/40"
          />
        )}
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} ${error ? bad : ok} ${Icon ? "pl-11" : "pl-4"} ${
            isPassword ? "pr-12" : "pr-4"
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-emerald-900/50 hover:text-emerald-900"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  error,
  options,
  placeholder,
  ...props
}) {
  return (
    <div>
      <Label id={id}>{label}</Label>
      <div className="relative">
        <select
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} ${error ? bad : ok} appearance-none pl-4 pr-10`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-emerald-900/50"
        />
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}
