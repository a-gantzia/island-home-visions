import { useCallback, useEffect, useRef, useState } from "react";
import { Check, MessageSquarePlus, X } from "lucide-react";

import { FEEDBACK, FEEDBACK_SECTIONS } from "@/lib/feedback";

/*
 * Figma-style comments for the private /sxolia/ copy of the site.
 * Comment mode: tap anything on the page and a pin drops there with a note.
 * Notes go to a Google Form; everyone's pins are read back from the
 * form's Sheet, published as CSV, and drawn in place.
 */

type Pin = {
  id: string;
  sel: string;
  px: number;
  py: number;
  label: string;
  comment: string;
  name: string;
  when: string;
  done: boolean;
};

type Draft = { sel: string; px: number; py: number; label: string };

const LOCAL = "katoikia-pins";
const UI = "[data-feedback-ui]";

function selectorFor(el: Element): string {
  const parts: string[] = [];
  let node: Element | null = el;
  while (node && node !== document.body) {
    if (node.id) {
      parts.unshift(`#${CSS.escape(node.id)}`);
      break;
    }
    const parent: Element | null = node.parentElement;
    if (!parent) break;
    const tag = node.tagName.toLowerCase();
    const same = Array.from(parent.children).filter((child) => child.tagName === node!.tagName);
    parts.unshift(same.length > 1 ? `${tag}:nth-of-type(${same.indexOf(node) + 1})` : tag);
    node = parent;
  }
  return parts.join(" > ");
}

function labelFor(el: Element): string {
  const section = el.closest("section[id]");
  const where = section ? (FEEDBACK_SECTIONS[section.id] ?? section.id) : "Σελίδα";
  const text =
    el.getAttribute("aria-label") ||
    el.getAttribute("alt") ||
    (el.textContent ?? "").replace(/\s+/g, " ").trim();
  const short = text.length > 60 ? `${text.slice(0, 57)}…` : text;
  return short ? `${where}: ${short}` : where;
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function pinsFromCsv(text: string): Pin[] {
  const [header, ...rows] = parseCsv(text);
  if (!header) return [];
  const col = (name: string) => header.findIndex((h) => h.trim() === name);
  const [cWhen, cLabel, cComment, cName, cPlace] = [
    0,
    col("Ενότητα"),
    col("Σχόλιο"),
    col("Όνομα"),
    col("Θέση"),
  ];
  const pins: Pin[] = [];
  const done = new Set<string>();
  for (const r of rows) {
    let place: { type?: string; id?: string; ref?: string; sel?: string; px?: number; py?: number };
    try {
      place = JSON.parse(r[cPlace] ?? "");
    } catch {
      continue;
    }
    if (place.type === "done" && place.ref) done.add(place.ref);
    else if (place.type === "pin" && place.id && place.sel)
      pins.push({
        id: place.id,
        sel: place.sel,
        px: place.px ?? 0.5,
        py: place.py ?? 0.5,
        label: r[cLabel] ?? "",
        comment: r[cComment] ?? "",
        name: r[cName] ?? "",
        when: r[cWhen] ?? "",
        done: false,
      });
  }
  return pins.map((pin) => ({ ...pin, done: done.has(pin.id) }));
}

async function send(values: { label: string; comment: string; name: string; place: object }) {
  const body = new URLSearchParams();
  body.set(FEEDBACK.fields.label, values.label);
  body.set(FEEDBACK.fields.comment, values.comment);
  body.set(FEEDBACK.fields.name, values.name);
  body.set(FEEDBACK.fields.place, JSON.stringify(values.place));
  await fetch(FEEDBACK.formAction, { method: "POST", mode: "no-cors", body });
}

function readLocal(): { pins: Pin[]; done: string[] } {
  try {
    return JSON.parse(localStorage.getItem(LOCAL) ?? "") as { pins: Pin[]; done: string[] };
  } catch {
    return { pins: [], done: [] };
  }
}

export function FeedbackLayer() {
  const [pins, setPins] = useState<Pin[]>([]);
  const [mode, setMode] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [openPin, setOpenPin] = useState<string | null>(null);
  const [showDone, setShowDone] = useState(false);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [, setTick] = useState(0);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const ready = Boolean(FEEDBACK.formAction && FEEDBACK.csv);

  const load = useCallback(async () => {
    let remote: Pin[] = [];
    if (FEEDBACK.csv) {
      try {
        const response = await fetch(`${FEEDBACK.csv}&t=${Date.now()}`);
        if (response.ok) remote = pinsFromCsv(await response.text());
      } catch {
        // keep what we have
      }
    }
    const local = readLocal();
    const known = new Set(remote.map((pin) => pin.id));
    const merged = [...remote, ...local.pins.filter((pin) => !known.has(pin.id))].map((pin) =>
      local.done.includes(pin.id) ? { ...pin, done: true } : pin,
    );
    setPins(merged);
  }, []);

  useEffect(() => {
    setName(localStorage.getItem("katoikia-feedback-name") ?? "");
    void load();
    const every = window.setInterval(() => void load(), 60000);
    const redraw = () => setTick((n) => n + 1);
    window.addEventListener("resize", redraw);
    window.addEventListener("scroll", redraw, { passive: true });
    const late = window.setTimeout(redraw, 1500);
    return () => {
      window.clearInterval(every);
      window.clearTimeout(late);
      window.removeEventListener("resize", redraw);
      window.removeEventListener("scroll", redraw);
    };
  }, [load]);

  useEffect(() => {
    function pick(event: MouseEvent) {
      if (!modeRef.current) return;
      const target = event.target as Element;
      if (target.closest(UI)) return;
      event.preventDefault();
      event.stopPropagation();
      const rect = target.getBoundingClientRect();
      setDraft({
        sel: selectorFor(target),
        px: rect.width ? (event.clientX - rect.left) / rect.width : 0.5,
        py: rect.height ? (event.clientY - rect.top) / rect.height : 0.5,
        label: labelFor(target),
      });
      setText("");
      setMode(false);
    }
    document.addEventListener("click", pick, true);
    return () => document.removeEventListener("click", pick, true);
  }, []);

  function placeOf(pin: { sel: string; px: number; py: number }) {
    let el: Element | null = null;
    try {
      el = document.querySelector(pin.sel);
    } catch {
      el = null;
    }
    while (el && el.getBoundingClientRect().width === 0) el = el.parentElement;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      left: rect.left + window.scrollX + rect.width * pin.px,
      top: rect.top + window.scrollY + rect.height * pin.py,
    };
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft || !text.trim()) return;
    setBusy(true);
    localStorage.setItem("katoikia-feedback-name", name);
    const pin: Pin = {
      ...draft,
      id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      comment: text.trim(),
      name: name.trim(),
      when: new Date().toLocaleString("el-GR"),
      done: false,
    };
    try {
      await send({
        label: pin.label,
        comment: pin.comment,
        name: pin.name,
        place: { type: "pin", id: pin.id, sel: pin.sel, px: pin.px, py: pin.py },
      });
      const local = readLocal();
      localStorage.setItem(LOCAL, JSON.stringify({ ...local, pins: [...local.pins, pin] }));
      setPins((all) => [...all, pin]);
      setDraft(null);
    } finally {
      setBusy(false);
    }
  }

  async function resolve(pin: Pin) {
    setBusy(true);
    try {
      await send({
        label: pin.label,
        comment: "Έγινε",
        name: name.trim(),
        place: { type: "done", ref: pin.id },
      });
      const local = readLocal();
      localStorage.setItem(LOCAL, JSON.stringify({ ...local, done: [...local.done, pin.id] }));
      setPins((all) => all.map((p) => (p.id === pin.id ? { ...p, done: true } : p)));
      setOpenPin(null);
    } finally {
      setBusy(false);
    }
  }

  const shown = pins.filter((pin) => showDone || !pin.done);
  const open = pins.find((pin) => pin.id === openPin) ?? null;
  const draftAt = draft ? placeOf(draft) : null;
  const doneCount = pins.filter((pin) => pin.done).length;

  return (
    <div data-feedback-ui>
      {shown.map((pin) => {
        const at = placeOf(pin);
        if (!at) return null;
        const number = pins.indexOf(pin) + 1;
        return (
          <button
            key={pin.id}
            type="button"
            onClick={() => setOpenPin(pin.id)}
            aria-label={`Σχόλιο ${number}`}
            style={{ left: at.left, top: at.top }}
            className={`absolute z-40 grid size-8 -translate-y-full place-items-center rounded-full rounded-bl-none border-2 border-white text-xs font-semibold text-white shadow-lg ${pin.done ? "bg-emerald-600/80" : "bg-[#e8590c]"}`}
          >
            {pin.done ? <Check size={14} /> : number}
          </button>
        );
      })}

      {draftAt && (
        <span
          style={{ left: draftAt.left, top: draftAt.top }}
          className="absolute z-40 size-8 -translate-y-full rounded-full rounded-bl-none border-2 border-white bg-[#e8590c] shadow-lg"
        />
      )}

      {mode && (
        <div className="fixed inset-x-0 top-0 z-[70] bg-[#e8590c] px-4 py-3 text-center text-sm text-white">
          Πατήστε σε οποιοδήποτε σημείο για να αφήσετε σχόλιο
        </div>
      )}

      {(draft || open) && (
        <div
          className="fixed inset-0 z-[80] flex items-end bg-black/35 md:items-center md:justify-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setDraft(null);
              setOpenPin(null);
            }
          }}
        >
          <div className="w-full rounded-t-[22px] bg-background p-5 pb-8 shadow-xl md:max-w-lg md:rounded-[22px]">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm text-muted-foreground">{(draft ?? open)?.label}</p>
              <button
                type="button"
                aria-label="Κλείσιμο"
                onClick={() => {
                  setDraft(null);
                  setOpenPin(null);
                }}
                className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center text-muted-foreground"
              >
                <X size={20} />
              </button>
            </div>
            {draft ? (
              <form onSubmit={submit}>
                <textarea
                  required
                  autoFocus
                  rows={4}
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder="Το σχόλιό σας"
                  className="mt-3 w-full rounded-xl border border-border bg-white p-3 text-base"
                />
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Το όνομά σας"
                  className="mt-3 w-full rounded-xl border border-border bg-white p-3 text-base"
                />
                <button
                  type="submit"
                  disabled={busy || !ready}
                  className="mt-4 min-h-12 w-full rounded-full bg-primary text-base text-primary-foreground disabled:opacity-60"
                >
                  {busy ? "Αποστολή…" : "Αποστολή"}
                </button>
              </form>
            ) : (
              open && (
                <div>
                  <p className="mt-3 text-base whitespace-pre-wrap">{open.comment}</p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {[open.name, open.when].filter(Boolean).join(" · ")}
                  </p>
                  {open.done ? (
                    <p className="mt-5 text-sm text-emerald-700">Έχει γίνει</p>
                  ) : (
                    <button
                      type="button"
                      disabled={busy || !ready}
                      onClick={() => void resolve(open)}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 text-sm disabled:opacity-60"
                    >
                      <Check size={16} /> Έγινε
                    </button>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      )}

      <div className="fixed bottom-4 left-1/2 z-[75] flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/95 p-1 shadow-lg">
        <button
          type="button"
          onClick={() => setMode((on) => !on)}
          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm ${mode ? "bg-[#e8590c] text-white" : "text-foreground"}`}
        >
          {mode ? <X size={16} /> : <MessageSquarePlus size={16} />}
          {mode ? "Ακύρωση" : "Νέο σχόλιο"}
        </button>
        {doneCount > 0 && (
          <button
            type="button"
            onClick={() => setShowDone((on) => !on)}
            className="min-h-11 rounded-full px-4 text-sm text-muted-foreground"
          >
            {showDone ? "Κρύψε τα έτοιμα" : `Έτοιμα (${doneCount})`}
          </button>
        )}
      </div>
    </div>
  );
}
