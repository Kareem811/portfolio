"use client";

import type { Localized } from "@/lib/types";
import { CloseIcon } from "../icons";

const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-ring/30";

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground/90">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string | number;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={inputCls}
    />
  );
}

export function TextArea({
  value,
  onChange,
  rows = 4,
  dir,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  dir?: "ltr" | "rtl";
  placeholder?: string;
}) {
  return (
    <textarea
      value={value}
      rows={rows}
      dir={dir}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} resize-y leading-relaxed`}
    />
  );
}

/** English + Arabic paired input (single line or multiline). */
export function LocalizedField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: Localized;
  onChange: (v: Localized) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-foreground/90">{label}</span>
      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <span className="mb-1 block text-xs font-semibold text-muted">EN</span>
          {multiline ? (
            <TextArea
              value={value.en}
              rows={rows}
              dir="ltr"
              onChange={(v) => onChange({ ...value, en: v })}
            />
          ) : (
            <TextInput value={value.en} onChange={(v) => onChange({ ...value, en: v })} />
          )}
        </div>
        <div>
          <span className="mb-1 block text-xs font-semibold text-muted">العربية</span>
          {multiline ? (
            <TextArea
              value={value.ar}
              rows={rows}
              dir="rtl"
              onChange={(v) => onChange({ ...value, ar: v })}
            />
          ) : (
            <TextInput value={value.ar} onChange={(v) => onChange({ ...value, ar: v })} />
          )}
        </div>
      </div>
    </div>
  );
}

/** Editable list of plain strings (e.g. tech tags). */
export function StringListField({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <Field label={label} hint="Press Enter or comma to add.">
      <div className="rounded-lg border border-border bg-background p-2">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {items.map((it, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 rounded-md bg-accent-soft px-2 py-1 text-xs font-medium text-accent"
            >
              {it}
              <button
                type="button"
                onClick={() => onChange(items.filter((_, idx) => idx !== i))}
                className="hover:text-red-500"
              >
                <CloseIcon width={12} height={12} />
              </button>
            </span>
          ))}
        </div>
        <input
          type="text"
          placeholder="Type and press Enter…"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              const v = e.currentTarget.value.trim().replace(/,$/, "");
              if (v) {
                onChange([...items, v]);
                e.currentTarget.value = "";
              }
            }
          }}
          className="w-full bg-transparent px-1 py-1 text-sm outline-none"
        />
      </div>
    </Field>
  );
}

/** Editable list of {en, ar} pairs (e.g. project highlights, job bullets). */
export function LocalizedListField({
  label,
  items,
  onChange,
}: {
  label: string;
  items: Localized[];
  onChange: (items: Localized[]) => void;
}) {
  return (
    <Field label={label}>
      <div className="space-y-2">
        {items.map((it, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2">
            <input
              value={it.en}
              dir="ltr"
              placeholder="EN"
              onChange={(e) => {
                const next = [...items];
                next[i] = { ...it, en: e.target.value };
                onChange(next);
              }}
              className={inputCls}
            />
            <input
              value={it.ar}
              dir="rtl"
              placeholder="العربية"
              onChange={(e) => {
                const next = [...items];
                next[i] = { ...it, ar: e.target.value };
                onChange(next);
              }}
              className={inputCls}
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="rounded-lg border border-border px-2 text-muted hover:border-red-400 hover:text-red-500"
            >
              <CloseIcon width={16} height={16} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...items, { en: "", ar: "" }])}
          className="rounded-lg border border-dashed border-border px-3 py-1.5 text-sm text-muted hover:border-accent hover:text-accent"
        >
          + Add item
        </button>
      </div>
    </Field>
  );
}

export { inputCls };
