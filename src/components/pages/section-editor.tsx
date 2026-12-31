"use client";

import { useEffect, useRef, useState } from "react";

type ElementStyle = {
  gapRow?: number;
  gapCol?: number;
  scale?: number;
  paddingTop?: number;
  paddingBottom?: number;
  marginTop?: number;
  marginBottom?: number;
};

type SectionInfo = { key: string; label: string };
type ComponentInfo = { key: string; label: string };
type StyleStore = Record<string, ElementStyle>;

const STORAGE_PREFIX = "kodevio:section-editor:";

function isLayout(el: HTMLElement) {
  const display = window.getComputedStyle(el).display;
  return display === "grid" || display === "flex";
}

function sectionContainers(section: HTMLElement): HTMLElement[] {
  const candidates = [
    section,
    ...Array.from(section.querySelectorAll<HTMLElement>(":scope > div, :scope > div > div")),
  ];
  return candidates.filter(isLayout);
}

function applyStyle(el: HTMLElement, style: ElementStyle, mode: "section" | "component") {
  if (style.scale != null) el.style.setProperty("zoom", String(style.scale));
  else el.style.removeProperty("zoom");

  if (style.paddingTop != null) el.style.setProperty("padding-top", `${style.paddingTop}px`);
  else el.style.removeProperty("padding-top");

  if (style.paddingBottom != null) el.style.setProperty("padding-bottom", `${style.paddingBottom}px`);
  else el.style.removeProperty("padding-bottom");

  if (style.marginTop != null) el.style.setProperty("margin-top", `${style.marginTop}px`);
  else el.style.removeProperty("margin-top");

  if (style.marginBottom != null) el.style.setProperty("margin-bottom", `${style.marginBottom}px`);
  else el.style.removeProperty("margin-bottom");

  const targets =
    mode === "section"
      ? sectionContainers(el)
      : [el, ...Array.from(el.children).filter((child): child is HTMLElement => child instanceof HTMLElement && isLayout(child))];
  for (const target of targets) {
    if (style.gapRow != null) target.style.rowGap = `${style.gapRow}px`;
    else target.style.removeProperty("row-gap");
    if (style.gapCol != null) target.style.columnGap = `${style.gapCol}px`;
    else target.style.removeProperty("column-gap");
  }
}

function collectComponents(section: HTMLElement, sectionKey: string): ComponentInfo[] {
  const explicit = Array.from(section.querySelectorAll<HTMLElement>("[data-edit-component]"));
  let nodes: HTMLElement[] = explicit;
  if (!nodes.length) {
    const found: HTMLElement[] = [];
    const seen = new Set<HTMLElement>();
    for (const container of sectionContainers(section).filter((el) => el !== section).slice(0, 4)) {
      for (const child of Array.from(container.children)) {
        if (!(child instanceof HTMLElement) || seen.has(child)) continue;
        if (["SCRIPT", "STYLE", "SVG", "PATH", "BR"].includes(child.tagName)) continue;
        const rect = child.getBoundingClientRect();
        if (rect.width < 48 || rect.height < 20) continue;
        seen.add(child);
        found.push(child);
        if (found.length >= 24) break;
      }
      if (found.length >= 24) break;
    }
    nodes = found;
  }

  return nodes.map((el, index) => {
    const rawLabel =
      el.dataset.editComponent ||
      el.getAttribute("aria-label") ||
      el.id ||
      (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 42) ||
      el.tagName.toLowerCase();
    const slug = el.dataset.editComponent
      ? el.dataset.editComponent.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      : String(index);
    const key = `${sectionKey}>${slug}`;
    el.dataset.editPath = key;
    return { key, label: `${String(index + 1).padStart(2, "0")} · ${rawLabel}` };
  });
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
      <span className="flex items-center justify-between gap-2 text-[11px] text-white/75">
        <span>{label}</span>
        <span className="shrink-0 tabular-nums text-white/55">{value == null ? "auto" : `${value}${suffix}`}</span>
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
  const [componentsBySection, setComponentsBySection] = useState<Record<string, ComponentInfo[]>>({});
  const [activeSectionKey, setActiveSectionKey] = useState("");
  const [activeComponentKey, setActiveComponentKey] = useState("");
  const [values, setValues] = useState<ElementStyle>({});
  const elementsRef = useRef<Record<string, HTMLElement>>({});
  const modesRef = useRef<Record<string, "section" | "component">>({});
  const storeRef = useRef<StyleStore>({});

  const activeKey = activeComponentKey || activeSectionKey;

  const persist = (store: StyleStore) => {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + window.location.pathname, JSON.stringify(store));
    } catch {
      // Ignore storage restrictions; edits still work for this session.
    }
  };

  const update = (patch: Partial<ElementStyle>) => {
    if (!activeKey) return;
    const next = { ...(storeRef.current[activeKey] ?? {}), ...patch };
    storeRef.current[activeKey] = next;
    persist(storeRef.current);
    setValues(next);
    const el = elementsRef.current[activeKey];
    if (el) applyStyle(el, next, modesRef.current[activeKey] ?? "section");
  };

  const resetActive = () => {
    if (!activeKey) return;
    delete storeRef.current[activeKey];
    persist(storeRef.current);
    setValues({});
    const el = elementsRef.current[activeKey];
    if (el) applyStyle(el, {}, modesRef.current[activeKey] ?? "section");
  };

  const markSelected = (key: string) => {
    for (const [k, el] of Object.entries(elementsRef.current)) {
      el.classList.toggle("is-editor-selected", k === key);
    }
  };

  const selectSection = (sectionKey: string) => {
    setActiveSectionKey(sectionKey);
    setActiveComponentKey("");
    setValues(storeRef.current[sectionKey] ?? {});
    markSelected(sectionKey);
  };

  const selectComponent = (sectionKey: string, componentKey: string) => {
    setActiveSectionKey(sectionKey);
    setActiveComponentKey(componentKey);
    setValues(storeRef.current[componentKey] ?? {});
    markSelected(componentKey);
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

    const allNodes = Array.from(main.querySelectorAll<HTMLElement>("header, section"));
    const nodes = allNodes.filter(
      (el) => !allNodes.some((other) => other !== el && other.contains(el)),
    );
    const map: Record<string, HTMLElement> = {};
    const modes: Record<string, "section" | "component"> = {};
    const compMap: Record<string, ComponentInfo[]> = {};
    const infos: SectionInfo[] = [];

    nodes.forEach((el, index) => {
      const base = el.id || el.getAttribute("aria-label") || `${el.tagName.toLowerCase()}-${index + 1}`;
      const sectionKey = `s:${index}-${base}`;
      el.dataset.editSection = "true";
      map[sectionKey] = el;
      modes[sectionKey] = "section";
      const label =
        el.tagName === "HEADER" ? "Header" : el.getAttribute("aria-label") || el.id || `Section ${index}`;
      infos.push({ key: sectionKey, label: `${String(index).padStart(2, "0")} · ${label}` });

      const comps = collectComponents(el, sectionKey);
      compMap[sectionKey] = comps;
      for (const comp of comps) {
        const node = el.querySelector<HTMLElement>(`[data-edit-path="${CSS.escape(comp.key)}"]`);
        if (node) {
          map[comp.key] = node;
          modes[comp.key] = "component";
        }
      }
    });

    elementsRef.current = map;
    modesRef.current = modes;

    for (const [key, el] of Object.entries(map)) {
      const saved = storeRef.current[key];
      if (saved) applyStyle(el, saved, modes[key] ?? "section");
    }

    const urlEdit = new URLSearchParams(window.location.search).has("edit");
    const raf = window.requestAnimationFrame(() => {
      setSections(infos);
      setComponentsBySection(compMap);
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
        delete el.dataset.editPath;
        delete el.dataset.editSection;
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
    for (const sectionInfo of sections) {
      const sectionEl = elementsRef.current[sectionInfo.key];
      if (!sectionEl) continue;
      sectionEl.style.cursor = "crosshair";
      const onClick = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        const target = event.target as Element | null;
        const compEl = target?.closest<HTMLElement>("[data-edit-path]");
        if (compEl && sectionEl.contains(compEl)) {
          const key = compEl.dataset.editPath || "";
          if (key && elementsRef.current[key]) {
            selectComponent(sectionInfo.key, key);
            setPanelOpen(true);
            return;
          }
        }
        selectSection(sectionInfo.key);
        setPanelOpen(true);
      };
      sectionEl.addEventListener("click", onClick, true);
      cleanups.push(() => sectionEl.removeEventListener("click", onClick, true));
    }
    return () => {
      for (const fn of cleanups) fn();
    };
    // Selection handlers are intentionally recreated only when editing starts/stops.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dev, editMode, sections]);

  if (!dev) return null;

  const componentInfos = activeSectionKey ? componentsBySection[activeSectionKey] ?? [] : [];
  const selectingComponent = Boolean(activeComponentKey);

  return (
    <>
      <style>{`
        body.section-editor-on [data-edit-section] { outline: 2px dashed rgba(102, 95, 234, 0.55); outline-offset: -3px; cursor: crosshair; }
        body.section-editor-on [data-edit-section].is-editor-selected { outline: 3px solid #665FEA; outline-offset: -3px; }
        body.section-editor-on [data-edit-path].is-editor-selected { outline: 2px solid #ff8a3d; outline-offset: 2px; border-radius: 4px; }
        body.section-editor-on [data-edit-path] { cursor: crosshair; }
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
        className="fixed right-5 bottom-16 z-[80] rounded-full border border-white/15 bg-[#141220]/90 px-3.5 py-2 font-['Satoshi'] text-[12px] font-medium text-white shadow-xl backdrop-blur-md transition-colors hover:bg-[#201d33]"
      >
        {editMode ? "Close section editor" : "Edit sections"}
      </button>

      {editMode && panelOpen ? (
        <div
          role="dialog"
          aria-label="Section editor"
          className="fixed top-20 right-4 z-[90] flex max-h-[calc(100vh-130px)] w-[310px] max-w-[calc(100vw-32px)] flex-col gap-3 overflow-y-auto rounded-2xl border border-white/15 bg-[#141220]/95 p-3.5 font-['Satoshi'] text-[12px] text-white shadow-2xl backdrop-blur-md"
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
            <span className="text-[11px] text-white/70">Section</span>
            <select
              value={activeSectionKey}
              onChange={(event) => selectSection(event.target.value)}
              className="w-full rounded-lg border border-white/15 bg-[#1d1a2c] px-2.5 py-2 text-[12px] text-white outline-none"
            >
              <option value="">Select a section…</option>
              {sections.map((section) => (
                <option key={section.key} value={section.key}>{section.label}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-white/70">Component inside section</span>
            <select
              value={activeComponentKey}
              disabled={!activeSectionKey}
              onChange={(event) => {
                const key = event.target.value;
                if (!key) selectSection(activeSectionKey);
                else selectComponent(activeSectionKey, key);
              }}
              className="w-full rounded-lg border border-white/15 bg-[#1d1a2c] px-2.5 py-2 text-[12px] text-white outline-none disabled:opacity-50"
            >
              <option value="">Whole section (spacing &amp; size)</option>
              {componentInfos.map((comp) => (
                <option key={comp.key} value={comp.key}>{comp.label}</option>
              ))}
            </select>
          </label>

          <p className="text-[11px] leading-[1.4] text-white/55">
            Click a section or an individual component on the page. Orange outline = component, purple = section.
          </p>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-3">
            <Control label="Component gap · vertical" value={values.gapRow} min={0} max={160} step={2} onChange={(v) => update({ gapRow: v })} />
            <Control label="Component gap · horizontal" value={values.gapCol} min={0} max={160} step={2} onChange={(v) => update({ gapCol: v })} />
            {selectingComponent ? (
              <>
                <Control label="Distance above (margin)" value={values.marginTop} min={-80} max={200} step={2} onChange={(v) => update({ marginTop: v })} />
                <Control label="Distance below (margin)" value={values.marginBottom} min={-80} max={200} step={2} onChange={(v) => update({ marginBottom: v })} />
              </>
            ) : (
              <>
                <Control label="Section distance · top" value={values.paddingTop} min={0} max={240} step={4} onChange={(v) => update({ paddingTop: v })} />
                <Control label="Section distance · bottom" value={values.paddingBottom} min={0} max={240} step={4} onChange={(v) => update({ paddingBottom: v })} />
              </>
            )}
            <Control
              label={selectingComponent ? "Component size" : "Section size"}
              value={values.scale == null ? undefined : Math.round(values.scale * 100)}
              min={60}
              max={150}
              step={1}
              suffix="%"
              onChange={(v) => update({ scale: v / 100 })}
            />
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <button type="button" onClick={resetActive} className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/80 hover:bg-white/10">
              {selectingComponent ? "Reset component" : "Reset section"}
            </button>
            <span className="text-[10px] text-white/40">dev only · saved locally</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
