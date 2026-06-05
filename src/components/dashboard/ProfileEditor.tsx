"use client";

import { useEffect, useState } from "react";
import type { Profile } from "@/lib/types";
import * as api from "@/lib/api";
import { Btn } from "./Modal";
import { Field, TextInput, LocalizedField } from "./fields";

export function ProfileEditor() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function load() {
    setLoading(true);
    try {
      setProfile(await api.getProfile<Profile>());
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

  async function save() {
    if (!profile) return;
    setSaving(true);
    setMsg("");
    try {
      await api.updateProfile(profile);
      setMsg("Saved ✓");
      setTimeout(() => setMsg(""), 2500);
    } catch {
      setErr("Save failed. Is json-server running?");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-muted">Loading…</p>;
  if (err && !profile)
    return (
      <div className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-500">
        {err}
      </div>
    );
  if (!profile) return null;

  const set = (patch: Partial<Profile>) => setProfile({ ...profile, ...patch });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Profile</h2>
        <div className="flex items-center gap-3">
          {msg ? <span className="text-sm text-accent">{msg}</span> : null}
          <Btn onClick={save} disabled={saving}>
            {saving ? "Saving…" : "Save profile"}
          </Btn>
        </div>
      </div>

      <div className="space-y-5">
        <LocalizedField label="Name" value={profile.name} onChange={(v) => set({ name: v })} />
        <LocalizedField label="Title" value={profile.title} onChange={(v) => set({ title: v })} />
        <LocalizedField
          label="Tagline"
          value={profile.tagline}
          onChange={(v) => set({ tagline: v })}
          multiline
          rows={2}
        />
        <LocalizedField
          label="Summary"
          value={profile.summary}
          onChange={(v) => set({ summary: v })}
          multiline
          rows={5}
        />
        <LocalizedField
          label="Location"
          value={profile.location}
          onChange={(v) => set({ location: v })}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email">
            <TextInput value={profile.email} onChange={(v) => set({ email: v })} />
          </Field>
          <Field label="Phone">
            <TextInput value={profile.phone} onChange={(v) => set({ phone: v })} />
          </Field>
          <Field label="GitHub URL">
            <TextInput value={profile.github} onChange={(v) => set({ github: v })} />
          </Field>
          <Field label="GitHub label">
            <TextInput value={profile.githubLabel} onChange={(v) => set({ githubLabel: v })} />
          </Field>
          <Field label="LinkedIn URL" hint="Leave empty to hide the LinkedIn links">
            <TextInput
              value={profile.linkedin}
              onChange={(v) => set({ linkedin: v })}
              placeholder="https://www.linkedin.com/in/username"
            />
          </Field>
          <Field label="LinkedIn label">
            <TextInput value={profile.linkedinLabel} onChange={(v) => set({ linkedinLabel: v })} />
          </Field>
          <Field label="Resume / CV URL" hint="Optional — shows a CV button in the hero">
            <TextInput value={profile.resumeUrl} onChange={(v) => set({ resumeUrl: v })} />
          </Field>
        </div>
      </div>
    </div>
  );
}
