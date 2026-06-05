"use client";

import { useEffect, useState } from "react";
import type { ExperienceItem } from "@/lib/types";
import * as api from "@/lib/api";
import { Modal, Btn } from "./Modal";
import { Field, TextInput, LocalizedField, LocalizedListField } from "./fields";

const empty: Omit<ExperienceItem, "id"> = {
  role: { en: "", ar: "" },
  company: "",
  companyAr: "",
  location: { en: "", ar: "" },
  period: "",
  periodAr: "",
  current: false,
  bullets: [],
};

export function ExperienceManager() {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ExperienceItem | null>(null);
  const [draft, setDraft] = useState<Omit<ExperienceItem, "id">>(empty);
  const [active, setActive] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    try {
      setItems(await api.list<ExperienceItem>("experience"));
      setErr("");
    } catch {
      setErr("Could not reach json-server. Run `npm run server`.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditing(null);
    setDraft(empty);
    setActive(true);
  }
  function openEdit(j: ExperienceItem) {
    setEditing(j);
    const { id, ...rest } = j;
    void id;
    setDraft(rest);
    setActive(true);
  }
  function close() {
    setActive(false);
    setEditing(null);
    setDraft(empty);
  }

  async function save() {
    setSaving(true);
    try {
      if (editing) await api.update("experience", editing.id, { ...draft, id: editing.id });
      else await api.create("experience", draft);
      await load();
      close();
    } catch {
      setErr("Save failed. Is json-server running?");
    } finally {
      setSaving(false);
    }
  }

  async function del(j: ExperienceItem) {
    if (!confirm(`Delete "${j.role.en}" at ${j.company}?`)) return;
    try {
      await api.remove("experience", j.id);
      await load();
    } catch {
      setErr("Delete failed.");
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Experience</h2>
          <p className="text-sm text-muted">{items.length} roles</p>
        </div>
        <Btn onClick={openNew}>+ New role</Btn>
      </div>

      {err ? (
        <div className="mb-4 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {err}
        </div>
      ) : null}

      {loading ? (
        <p className="text-sm text-muted">Loading…</p>
      ) : (
        <div className="space-y-2">
          {items.map((j) => (
            <div
              key={j.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background px-4 py-3"
            >
              <div className="min-w-0">
                <div className="truncate font-semibold">{j.role.en}</div>
                <div className="truncate text-xs text-muted">
                  {j.company} · {j.period}
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Btn variant="ghost" onClick={() => openEdit(j)}>
                  Edit
                </Btn>
                <Btn variant="danger" onClick={() => del(j)}>
                  Delete
                </Btn>
              </div>
            </div>
          ))}
        </div>
      )}

      {active ? (
        <Modal
          title={editing ? `Edit role` : "New role"}
          onClose={close}
          footer={
            <>
              <Btn variant="ghost" onClick={close}>
                Cancel
              </Btn>
              <Btn onClick={save} disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </Btn>
            </>
          }
        >
          <div className="space-y-5">
            <LocalizedField
              label="Role / title"
              value={draft.role}
              onChange={(v) => setDraft({ ...draft, role: v })}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Company (EN)">
                <TextInput value={draft.company} onChange={(v) => setDraft({ ...draft, company: v })} />
              </Field>
              <Field label="Company (AR)">
                <TextInput value={draft.companyAr} onChange={(v) => setDraft({ ...draft, companyAr: v })} />
              </Field>
              <Field label="Period (EN)" hint="e.g. 2024 — Present">
                <TextInput value={draft.period} onChange={(v) => setDraft({ ...draft, period: v })} />
              </Field>
              <Field label="Period (AR)" hint="مثال: 2024 — حتى الآن">
                <TextInput value={draft.periodAr} onChange={(v) => setDraft({ ...draft, periodAr: v })} />
              </Field>
            </div>
            <LocalizedField
              label="Location"
              value={draft.location}
              onChange={(v) => setDraft({ ...draft, location: v })}
            />
            <label className="flex items-center gap-2.5">
              <input
                type="checkbox"
                checked={draft.current}
                onChange={(e) => setDraft({ ...draft, current: e.target.checked })}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span className="text-sm font-medium">Current role (highlighted on timeline)</span>
            </label>
            <LocalizedListField
              label="Responsibilities / bullets"
              items={draft.bullets}
              onChange={(v) => setDraft({ ...draft, bullets: v })}
            />
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
