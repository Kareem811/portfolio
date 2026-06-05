"use client";

import { useEffect, useState } from "react";
import type { SkillGroup } from "@/lib/types";
import * as api from "@/lib/api";
import { Modal, Btn } from "./Modal";
import { LocalizedField, StringListField } from "./fields";

const empty: Omit<SkillGroup, "id"> = {
  category: { en: "", ar: "" },
  items: [],
};

export function SkillsManager() {
  const [items, setItems] = useState<SkillGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<SkillGroup | null>(null);
  const [draft, setDraft] = useState<Omit<SkillGroup, "id">>(empty);
  const [active, setActive] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    try {
      setItems(await api.list<SkillGroup>("skills"));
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
  function openEdit(g: SkillGroup) {
    setEditing(g);
    const { id, ...rest } = g;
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
      if (editing) await api.update("skills", editing.id, { ...draft, id: editing.id });
      else await api.create("skills", draft);
      await load();
      close();
    } catch {
      setErr("Save failed. Is json-server running?");
    } finally {
      setSaving(false);
    }
  }

  async function del(g: SkillGroup) {
    if (!confirm(`Delete category "${g.category.en}"?`)) return;
    try {
      await api.remove("skills", g.id);
      await load();
    } catch {
      setErr("Delete failed.");
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Skills</h2>
          <p className="text-sm text-muted">{items.length} categories</p>
        </div>
        <Btn onClick={openNew}>+ New category</Btn>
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
          {items.map((g) => (
            <div
              key={g.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background px-4 py-3"
            >
              <div className="min-w-0">
                <div className="truncate font-semibold">{g.category.en}</div>
                <div className="truncate text-xs text-muted">{g.items.join(", ")}</div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Btn variant="ghost" onClick={() => openEdit(g)}>
                  Edit
                </Btn>
                <Btn variant="danger" onClick={() => del(g)}>
                  Delete
                </Btn>
              </div>
            </div>
          ))}
        </div>
      )}

      {active ? (
        <Modal
          title={editing ? "Edit category" : "New category"}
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
              label="Category name"
              value={draft.category}
              onChange={(v) => setDraft({ ...draft, category: v })}
            />
            <StringListField
              label="Skills / items"
              items={draft.items}
              onChange={(v) => setDraft({ ...draft, items: v })}
            />
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
