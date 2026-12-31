"use client";

import { useEffect, useRef, useState } from "react";

type SectionStyle = {
  gapRow?: number;
  gapCol?: number;
  scale?: number;
  paddingTop?: number;
  paddingBottom?: number;
};

type SectionInfo = { key: string; label: string };
type StyleStore = Record<string, SectionStyle>;

const STORAGE_PREFIX = "kodevio:section-editor:";

function containers(section: HTMLElement): HTMLElement[] {
  const candidates = [
    section,
    ...Array.from(section.querySelectorAll<HTMLElement>(":scope > div, :scope > div > div")),
  ];
  return candidates.filter((el) => {
    const display = window.getComputedStyle(el).display;
    return display === "grid" || display === "flex";
  });
}

function applyStyle(section: HTMLElement, style: SectionStyle) {
  if (style.scale != null) section.style.setProperty("zoom", String(style.scale));
  else section.style.removeProperty("zoom");

  if (style.paddingTop != null) section.style.setProperty("padding-top", `${style.paddingTop}px`);
  else section.style.removeProperty("padding-top");

  if (style.paddingBottom != null) section.style.setProperty("padding-bottom", `${style.paddingBottom}px`);
  else section.style.removeProperty("padding-bottom");

  for (const el of containers(section)) {
    if (style.gapRow != null) el.style.rowGap = `${style.gapRow}px`;
    else el.style.removeProperty("row-gap");
    if (style.gapCol != null) el.style.columnGap = `${style.gapCol}px`;
    else el.style.removeProperty("column-gap");
  }
}

function Control({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "px",
  onChange,
}: {
  label: string;
  value: number | undefined;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center justify-between text-[11px] text-white/75">
        <span>{label}</span>
        <span className="tabular-nums text-white/55">{value == null ? "auto" : `${value}${suffix}`}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value ?? (step === 0.01 ? 1 : Math.round((min + max) / 2))}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1 w-full cursor-pointer accent-[#9a96ff]"
      />
    </label>
  );
}

export default function SectionEditor() {
  const dev = process.env.NODE_ENV === "development";
  const [editMode, setEditMode] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sections, setSections] = useState<SectionInfo[]>([]);
  const [activeKey, setActiveKey] = useState("");
  const [values, setValues] = useState<SectionStyle>({});
  const elementsRef = useRef<Record<string, HTMLElement>>({});
  const storeRef = useRef<StyleStore>({});

  const persist = (store: StyleStore) => {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + window.location.pathname, JSON.stringify(store));
    } catch {
      // Ignore storage restrictions; edits still work for this session.
    }
  };

  const update = (patch: Partial<SectionStyle>) => {
    const key = activeKey;
    if (!key) return;
    const next = { ...(storeRef.current[key] ?? {}), ...patch };
    storeRef.current[key] = next;
    persist(storeRef.current);
    setValues(next);
    const el = elementsRef.current[key];
    if (el) applyStyle(el, next);
  };

  const resetActive = () => {
    const key = activeKey;
    if (!key) return;
    delete storeRef.current[key];
    persist(storeRef.current);
    setValues({});
    const el = elementsRef.current[key];
    if (el) applyStyle(el, {});
  };

  const selectSection = (key: string) => {
    setActiveKey(key);
    setValues(storeRef.current[key] ?? {});
    for (const [k, el] of Object.entries(elementsRef.current)) {
      el.classList.toggle("is-editor-selected", k === key);
    }
  };

  useEffect(() => {
    if (!dev) return;
    const main = document.querySelector("main");
    if (!main) return;

    try {
      const raw = window.localStorage.getItem(STORAGE_PREFIX + window.location.pathname);
      if (raw) storeRef.current = JSON.parse(raw) as StyleStore;
    } catch {
      storeRef.current = {};
    }

    const nodes = Array.from(
      main.querySelectorAll<HTMLElement>(":scope > header, :scope > section"),
    );
    const map: Record<string, HTMLElement> = {};
    const infos: SectionInfo[] = nodes.map((el, index) => {
      const base = el.id || el.getAttribute("aria-label") || `${el.tagName.toLowerCase()}-${index + 1}`;
      const key = `${index}-${base}`;
      map[key] = el;
      const label = el.tagName === "HEADER" ? "Header" : el.getAttribute("aria-label") || el.id || `Section ${index}`;
      return { key, label: `${String(index).padStart(2, "0")} · ${label}` };
    });
    elementsRef.current = map;

    for (const [key, el] of Object.entries(map)) {
      const saved = storeRef.current[key];
      if (saved) applyStyle(el, saved);
    }

    const urlEdit = new URLSearchParams(window.location.search).has("edit");
    const raf = window.requestAnimationFrame(() => {
      setSections(infos);
      if (urlEdit) {
        setEditMode(true);
        setPanelOpen(true);
      }
    });

    return () => {
      window.cancelAnimationFrame(raf);
      for (const el of Object.values(map)) {
        el.classList.remove("is-editor-selected");
        el.style.cursor = "";
      }
      document.body.classList.remove("section-editor-on");
    };
  }, [dev]);

  useEffect(() => {
    if (!dev) return;
    document.body.classList.toggle("section-editor-on", editMode);

    if (!editMode) {
      for (const el of Object.values(elementsRef.current)) el.style.cursor = "";
      return;
    }

    const cleanups: Array<() => void> = [];
    for (const [key, el] of Object.entries(elementsRef.current)) {
      el.style.cursor = "crosshair";
      const onClick = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        selectSection(key);
        setPanelOpen(true);
      };
      el.addEventListener("click", onClick, true);
      cleanups.push(() => el.removeEventListener("click", onClick, true));
    }
    return () => {
      for (const fn of cleanups) fn();
    };
  }, [dev, editMode]);

  if (!dev) return null;

  return (
    <>
      <style>{`
        body.section-editor-on main > header,
        body.section-editor-on main > section { outline: 2px dashed rgba(102, 95, 234, 0.55); outline-offset: -3px; cursor: crosshair; }
        body.section-editor-on main > header.is-editor-selected,
        body.section-editor-on main > section.is-editor-selected { outline: 3px solid #665FEA; outline-offset: -3px; }
      `}</style>

      <button
        type="button"
        onClick={() => {
          if (editMode) {
            setEditMode(false);
            setPanelOpen(false);
          } else {
            setEditMode(true);
            setPanelOpen(true);
          }
        }}
        className="fixed right-5 bottom-5 z-[80] rounded-full border border-white/15 bg-[#141220]/90 px-3.5 py-2 font-['Satoshi'] text-[12px] font-medium text-white shadow-xl backdrop-blur-md transition-colors hover:bg-[#201d33]"
      >
        {editMode ? "Close section editor" : "Edit sections"}
      </button>

      {editMode && panelOpen ? (
        <div
          role="dialog"
          aria-label="Section editor"
          className="fixed top-20 right-4 z-[90] flex max-h-[calc(100vh-110px)] w-[300px] max-w-[calc(100vw-32px)] flex-col gap-3 overflow-y-auto rounded-2xl border border-white/15 bg-[#141220]/95 p-3.5 font-['Satoshi'] text-[12px] text-white shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold">Section editor</span>
            <button
              type="button"
              onClick={() => { setEditMode(false); setPanelOpen(false); }}
              className="rounded-full border border-white/20 px-2.5 py-1 text-[11px] text-white/80 hover:bg-white/10"
            >
              Done
            </button>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-white/70">Section / component group</span>
            <select
              value={activeKey}
              onChange={(event) => selectSection(event.target.value)}
              className="w-full rounded-lg border border-white/15 bg-[#1d1a2c] px-2.5 py-2 text-[12px] text-white outline-none"
            >
              <option value="">Select a section…</option>
              {sections.map((section) => (
                <option key={section.key} value={section.key}>{section.label}</option>
              ))}
            </select>
          </label>

          <p className="text-[11px] leading-[1.4] text-white/55">
            Click any section on the page to select it, then edit its spacing, gap and size.
          </p>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-3">
            <Control label="Component gap · vertical" value={values.gapRow} min={0} max={120} step={2} onChange={(v) => update({ gapRow: v })} />
            <Control label="Component gap · horizontal" value={values.gapCol} min={0} max={120} step={2} onChange={(v) => update({ gapCol: v })} />
            <Control label="Section distance · top" value={values.paddingTop} min={0} max={240} step={4} onChange={(v) => update({ paddingTop: v })} />
            <Control label="Section distance · bottom" value={values.paddingBottom} min={0} max={240} step={4} onChange={(v) => update({ paddingBottom: v })} />
            <Control
              label="Component size"
              value={values.scale == null ? undefined : Math.round(values.scale * 100)}
              min={75}
              max={125}
              step={1}
              suffix="%"
              onChange={(v) => update({ scale: v / 100 })}
            />
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <button type="button" onClick={resetActive} className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/80 hover:bg-white/10">
              Reset section
            </button>
            <span className="text-[10px] text-white/40">dev only · saved locally</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
