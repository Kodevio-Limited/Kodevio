"use client";

import { useEffect, useRef, useState } from "react";

type ElementStyle = {
  gapRow?: number;
  gapCol?: number;
  scale?: number;
  paddingTop?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  paddingRight?: number;
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginRight?: number;
};

type SectionInfo = { key: string; label: string };
type ComponentInfo = { key: string; label: string };
type StyleStore = Record<string, ElementStyle>;

const STORAGE_PREFIX = "kodevio:section-editor:";

function isLayout(el: HTMLElement) {
  const display = window.getComputedStyle(el).display;
  return display === "grid" || display === "flex";
}

function layoutContainers(root: HTMLElement, minWidthRatio: number): HTMLElement[] {
  const rootWidth = root.getBoundingClientRect().width || 1;
  const candidates = [root, ...Array.from(root.querySelectorAll<HTMLElement>("div, ul, nav, article"))];
  const seen = new Set<HTMLElement>();
  const result: HTMLElement[] = [];
  for (const el of candidates) {
    if (seen.has(el)) continue;
    seen.add(el);
    if (!isLayout(el)) continue;
    if (el.children.length < 2) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < rootWidth * minWidthRatio) continue;
    if (rect.height < 16) continue;
    result.push(el);
  }
  return result.slice(0, 40);
}

const EDITOR_STYLE_PROPS = [
  "zoom",
  "padding-top",
  "padding-bottom",
  "padding-left",
  "padding-right",
  "margin-top",
  "margin-bottom",
  "margin-left",
  "margin-right",
  "row-gap",
  "column-gap",
];

function clearElementStyle(root: HTMLElement) {
  const nodes = [
    root,
    ...Array.from(root.querySelectorAll<HTMLElement>("[data-editor-styled]")),
  ];
  for (const node of nodes) {
    if (!node.dataset.editorStyled) continue;
    for (const prop of EDITOR_STYLE_PROPS) node.style.removeProperty(prop);
    delete node.dataset.editorStyled;
  }
}

function applyStyle(el: HTMLElement, style: ElementStyle, mode: "section" | "component") {
  const set = (prop: string, suffix: string, value: number | undefined) => {
    if (value != null) {
      el.style.setProperty(prop, `${value}${suffix}`);
      el.dataset.editorStyled = "true";
    } else if (el.dataset.editorStyled) {
      el.style.removeProperty(prop);
    }
  };

  set("zoom", "", style.scale);
  set("padding-top", "px", style.paddingTop);
  set("padding-bottom", "px", style.paddingBottom);
  set("padding-left", "px", style.paddingLeft);
  set("padding-right", "px", style.paddingRight);
  set("margin-top", "px", style.marginTop);
  set("margin-bottom", "px", style.marginBottom);
  set("margin-left", "px", style.marginLeft);
  set("margin-right", "px", style.marginRight);

  const targets =
    mode === "section"
      ? layoutContainers(el, 0.42)
      : layoutContainers(el, 0.55);

  for (const target of targets) {
    if (style.gapRow != null) {
      target.style.rowGap = `${style.gapRow}px`;
      target.dataset.editorStyled = "true";
    } else if (target.dataset.editorStyled) {
      target.style.removeProperty("row-gap");
    }
    if (style.gapCol != null) {
      target.style.columnGap = `${style.gapCol}px`;
      target.dataset.editorStyled = "true";
    } else if (target.dataset.editorStyled) {
      target.style.removeProperty("column-gap");
    }
  }
}

function collectComponents(section: HTMLElement, sectionKey: string): ComponentInfo[] {
  const explicit = Array.from(section.querySelectorAll<HTMLElement>("[data-edit-component]"));
  let nodes: HTMLElement[] = explicit;
  if (!nodes.length) {
    const found: HTMLElement[] = [];
    const seen = new Set<HTMLElement>();
    for (const container of layoutContainers(section, 0.42).slice(0, 5)) {
      for (const child of Array.from(container.children)) {
        if (!(child instanceof HTMLElement) || seen.has(child)) continue;
        if (["SCRIPT", "STYLE", "SVG", "PATH", "BR"].includes(child.tagName)) continue;
        const rect = child.getBoundingClientRect();
        if (rect.width < 40 || rect.height < 18) continue;
        seen.add(child);
        found.push(child);
        if (found.length >= 30) break;
      }
      if (found.length >= 30) break;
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
  const dockRef = useRef<HTMLDivElement>(null);

  const activeKey = activeComponentKey || activeSectionKey;
  const editing = editMode && panelOpen;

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
    if (el) {
      applyStyle(el, next, modesRef.current[activeKey] ?? "section");
      // Re-apply immediately to prove the runtime preview (handles React style re-writes).
      window.requestAnimationFrame(() => applyStyle(el, next, modesRef.current[activeKey] ?? "section"));
    }
  };

  const resetActive = () => {
    if (!activeKey) return;
    delete storeRef.current[activeKey];
    persist(storeRef.current);
    setValues({});
    const el = elementsRef.current[activeKey];
    if (el) clearElementStyle(el);
  };

  const resetAll = () => {
    storeRef.current = {};
    persist(storeRef.current);
    setValues({});
    for (const el of Object.values(elementsRef.current)) clearElementStyle(el);
  };

  const markSelected = (key: string) => {
    for (const [k, el] of Object.entries(elementsRef.current)) {
      el.classList.toggle("is-editor-selected", k === key);
    }
  };

  const selectSection = (sectionKey: string) => {
    setActiveSectionKey(sectionKey);
    setActiveComponentKey("");
    const el = elementsRef.current[sectionKey];
    if (el) setValues({ ...(storeRef.current[sectionKey] ?? {}) });
    else setValues({});
    markSelected(sectionKey);
  };

  const selectComponent = (sectionKey: string, componentKey: string) => {
    setActiveSectionKey(sectionKey);
    setActiveComponentKey(componentKey);
    setValues({ ...(storeRef.current[componentKey] ?? {}) });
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
        clearElementStyle(el);
        delete el.dataset.editPath;
        delete el.dataset.editSection;
      }
      document.body.classList.remove("section-editor-on");
    };
  }, [dev]);

  useEffect(() => {
    if (!dev) return;
    const elements = elementsRef.current;
    // Persisted dev tweaks only apply while edit mode is active so a stale
    // localStorage session can never deform the normal page layout.
    for (const [key, el] of Object.entries(elements)) {
      clearElementStyle(el);
      if (editMode) {
        const saved = storeRef.current[key];
        if (saved) applyStyle(el, saved, modesRef.current[key] ?? "section");
      }
    }
  }, [dev, editMode, sections]);

  useEffect(() => {
    if (!dev) return;
    document.body.classList.toggle("section-editor-on", editing);

    if (!editing) {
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
    // Selection handlers are intentionally recreated only when editing view toggles.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dev, editing, sections]);

  useEffect(() => {
    if (!dev || !editing) return;
    const dock = dockRef.current;
    if (!dock) return;

    // Reserve scroll space equal to the dock height so every section can be
    // scrolled fully above the editor instead of hiding underneath it.
    const reserve = () => {
      const height = Math.ceil(dock.getBoundingClientRect().height);
      document.body.style.paddingBottom = `${height + 16}px`;
      document.body.style.setProperty("--section-editor-dock-height", `${height}px`);
    };
    reserve();
    const observer = new ResizeObserver(reserve);
    observer.observe(dock);
    window.addEventListener("resize", reserve);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", reserve);
      document.body.style.removeProperty("padding-bottom");
      document.body.style.removeProperty("--section-editor-dock-height");
    };
  }, [dev, editing]);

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
        body.section-editor-on { scroll-padding-bottom: calc(var(--section-editor-dock-height, 0px) + 24px); }
      `}</style>

      {!editing ? (
        <button
          type="button"
          onClick={() => {
            setEditMode(true);
            setPanelOpen(true);
          }}
          className="fixed bottom-4 left-4 z-[80] rounded-full border border-white/15 bg-[#141220]/90 px-3.5 py-2 font-['Satoshi'] text-[12px] font-medium text-white shadow-xl backdrop-blur-md transition-colors hover:bg-[#201d33]"
        >
          {editMode ? "Show editor" : "Edit sections"}
        </button>
      ) : null}

      {editing ? (
        <div
          ref={dockRef}
          role="dialog"
          aria-label="Section editor"
          className="fixed inset-x-0 bottom-0 z-[90] border-t border-white/15 bg-[#141220]/95 font-['Satoshi'] text-[12px] text-white shadow-[0_-18px_50px_rgba(0,0,0,0.35)] backdrop-blur-md"
        >
          <div className="mx-auto flex max-h-[55vh] w-full max-w-[1680px] flex-col gap-2.5 overflow-y-auto px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 shrink-0 text-[13px] font-semibold">Section editor</span>

              <label className="flex min-w-[170px] flex-1 items-center gap-2 md:max-w-[320px]">
                <span className="shrink-0 text-[11px] text-white/65">Section</span>
                <select
                  value={activeSectionKey}
                  onChange={(event) => selectSection(event.target.value)}
                  className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#1d1a2c] px-2.5 py-1.5 text-[12px] text-white outline-none"
                >
                  <option value="">Select a section…</option>
                  {sections.map((section) => (
                    <option key={section.key} value={section.key}>{section.label}</option>
                  ))}
                </select>
              </label>

              <label className="flex min-w-[190px] flex-1 items-center gap-2 md:max-w-[360px]">
                <span className="shrink-0 text-[11px] text-white/65">Component</span>
                <select
                  value={activeComponentKey}
                  disabled={!activeSectionKey}
                  onChange={(event) => {
                    const key = event.target.value;
                    if (!key) selectSection(activeSectionKey);
                    else selectComponent(activeSectionKey, key);
                  }}
                  className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#1d1a2c] px-2.5 py-1.5 text-[12px] text-white outline-none disabled:opacity-50"
                >
                  <option value="">Whole section (spacing &amp; size)</option>
                  {componentInfos.map((comp) => (
                    <option key={comp.key} value={comp.key}>{comp.label}</option>
                  ))}
                </select>
              </label>

              <div className="ml-auto flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  className="rounded-full border border-white/20 px-2.5 py-1.5 text-[11px] text-white/80 hover:bg-white/10"
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => { setEditMode(false); setPanelOpen(false); }}
                  className="rounded-full bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#141220] hover:bg-white/90"
                >
                  Done
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
              <Control label="Gap · vertical" value={values.gapRow} min={0} max={200} step={2} onChange={(v) => update({ gapRow: v })} />
              <Control label="Gap · horizontal" value={values.gapCol} min={0} max={200} step={2} onChange={(v) => update({ gapCol: v })} />
              {selectingComponent ? (
                <>
                  <Control label="Margin · top" value={values.marginTop} min={-100} max={240} step={2} onChange={(v) => update({ marginTop: v })} />
                  <Control label="Margin · bottom" value={values.marginBottom} min={-100} max={240} step={2} onChange={(v) => update({ marginBottom: v })} />
                  <Control label="Margin · left" value={values.marginLeft} min={-100} max={240} step={2} onChange={(v) => update({ marginLeft: v })} />
                  <Control label="Margin · right" value={values.marginRight} min={-100} max={240} step={2} onChange={(v) => update({ marginRight: v })} />
                </>
              ) : (
                <>
                  <Control label="Section distance · top" value={values.paddingTop} min={0} max={240} step={4} onChange={(v) => update({ paddingTop: v })} />
                  <Control label="Section distance · bottom" value={values.paddingBottom} min={0} max={240} step={4} onChange={(v) => update({ paddingBottom: v })} />
                  <Control label="Section inset · left" value={values.paddingLeft} min={0} max={240} step={4} onChange={(v) => update({ paddingLeft: v })} />
                  <Control label="Section inset · right" value={values.paddingRight} min={0} max={240} step={4} onChange={(v) => update({ paddingRight: v })} />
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

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2">
              <div className="flex items-center gap-2">
                <button type="button" onClick={resetActive} className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/80 hover:bg-white/10">
                  {selectingComponent ? "Reset component" : "Reset section"}
                </button>
                <button type="button" onClick={resetAll} className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/80 hover:bg-white/10">
                  Reset all
                </button>
                <span className="text-[11px] text-white/50">
                  Click a section (purple) or component (orange) to select. Changes preview live.
                </span>
              </div>
              <span className="text-[10px] text-white/40">dev only · saved locally</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
