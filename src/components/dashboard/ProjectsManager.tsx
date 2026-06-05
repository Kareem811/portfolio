"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/lib/types";
import * as api from "@/lib/api";
import { Modal, Btn } from "./Modal";
import {
  Field,
  TextInput,
  LocalizedField,
  StringListField,
  LocalizedListField,
} from "./fields";

const empty: Omit<Project, "id"> = {
  slug: "",
  title: "",
  year: new Date().getFullYear(),
  category: { en: "", ar: "" },
  tech: [],
  url: "",
  featured: false,
  description: { en: "", ar: "" },
  longDescription: { en: "", ar: "" },
  highlights: [],
};

export function ProjectsManager() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Project | null>(null);
  const [draft, setDraft] = useState<Omit<Project, "id">>(empty);
  const [active, setActive] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    try {
      setItems(await api.list<Project>("projects"));
      setErr("");
    } catch {
      setErr("Could not reach json-server. Run `npm run server` (or `npm run studio`).");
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
  }
  function openEdit(p: Project) {
    setEditing(p);
    const { id, ...rest } = p;
    void id;
    setDraft(rest);
  }
  function close() {
    setDraft(empty);
    setEditing(null);
    setActive(false);
  }

  async function save() {
    setSaving(true);
    try {
      const payload = {
        ...draft,
        year: Number(draft.year) || new Date().getFullYear(),
      };
      if (editing) {
        await api.update("projects", editing.id, { ...payload, id: editing.id });
      } else {
        await api.create("projects", payload);
      }
      await load();
      close();
    } catch {
      setErr("Save failed. Is json-server running?");
    } finally {
      setSaving(false);
    }
  }

  async function del(p: Project) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    try {
      await api.remove("projects", p.id);
      await load();
    } catch {
      setErr("Delete failed.");
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Projects</h2>
          <p className="text-sm text-muted">{items.length} total</p>
        </div>
        <Btn onClick={() => { openNew(); setActive(true); }}>+ New project</Btn>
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
          {items.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background px-4 py-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate font-semibold">{p.title}</span>
                  {p.featured ? (
                    <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[10px] font-bold uppercase text-accent">
                      Featured
                    </span>
                  ) : null}
                </div>
                <div className="truncate text-xs text-muted">
                  {p.category.en} · {p.year} · {p.tech.join(", ")}
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Btn variant="ghost" onClick={() => { openEdit(p); setActive(true); }}>
                  Edit
                </Btn>
                <Btn variant="danger" onClick={() => del(p)}>
                  Delete
                </Btn>
              </div>
            </div>
          ))}
        </div>
      )}

      {active ? (
        <Modal
          title={editing ? `Edit: ${editing.title}` : "New project"}
          onClose={close}
          footer={
            <>
              <Btn variant="ghost" onClick={close}>
                Cancel
              </Btn>
              <Btn type="submit" onClick={save} disabled={saving}>
                {saving ? "Saving…" : "Save project"}
              </Btn>
            </>
          }
        >
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title">
                <TextInput value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} />
              </Field>
              <Field label="Slug" hint="URL-friendly id, e.g. my-project">
                <TextInput value={draft.slug} onChange={(v) => setDraft({ ...draft, slug: v })} />
              </Field>
              <Field label="Year">
                <TextInput
                  type="number"
                  value={draft.year}
                  onChange={(v) => setDraft({ ...draft, year: Number(v) })}
                />
              </Field>
              <Field label="Live URL (for iframe preview)" hint="Leave empty if none">
                <TextInput
                  value={draft.url}
                  onChange={(v) => setDraft({ ...draft, url: v })}
                  placeholder="https://example.vercel.app"
                />
              </Field>
            </div>

            <LocalizedField
              label="Category"
              value={draft.category}
              onChange={(v) => setDraft({ ...draft, category: v })}
            />

            <label className="flex items-center gap-2.5">
              <input
                type="checkbox"
                checked={draft.featured}
                onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span className="text-sm font-medium">
                Featured (large block + live iframe at top of Projects)
              </span>
            </label>

            <StringListField
              label="Tech stack"
              items={draft.tech}
              onChange={(v) => setDraft({ ...draft, tech: v })}
            />

            <LocalizedField
              label="Short description"
              value={draft.description}
              onChange={(v) => setDraft({ ...draft, description: v })}
              multiline
              rows={2}
            />

            <LocalizedField
              label="Long description"
              value={draft.longDescription}
              onChange={(v) => setDraft({ ...draft, longDescription: v })}
              multiline
              rows={6}
            />

            <LocalizedListField
              label="Highlights"
              items={draft.highlights}
              onChange={(v) => setDraft({ ...draft, highlights: v })}
            />
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
