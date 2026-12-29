"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroVideos from "./hero-videos";
import SiteNav from "./site-nav";
import SplitButton from "./split-button";

gsap.registerPlugin(ScrollTrigger);

/* ============================================================
 * HERO SIZE CONTROLS — edit these numbers to resize the hero
 * ============================================================
 * • Floating icon size / position: edit `size` and the initial /
 *   final positions (`centerX`, `offsetFromCta`, `endCenterX`,
 *   `endOffsetFromCta`) in FLOATING_LOGOS below, or open the page
 *   with `?logos=edit` (or the dev "Edit hero" button), switch
 *   between Initial / Final, drag the logos, and copy the values.
 *   Scrolling interpolates each logo from its initial to its final
 *   position.
 *   – ChatGPT uses `HERO_TUNING.chatgptLogoSize`; Claude uses
 *     `HERO_TUNING.ctaLogoSize` (artwork padding differs).
 * • Other hero components (headline, subtext, Contact Us button,
 *   video strip, each video card, trust row): edit their initial /
 *   final translate offsets in HERO_ELEMENT_CONFIG below, or drag
 *   them in `?logos=edit` and copy the values. Offsets are design px
 *   on a 1200×1206 reference and interpolate on scroll.
 * • Headline / subtext size: use the sliders in `?logos=edit` or
 *   change `titleScale` / `subtextScale` (initial) and
 *   `endTitleScale` / `endSubtextScale` (final) here. 1 = base size,
 *   1.1 = 10% larger, 0.9 = 10% smaller. Scrolling interpolates
 *   between the initial and final multipliers.
 * • Headline / subtext / button classes: marked "HERO COPY SIZE"
 *   in the JSX below.
 * • Gap between copy and video row: edit `--hero-video-gap` in
 *   globals.css (marked "HERO VIDEO GAP").
 * • Scroll lift of the hero copy: change the values right here.
 * ============================================================ */
const HERO_TUNING = {
  copyLiftVh: 0.012, // how far the hero copy rises on scroll (fraction of viewport height)
  copyLiftMaxPx: 14, // maximum rise in px
  titleScale: 1.1, // headline size multiplier at scroll start
  subtextScale: 0.8, // subtext size multiplier at scroll start
  endTitleScale: 1.1, // headline size multiplier at scroll end
  endSubtextScale: 0.8, // subtext size multiplier at scroll end
  ctaLogoSize: 143, // Claude icon size (design px at 1200px content width)
  chatgptLogoSize: 200, // ChatGPT icon size — larger because its artwork has more transparent padding
};

function layoutOffsetTop(el: HTMLElement, boundary: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== boundary) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
    if (node && !boundary.contains(node)) break;
  }
  return top;
}

// How far the hero copy lifts on scroll so the playing videos get room.
// Bounded so the headline never crowds the top navbar.
function computeCopyLift(section: HTMLElement): number {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  const copy = section.querySelector<HTMLElement>("[data-muse-copy]");
  if (!copy) return 0;
  const top = layoutOffsetTop(copy, section);
  if (window.innerWidth < 768) {
    return Math.max(0, Math.min(18, top - 96));
  }
  const reserve = window.innerWidth < 1024 ? 88 : 108;
  const maxLift = Math.max(0, top - reserve);
  return Math.min(
    Math.round(window.innerHeight * HERO_TUNING.copyLiftVh),
    HERO_TUNING.copyLiftMaxPx,
    maxLift,
  );
}

const AVATARS = [
  { src: "/hero/avatar-2.png", alt: "Kodevio customer" },
  { src: "/hero/avatar-1.png", alt: "Kodevio customer" },
  { src: "/hero/avatar-3.png", alt: "Kodevio customer" },
];

/*
 * Floating 3D brand marks from Figma 1493:199 → 1501:28968. Outer boxes and
 * inner image sizes are in the original 1920×1200 hero coordinates and are
 * converted to percentages so the stage scales with the viewport.
 */
type FloatingLogo = {
  name: string;
  src: string;
  centerX: number;
  offsetFromCta: number;
  endCenterX: number;
  endOffsetFromCta: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  alignToCta?: boolean;
};

type LogoPosition = Pick<FloatingLogo, "centerX" | "offsetFromCta">;

type LogoPhases = {
  start: LogoPosition;
  end: LogoPosition;
};

type LogoDrag = {
  name: string;
  phase: EditorPhase;
  pointerId: number;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  stageWidth: number;
  stageHeight: number;
};

const LOGO_POSITIONS_STORAGE_KEY = "kodevio:hero-logo-positions:v2";
const TEXT_SCALE_STORAGE_KEY = "kodevio:hero-text-scale:v2";
const ELEMENT_OFFSETS_STORAGE_KEY = "kodevio:hero-element-offsets:v1";

type TextScale = {
  title: number;
  subtext: number;
};

type TextPhases = {
  start: TextScale;
  end: TextScale;
};

type EditorPhase = "start" | "end";

type ElementOffset = { x: number; y: number };

type ElementPhases = {
  start: ElementOffset;
  end: ElementOffset;
};

type HeroElementId =
  | "title"
  | "subtext"
  | "cta"
  | "video-row"
  | "video-0"
  | "video-1"
  | "video-2"
  | "video-3"
  | "trust";

type ElementDrag = {
  id: HeroElementId;
  phase: EditorPhase;
  pointerId: number;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  unitX: number;
  unitY: number;
};

/* Hero component offsets — initial / final translate in design px on a
   1200×1206 reference (same space as the floating logos). Edit here, or
   drag each component in `?logos=edit` and paste the copied values. */
const HERO_ELEMENT_CONFIG: Record<
  HeroElementId,
  { label: string; start: ElementOffset; end: ElementOffset }
> = {
  title: { label: "Headline", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  subtext: { label: "Subtext", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  cta: { label: "Contact Us", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  "video-row": { label: "Video strip", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  "video-0": { label: "Card 01", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  "video-1": { label: "Card 02", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  "video-2": { label: "Card 03", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  "video-3": { label: "Card 04", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
  trust: { label: "Trust row", start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
};

const HERO_ELEMENT_IDS = Object.keys(HERO_ELEMENT_CONFIG) as HeroElementId[];

/* Glassy 3D brand marks from Assets/Ceo Taking — centres and sizes in the
   1920×1206 Figma hero coordinate space. */
const FLOATING_LOGOS: FloatingLogo[] = [
  {
    name: "Figma",
    src: "/hero/figma-assets/logo-figma.webp",
    centerX: 22,
    offsetFromCta: -336,
    endCenterX: 22,
    endOffsetFromCta: -350,
    size: 140,
    duration: 8.6,
    delay: -1.4,
    drift: 8,
  },
  {
    name: "WordPress",
    src: "/hero/figma-assets/logo-wordpress.webp",
    centerX: 158,
    offsetFromCta: -109,
    endCenterX: 158,
    endOffsetFromCta: -123,
    size: 126,
    duration: 9.8,
    delay: -3.1,
    drift: -7,
  },
  {
    name: "ChatGPT",
    src: "/hero/figma-assets/logo-chatgpt.webp",
    centerX: 16,
    offsetFromCta: 99,
    endCenterX: 16,
    endOffsetFromCta: 85,
    size: HERO_TUNING.chatgptLogoSize,
    duration: 7.8,
    delay: -4.6,
    drift: 5,
    alignToCta: true,
  },
  {
    name: "Claude",
    src: "/hero/figma-assets/logo-claude.webp",
    centerX: 1004,
    offsetFromCta: 88,
    endCenterX: 1004,
    endOffsetFromCta: 74,
    size: HERO_TUNING.ctaLogoSize,
    duration: 8.9,
    delay: -2.3,
    drift: 4,
    alignToCta: true,
  },
  {
    name: "Code",
    src: "/hero/figma-assets/logo-code.webp",
    centerX: 1065,
    offsetFromCta: -363,
    endCenterX: 1065,
    endOffsetFromCta: -377,
    size: 144,
    duration: 10.4,
    delay: -5.4,
    drift: -8,
  },
  {
    name: "Adobe Premiere",
    src: "/hero/figma-assets/logo-pr.webp",
    centerX: 1137,
    offsetFromCta: -123,
    endCenterX: 1137,
    endOffsetFromCta: -137,
    size: 152,
    duration: 9.2,
    delay: -0.8,
    drift: 6,
  },
];

function Star({ className = "size-[18px] sm:size-[24px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M22.533 10.8825L18.3045 15.0045L19.3035 20.8245C19.3402 21.028 19.3317 21.2371 19.2785 21.437C19.2254 21.6369 19.1289 21.8226 18.996 21.981C18.8602 22.1416 18.6914 22.2711 18.5013 22.3609C18.3111 22.4507 18.1038 22.4987 17.8935 22.5015C17.6613 22.5005 17.4328 22.4434 17.2275 22.335L12.0015 19.5855L6.7755 22.3335C6.48425 22.4793 6.15283 22.5242 5.83328 22.4612C5.51373 22.3982 5.22415 22.2309 5.01 21.9855C4.87586 21.8271 4.77834 21.6411 4.7244 21.4406C4.67047 21.2402 4.66146 21.0303 4.698 20.826L5.697 15.006L1.4685 10.884C1.27558 10.6994 1.13905 10.4638 1.07478 10.2046C1.01052 9.94545 1.02117 9.67336 1.1055 9.42C1.18515 9.16406 1.3361 8.93612 1.54066 8.7629C1.74523 8.58969 1.99493 8.47837 2.2605 8.442L8.1045 7.593L10.7175 2.298C11.2095 1.299 12.792 1.299 13.284 2.298L15.897 7.593L21.741 8.442C22.0058 8.47789 22.255 8.58832 22.4595 8.76041C22.664 8.93251 22.8154 9.15918 22.896 9.414C22.9812 9.66797 22.9924 9.94098 22.9281 10.2011C22.8638 10.4611 22.7268 10.6975 22.533 10.8825Z"
        fill="#FFE23F"
      />
    </svg>
  );
}

export default function MuseHero({
  isNavVisible = true,
  paused = false,
}: {
  isNavVisible?: boolean;
  paused?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const logoStageRef = useRef<HTMLDivElement>(null);
  const logoDragRef = useRef<LogoDrag | null>(null);
  const elementDragRef = useRef<ElementDrag | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [videosRevealed, setVideosRevealed] = useState(false);
  const [editingLogos, setEditingLogos] = useState(false);
  const [logoOverrides, setLogoOverrides] = useState<Record<string, LogoPhases>>({});
  const [elementOverrides, setElementOverrides] = useState<
    Partial<Record<HeroElementId, ElementPhases>>
  >({});
  const [activeLogo, setActiveLogo] = useState<string | null>(null);
  const [activeElement, setActiveElement] = useState<HeroElementId | null>(null);
  const [copiedPositions, setCopiedPositions] = useState(false);
  const [editorPhase, setEditorPhase] = useState<EditorPhase>("start");
  const [textScales, setTextScales] = useState<TextPhases>({
    start: { title: HERO_TUNING.titleScale, subtext: HERO_TUNING.subtextScale },
    end: { title: HERO_TUNING.endTitleScale, subtext: HERO_TUNING.endSubtextScale },
  });

  const resolveLogoState = (logo: FloatingLogo): LogoPhases => {
    const override = logoOverrides[logo.name];
    return {
      start: override?.start ?? {
        centerX: logo.centerX,
        offsetFromCta: logo.offsetFromCta,
      },
      end: override?.end ?? {
        centerX: logo.endCenterX,
        offsetFromCta: logo.endOffsetFromCta,
      },
    };
  };

  const updateLogoPosition = (name: string, phase: EditorPhase, position: LogoPosition) => {
    setLogoOverrides((previous) => {
      const logo = FLOATING_LOGOS.find((item) => item.name === name);
      if (!logo) return previous;
      const current = previous[name] ?? {
        start: { centerX: logo.centerX, offsetFromCta: logo.offsetFromCta },
        end: { centerX: logo.endCenterX, offsetFromCta: logo.endOffsetFromCta },
      };
      const next = { ...previous, [name]: { ...current, [phase]: position } };
      try {
        window.localStorage.setItem(LOGO_POSITIONS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be unavailable (private browsing); editing still works in memory.
      }
      return next;
    });
  };

  const updateTextScale = (phase: EditorPhase, kind: keyof TextScale, value: number) => {
    setTextScales((previous) => {
      const next = { ...previous, [phase]: { ...previous[phase], [kind]: value } };
      try {
        window.localStorage.setItem(TEXT_SCALE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be unavailable (private browsing); editing still works in memory.
      }
      return next;
    });
  };

  const resolveElementState = (id: HeroElementId): ElementPhases => {
    const override = elementOverrides[id];
    const defaults = HERO_ELEMENT_CONFIG[id];
    return {
      start: override?.start ?? defaults.start,
      end: override?.end ?? defaults.end,
    };
  };

  const updateElementOffset = (id: HeroElementId, phase: EditorPhase, offset: ElementOffset) => {
    setElementOverrides((previous) => {
      const defaults = HERO_ELEMENT_CONFIG[id];
      const current = previous[id] ?? { start: defaults.start, end: defaults.end };
      const next = { ...previous, [id]: { ...current, [phase]: offset } };
      try {
        window.localStorage.setItem(ELEMENT_OFFSETS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be unavailable (private browsing); editing still works in memory.
      }
      return next;
    });
  };

  const elementTranslateStyle = (id: HeroElementId): CSSProperties => {
    const state = resolveElementState(id);
    const deltaX = state.end.x - state.start.x;
    const deltaY = state.end.y - state.start.y;
    return {
      translate: `calc((${state.start.x} + ${deltaX} * var(--hero-progress, 0)) * var(--hero-ux, 1px)) calc((${state.start.y} + ${deltaY} * var(--hero-progress, 0)) * var(--hero-uy, 1px))`,
    };
  };

  const elementHandlers = (id: HeroElementId) => ({
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => handleElementPointerDown(id, event),
    onPointerMove: handleElementPointerMove,
    onPointerUp: handleElementPointerEnd,
    onPointerCancel: handleElementPointerEnd,
    onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => handleElementKeyDown(id, event),
  });

  const editableElementProps = (id: HeroElementId) =>
    editingLogos
      ? {
          role: "button" as const,
          tabIndex: 0,
          "aria-label": `Reposition ${HERO_ELEMENT_CONFIG[id].label}`,
          onClickCapture: (event: ReactMouseEvent<HTMLElement>) => {
            event.preventDefault();
            event.stopPropagation();
          },
          ...elementHandlers(id),
        }
      : {};

  /* Open /?logos=edit (or click the dev-only "Edit hero" button) to set
     initial (scroll top) and final (after scroll) logo positions, component
     offsets (headline, subtext, CTA, video strip, cards, trust row) and text
     sizes, then copy the resulting values. Saved drafts are also applied on
     normal loads for this browser. */
  useEffect(() => {
    const requestedEditor = new URLSearchParams(window.location.search).get("logos") === "edit";
    const frame = window.requestAnimationFrame(() => {
      if (requestedEditor) setEditingLogos(true);
      try {
        const rawScale = window.localStorage.getItem(TEXT_SCALE_STORAGE_KEY);
        if (rawScale) {
          const parsedScale: unknown = JSON.parse(rawScale);
          if (parsedScale && typeof parsedScale === "object") {
            const clampScale = (value: unknown, fallback: number) =>
              typeof value === "number" && Number.isFinite(value)
                ? Math.min(2, Math.max(0.5, value))
                : fallback;
            const candidate = parsedScale as {
              start?: Partial<TextScale>;
              end?: Partial<TextScale>;
            };
            setTextScales({
              start: {
                title: clampScale(candidate.start?.title, HERO_TUNING.titleScale),
                subtext: clampScale(candidate.start?.subtext, HERO_TUNING.subtextScale),
              },
              end: {
                title: clampScale(candidate.end?.title, HERO_TUNING.endTitleScale),
                subtext: clampScale(candidate.end?.subtext, HERO_TUNING.endSubtextScale),
              },
            });
          }
        }
      } catch {
        // Ignore malformed or inaccessible stored text scale.
      }
      try {
        const rawElements = window.localStorage.getItem(ELEMENT_OFFSETS_STORAGE_KEY);
        if (rawElements) {
          const parsed: unknown = JSON.parse(rawElements);
          if (parsed && typeof parsed === "object") {
            const isOffset = (value: unknown): value is ElementOffset => {
              if (!value || typeof value !== "object") return false;
              const offset = value as Partial<ElementOffset>;
              return (
                typeof offset.x === "number" &&
                Number.isFinite(offset.x) &&
                typeof offset.y === "number" &&
                Number.isFinite(offset.y)
              );
            };
            const restored: Partial<Record<HeroElementId, ElementPhases>> = {};
            for (const id of HERO_ELEMENT_IDS) {
              const value = (parsed as Record<string, unknown>)[id] as
                | { start?: unknown; end?: unknown }
                | undefined;
              if (!value || !isOffset(value.start) || !isOffset(value.end)) continue;
              restored[id] = {
                start: { x: Math.round(value.start.x), y: Math.round(value.start.y) },
                end: { x: Math.round(value.end.x), y: Math.round(value.end.y) },
              };
            }
            if (Object.keys(restored).length > 0) setElementOverrides(restored);
          }
        }
      } catch {
        // Ignore malformed or inaccessible stored element offsets.
      }
      try {
        const raw = window.localStorage.getItem(LOGO_POSITIONS_STORAGE_KEY);
        if (!raw) return;
        const parsed: unknown = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return;
        const isPosition = (value: unknown): value is LogoPosition => {
          if (!value || typeof value !== "object") return false;
          const position = value as Partial<LogoPosition>;
          return (
            typeof position.centerX === "number" &&
            Number.isFinite(position.centerX) &&
            typeof position.offsetFromCta === "number" &&
            Number.isFinite(position.offsetFromCta)
          );
        };
        const restored: Record<string, LogoPhases> = {};
        for (const logo of FLOATING_LOGOS) {
          const value = (parsed as Record<string, unknown>)[logo.name] as
            | { start?: unknown; end?: unknown }
            | undefined;
          if (!value || !isPosition(value.start) || !isPosition(value.end)) continue;
          restored[logo.name] = {
            start: {
              centerX: Math.round(value.start.centerX),
              offsetFromCta: Math.round(value.start.offsetFromCta),
            },
            end: {
              centerX: Math.round(value.end.centerX),
              offsetFromCta: Math.round(value.end.offsetFromCta),
            },
          };
        }
        if (Object.keys(restored).length > 0) setLogoOverrides(restored);
      } catch {
        // Ignore malformed or inaccessible stored positions.
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const handleLogoPointerDown =
    (logo: FloatingLogo) => (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!editingLogos) return;
      const stage = logoStageRef.current;
      if (!stage) return;
      event.preventDefault();
      const position = resolveLogoState(logo)[editorPhase];
      logoDragRef.current = {
        name: logo.name,
        phase: editorPhase,
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        originX: position.centerX,
        originY: position.offsetFromCta,
        stageWidth: stage.clientWidth || 1,
        stageHeight: stage.clientHeight || 1,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
      setActiveLogo(logo.name);
    };

  const handleLogoPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = logoDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    updateLogoPosition(drag.name, drag.phase, {
      centerX: Math.round(
        drag.originX + ((event.clientX - drag.startClientX) / drag.stageWidth) * 1200,
      ),
      offsetFromCta: Math.round(
        drag.originY + ((event.clientY - drag.startClientY) / drag.stageHeight) * 1206,
      ),
    });
  };

  const handleLogoPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = logoDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    logoDragRef.current = null;
  };

  const handleLogoKeyDown =
    (logo: FloatingLogo) => (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (!editingLogos) return;
      const step = event.shiftKey ? 10 : 1;
      let deltaX = 0;
      let deltaY = 0;
      if (event.key === "ArrowLeft") deltaX = -step;
      else if (event.key === "ArrowRight") deltaX = step;
      else if (event.key === "ArrowUp") deltaY = -step;
      else if (event.key === "ArrowDown") deltaY = step;
      else return;
      event.preventDefault();
      const position = resolveLogoState(logo)[editorPhase];
      setActiveLogo(logo.name);
      updateLogoPosition(logo.name, editorPhase, {
        centerX: position.centerX + deltaX,
        offsetFromCta: position.offsetFromCta + deltaY,
      });
    };

  const getStageUnits = () => {
    const section = sectionRef.current;
    const stage = logoStageRef.current;
    const contentWidth =
      stage?.clientWidth ||
      Math.min(1200, Math.max(1, (section?.clientWidth ?? 1200) - 48));
    const contentHeight = section?.clientHeight || window.innerHeight || 1206;
    return {
      unitX: contentWidth / 1200 || 1,
      unitY: contentHeight / 1206 || 1,
    };
  };

  const handleElementPointerDown = (
    id: HeroElementId,
    event: ReactPointerEvent<HTMLElement>,
  ) => {
    if (!editingLogos) return;
    event.preventDefault();
    event.stopPropagation();
    const { unitX, unitY } = getStageUnits();
    const position = resolveElementState(id)[editorPhase];
    elementDragRef.current = {
      id,
      phase: editorPhase,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      originX: position.x,
      originY: position.y,
      unitX,
      unitY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus({ preventScroll: true });
    setActiveElement(id);
  };

  const handleElementPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = elementDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    updateElementOffset(drag.id, drag.phase, {
      x: Math.round(drag.originX + (event.clientX - drag.startClientX) / drag.unitX),
      y: Math.round(drag.originY + (event.clientY - drag.startClientY) / drag.unitY),
    });
  };

  const handleElementPointerEnd = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = elementDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    elementDragRef.current = null;
  };

  const handleElementKeyDown = (id: HeroElementId, event: ReactKeyboardEvent<HTMLElement>) => {
    if (!editingLogos) return;
    const step = event.shiftKey ? 10 : 1;
    let deltaX = 0;
    let deltaY = 0;
    if (event.key === "ArrowLeft") deltaX = -step;
    else if (event.key === "ArrowRight") deltaX = step;
    else if (event.key === "ArrowUp") deltaY = -step;
    else if (event.key === "ArrowDown") deltaY = step;
    else return;
    event.preventDefault();
    const position = resolveElementState(id)[editorPhase];
    setActiveElement(id);
    updateElementOffset(id, editorPhase, {
      x: position.x + deltaX,
      y: position.y + deltaY,
    });
  };

  const resetLogoPositions = () => {
    setLogoOverrides({});
    setElementOverrides({});
    setActiveLogo(null);
    setActiveElement(null);
    elementDragRef.current = null;
    setEditorPhase("start");
    setTextScales({
      start: { title: HERO_TUNING.titleScale, subtext: HERO_TUNING.subtextScale },
      end: { title: HERO_TUNING.endTitleScale, subtext: HERO_TUNING.endSubtextScale },
    });
    try {
      window.localStorage.removeItem(LOGO_POSITIONS_STORAGE_KEY);
      window.localStorage.removeItem(TEXT_SCALE_STORAGE_KEY);
      window.localStorage.removeItem(ELEMENT_OFFSETS_STORAGE_KEY);
    } catch {
      // Nothing to clean up when storage is unavailable.
    }
  };

  const copyLogoPositions = async () => {
    const lines = FLOATING_LOGOS.flatMap((logo) => {
      const state = resolveLogoState(logo);
      return [
        `${logo.name} start: centerX: ${state.start.centerX}, offsetFromCta: ${state.start.offsetFromCta}`,
        `${logo.name} end: centerX: ${state.end.centerX}, offsetFromCta: ${state.end.offsetFromCta}`,
      ];
    });
    const elementLines = HERO_ELEMENT_IDS.map((id) => {
      const state = resolveElementState(id);
      return `${id}: start: { x: ${state.start.x}, y: ${state.start.y} }, end: { x: ${state.end.x}, y: ${state.end.y} }`;
    });
    const text = [
      "// Paste into FLOATING_LOGOS / HERO_TUNING / HERO_ELEMENT_CONFIG in src/components/muse-hero/muse-hero.tsx",
      ...lines,
      ...elementLines,
      `titleScale: ${textScales.start.title.toFixed(2)}`,
      `endTitleScale: ${textScales.end.title.toFixed(2)}`,
      `subtextScale: ${textScales.start.subtext.toFixed(2)}`,
      `endSubtextScale: ${textScales.end.subtext.toFixed(2)}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPositions(true);
      window.setTimeout(() => setCopiedPositions(false), 1800);
    } catch {
      window.prompt("Copy these logo positions:", text);
    }
  };

  const openLogoEditor = () => {
    setEditingLogos(true);
    const url = new URL(window.location.href);
    url.searchParams.set("logos", "edit");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  const closeLogoEditor = () => {
    logoDragRef.current = null;
    elementDragRef.current = null;
    setEditingLogos(false);
    setActiveLogo(null);
    setActiveElement(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("logos");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  /* Anchor logo offsets to the Contact Us button's vertical midpoint.
     Measured from layout offsets (tolerant of the scroll-linked transform)
     and updated on resize / when the copy size changes. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const measure = () => {
      const cta = section.querySelector<HTMLElement>("[data-muse-cta]");
      if (!cta) return;
      const top = layoutOffsetTop(cta, section) + cta.offsetHeight / 2;
      section.style.setProperty("--hero-cta-mid", `${Math.max(0, top)}px`);
      const stage = section.querySelector<HTMLElement>(".hero-logos-stage");
      const contentWidth =
        stage?.clientWidth || Math.min(1200, Math.max(1, window.innerWidth - 48));
      const contentHeight = section.clientHeight || window.innerHeight || 1206;
      section.style.setProperty("--hero-ux", `${contentWidth / 1200}px`);
      section.style.setProperty("--hero-uy", `${contentHeight / 1206}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    window.addEventListener("resize", measure);
    Promise.resolve(document.fonts?.ready).then(measure).catch(() => undefined);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* Scroll-linked reveal: over the first ~36% of a viewport of scroll the
     copy rises slightly, the floating logos interpolate from their initial
     to final positions / text sizes via --hero-scroll-progress, and the
     taller four-card video strip rises from below the fold, pops to full
     size, then holds fully visible (and starts playing) before the next
     section slides over. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const copy = section.querySelector<HTMLElement>("[data-muse-copy]");
    const cards = section.querySelector<HTMLElement>(".hero-video-reveal");
    const background = section.querySelector<HTMLElement>("[data-muse-bg]");
    if (!copy || !cards || !background) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(cards, { clearProps: "transform" });
      return;
    }

    let revealed = false;
    const setRevealed = (value: boolean) => {
      if (value === revealed) return;
      revealed = value;
      setVideosRevealed(value);
    };

    const startOffset = () =>
      window.innerWidth < 768 ? 110 : Math.min(window.innerHeight * 0.16, 170);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 0.36)}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => setRevealed(self.progress >= 0.82),
        onRefresh: (self) => setRevealed(self.progress >= 0.82),
      },
    });

    timeline
      .fromTo(
        copy,
        { y: 0 },
        {
          y: () => -computeCopyLift(section),
          ease: "power2.out",
          duration: 1,
        },
        0,
      )
      .fromTo(
        section,
        { "--hero-scroll-progress": 0 },
        {
          "--hero-scroll-progress": 1,
          ease: "power2.out",
          duration: 1,
        },
        0,
      )
      .fromTo(
        cards,
        { y: startOffset, scale: 0.94, transformOrigin: "50% 100%" },
        { y: 0, scale: 1, ease: "power2.out", duration: 1 },
        0,
      )
      .fromTo(background, { scale: 1 }, { scale: 1.06, ease: "none", duration: 1 }, 0);

    setRevealed((timeline.scrollTrigger?.progress ?? 0) >= 0.82);

    timelineRef.current = timeline;

    return () => {
      timelineRef.current = null;
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  /* While the editor is open, drive the scroll timeline to the selected
     phase so Initial / Final previews match the real top / scrolled states. */
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const trigger = timeline.scrollTrigger;
    if (editingLogos) {
      trigger?.disable(false);
      timeline.pause();
      timeline.progress(editorPhase === "end" ? 1 : 0);
    } else {
      trigger?.enable(false);
      trigger?.update();
    }
  }, [editingLogos, editorPhase]);

  const scrollToContact = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("contact");
    if (!target) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement) => void } }).lenis;
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  };


  const activeElementOffset = activeElement
    ? resolveElementState(activeElement)[editorPhase]
    : null;
  const videoCardControls = (["video-0", "video-1", "video-2", "video-3"] as const).map((id) => {
    const state = resolveElementState(id);
    const position = state[editorPhase];
    const isActive = activeElement === id;
    return {
      style: elementTranslateStyle(id),
      editing: editingLogos,
      active: isActive,
      badge: isActive
        ? `${HERO_ELEMENT_CONFIG[id].label} · ${editorPhase === "start" ? "Initial" : "Final"} · ${position.x}, ${position.y}`
        : null,
      ...(editingLogos ? elementHandlers(id) : {}),
    };
  });

  return (
    <>
      <SiteNav isNavVisible={isNavVisible} />

      <section
        id="hero"
        ref={sectionRef}
        style={
          {
            "--hero-title-start": textScales.start.title,
            "--hero-title-delta": textScales.end.title - textScales.start.title,
            "--hero-subtext-start": textScales.start.subtext,
            "--hero-subtext-delta": textScales.end.subtext - textScales.start.subtext,
            ...(editingLogos
              ? { "--hero-edit-progress": editorPhase === "end" ? 1 : 0 }
              : {}),
          } as CSSProperties
        }
        className={`hero-cosmic relative isolate min-h-[100svh] w-full overflow-hidden bg-[#0c0b0f] text-white ${
          paused ? "hero-paused" : ""
        }`}
      >
        {/* Cosmic backdrop: dark base, purple god rays and star field. */}
        <div
          data-muse-bg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#0c0b0f]" />
          <div className="absolute inset-0 bg-[radial-gradient(58%_46%_at_56%_-4%,rgba(124,77,255,0.42),transparent_72%),radial-gradient(40%_42%_at_82%_26%,rgba(168,85,247,0.3),transparent_72%),radial-gradient(42%_46%_at_14%_78%,rgba(76,58,196,0.22),transparent_72%)]" />
          <div className="absolute top-[-4px] left-1/2 h-[100.4%] w-[100.6%] -translate-x-1/2 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero/figma-assets/god-rays.webp"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="hero-rays absolute top-0 left-0 h-[160.3%] w-full max-w-none object-cover opacity-[0.69]"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#07050d]/80 via-[#07050d]/20 to-transparent" />
        </div>

        {/* Floating 3D logos */}
        <div
          aria-hidden={editingLogos ? undefined : true}
          className={`hero-logos pointer-events-none absolute inset-0 hidden lg:block ${
            editingLogos ? "hero-logos--editing z-[60]" : "z-[3]"
          }`}
        >
          <div
            ref={logoStageRef}
            className="hero-logos-stage relative mx-auto h-full w-full max-w-[1920px]"
          >
            {FLOATING_LOGOS.map((logo) => {
              const state = resolveLogoState(logo);
              const activePosition = state[editorPhase];
              const startLeft = (state.start.centerX / 1200) * 100;
              const endLeft = (state.end.centerX / 1200) * 100;
              const startTop = (state.start.offsetFromCta / 1206) * 100;
              const endTop = (state.end.offsetFromCta / 1206) * 100;
              const leftDelta = endLeft - startLeft;
              const topDelta = endTop - startTop;
              const pct = (value: number) => `${value.toFixed(3)}%`;
              const signedPct = (value: number) =>
                `${value >= 0 ? "+" : "-"} ${Math.abs(value).toFixed(3)}%`;
              const isActive = activeLogo === logo.name;
              return (
                <div
                  key={logo.name}
                  role={editingLogos ? "button" : undefined}
                  tabIndex={editingLogos ? 0 : undefined}
                  aria-label={editingLogos ? `Reposition ${logo.name} logo` : undefined}
                  onPointerDown={handleLogoPointerDown(logo)}
                  onPointerMove={handleLogoPointerMove}
                  onPointerUp={handleLogoPointerEnd}
                  onPointerCancel={handleLogoPointerEnd}
                  onKeyDown={handleLogoKeyDown(logo)}
                  onFocus={editingLogos ? () => setActiveLogo(logo.name) : undefined}
                  onBlur={
                    editingLogos
                      ? () => setActiveLogo((current) => (current === logo.name ? null : current))
                      : undefined
                  }
                  className={`hero-logo aspect-square ${logo.alignToCta ? "hero-logo--cta" : ""} ${
                    editingLogos ? "hero-logo--editable" : ""
                  } ${editingLogos && isActive ? "hero-logo--active" : ""}`}
                  style={
                    {
                      left: `calc(${pct(startLeft)} ${signedPct(leftDelta)} * var(--hero-progress, 0))`,
                      top: `calc(var(--hero-cta-mid, 50%) ${signedPct(startTop)} ${signedPct(topDelta)} * var(--hero-progress, 0))`,
                      width: `min(${(logo.size / 1200) * 100}%, ${(logo.size / 1206) * 100}svh)`,
                      "--logo-duration": `${logo.duration}s`,
                      "--logo-delay": `${logo.delay}s`,
                      "--logo-drift": `${logo.drift}px`,
                    } as CSSProperties
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.src}
                    alt=""
                    draggable={false}
                    className="hero-logo__art h-full w-full object-contain"
                  />
                  {editingLogos && isActive ? (
                    <span className="hero-logo__badge">
                      {logo.name} · {editorPhase === "start" ? "Initial" : "Final"} ·{" "}
                      {activePosition.centerX}, {activePosition.offsetFromCta}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {editingLogos ? (
          <div
            role="toolbar"
            aria-label="Hero editor"
            className="fixed top-24 left-4 z-[70] flex w-max max-w-[calc(100vw-32px)] flex-col gap-2 rounded-2xl border border-white/15 bg-[#141220]/95 px-3 py-2.5 text-[12px] text-white shadow-2xl backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <div className="inline-flex rounded-full border border-white/15 p-0.5">
                {(["start", "end"] as const).map((phase) => (
                  <button
                    key={phase}
                    type="button"
                    onClick={() => setEditorPhase(phase)}
                    aria-pressed={editorPhase === phase}
                    className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                      editorPhase === phase
                        ? "bg-white text-[#0c0b0f]"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {phase === "start" ? "Initial" : "Final"}
                  </button>
                ))}
              </div>
              <span className="px-2 text-white/70">
                {activeElement && activeElementOffset
                  ? `${HERO_ELEMENT_CONFIG[activeElement].label} · ${
                      editorPhase === "start" ? "Initial" : "Final"
                    } · ${activeElementOffset.x}, ${activeElementOffset.y}`
                  : editorPhase === "start"
                    ? "Initial · drag any hero element · arrows nudge"
                    : "Final · drag any hero element · arrows nudge"}
              </span>
              <button
                type="button"
                onClick={copyLogoPositions}
                className="rounded-full bg-white px-3 py-1.5 font-medium text-[#0c0b0f] transition-colors hover:bg-[#e8e6f2]"
              >
                {copiedPositions ? "Copied!" : "Copy values"}
              </button>
              <button
                type="button"
                onClick={resetLogoPositions}
                className="rounded-full border border-white/20 px-3 py-1.5 font-medium text-white transition-colors hover:bg-white/10"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={closeLogoEditor}
                className="rounded-full border border-white/20 px-3 py-1.5 font-medium text-white transition-colors hover:bg-white/10"
              >
                Done
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-2">
              <label className="flex items-center gap-2">
                <span className="w-[72px] text-white/70">Header text</span>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.02}
                  value={textScales[editorPhase].title}
                  onChange={(event) =>
                    updateTextScale(editorPhase, "title", Number(event.target.value))
                  }
                  className="h-1 w-32 cursor-pointer accent-white"
                />
                <span className="w-10 text-right tabular-nums text-white/85">
                  {Math.round(textScales[editorPhase].title * 100)}%
                </span>
              </label>
              <label className="flex items-center gap-2">
                <span className="w-[72px] text-white/70">Subtext</span>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.02}
                  value={textScales[editorPhase].subtext}
                  onChange={(event) =>
                    updateTextScale(editorPhase, "subtext", Number(event.target.value))
                  }
                  className="h-1 w-32 cursor-pointer accent-white"
                />
                <span className="w-10 text-right tabular-nums text-white/85">
                  {Math.round(textScales[editorPhase].subtext * 100)}%
                </span>
              </label>
            </div>
          </div>
        ) : process.env.NODE_ENV === "development" ? (
          <button
            type="button"
            onClick={openLogoEditor}
            className="fixed right-5 bottom-5 z-[70] rounded-full border border-white/15 bg-[#141220]/90 px-3.5 py-2 text-[12px] font-medium text-white shadow-xl backdrop-blur-md transition-colors hover:bg-[#201d33]"
          >
            Edit hero
          </button>
        ) : null}

        {/* Hero content */}
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1920px] flex-col lg:pt-[88px]">
          <div
            data-muse-copy
            className="flex flex-col items-center px-5 pt-[clamp(100px,15vh,138px)] text-center sm:px-8 md:pt-[clamp(112px,17.3vh,208px)] lg:mt-auto lg:pt-0"
          >
            {/* HERO COPY SIZE — headline (size multiplier via --hero-title-scale) */}
            <h1
              data-muse-title
              {...editableElementProps("title")}
              className={`hero-title-text muse-display muse-rise pointer-events-auto mx-auto max-w-[1040px] text-balance leading-[1.18] font-medium tracking-[-0.025em] text-white [text-shadow:0_2px_24px_rgba(8,5,18,0.35)] sm:leading-[1.24] md:leading-[1.32] ${
                editingLogos
                  ? `hero-editable ${activeElement === "title" ? "hero-editable--active" : ""}`
                  : ""
              }`}
              style={{ animationDelay: "0.1s", ...elementTranslateStyle("title") }}
            >
              Vision in Every Line, Shaping <br className="hidden sm:block" />
              Ideas into Scalable Solutions
              {editingLogos && activeElement === "title" && activeElementOffset ? (
                <span className="hero-editable__badge">
                  Headline · {editorPhase === "start" ? "Initial" : "Final"} ·{" "}
                  {activeElementOffset.x}, {activeElementOffset.y}
                </span>
              ) : null}
            </h1>

            {/* HERO COPY SIZE — subtext (size multiplier via --hero-subtext-scale) */}
            <p
              {...editableElementProps("subtext")}
              className={`hero-subtext-text muse-display muse-rise mt-[clamp(12px,2.08vh,25px)] max-w-[920px] text-balance text-center leading-[1.4] font-normal text-white [text-shadow:0_1px_16px_rgba(8,5,18,0.35)] ${
                editingLogos
                  ? `hero-editable ${activeElement === "subtext" ? "hero-editable--active" : ""}`
                  : ""
              }`}
              style={{ animationDelay: "0.2s", ...elementTranslateStyle("subtext") }}
            >
              <span className="block">&lt;  As a trusted software company, empowers startups </span>
              <span className="block"> enterprises with next-gen web, mobile & AI solutions. /&gt;</span>
              {editingLogos && activeElement === "subtext" && activeElementOffset ? (
                <span className="hero-editable__badge">
                  Subtext · {editorPhase === "start" ? "Initial" : "Final"} ·{" "}
                  {activeElementOffset.x}, {activeElementOffset.y}
                </span>
              ) : null}
            </p>

            <div
              data-muse-cta
              {...editableElementProps("cta")}
              className={`muse-rise pointer-events-auto mt-[clamp(20px,3.58vh,43px)] flex justify-center ${
                editingLogos
                  ? `hero-editable ${activeElement === "cta" ? "hero-editable--active" : ""}`
                  : ""
              }`}
              style={{ animationDelay: "0.3s", ...elementTranslateStyle("cta") }}
            >
              <SplitButton size="large" onClick={scrollToContact}>
                Contact Us
              </SplitButton>
              {editingLogos && activeElement === "cta" && activeElementOffset ? (
                <span className="hero-editable__badge">
                  Contact Us · {editorPhase === "start" ? "Initial" : "Final"} ·{" "}
                  {activeElementOffset.x}, {activeElementOffset.y}
                </span>
              ) : null}
            </div>
          </div>

          {/* Four video containers + trust row — rise + play on scroll */}
          <div className="hero-copy-video-gap pointer-events-auto relative z-10 mt-auto flex w-full justify-center px-4 pt-6 pb-3 sm:px-6 md:pt-8 md:pb-[clamp(8px,1.2vh,14px)] lg:mt-0">
            <div
              data-hero-reveal
              className="hero-video-reveal flex w-full flex-col items-center"
            >
              <div
                {...editableElementProps("video-row")}
                className={`relative w-fit ${
                  editingLogos
                    ? `hero-editable ${activeElement === "video-row" ? "hero-editable--active" : ""}`
                    : ""
                }`}
                style={elementTranslateStyle("video-row")}
              >
                <HeroVideos
                  paused={paused}
                  playAll={videosRevealed}
                  editing={editingLogos}
                  cards={videoCardControls}
                />
                {editingLogos ? (
                  <span className="hero-editable__badge hero-editable__badge--handle">
                    {activeElement === "video-row" && activeElementOffset
                      ? `Video strip · ${editorPhase === "start" ? "Initial" : "Final"} · ${activeElementOffset.x}, ${activeElementOffset.y}`
                      : "Video strip"}
                  </span>
                ) : null}
              </div>

              <div
                aria-label="Trusted by 200+ teams"
                {...editableElementProps("trust")}
                className={`mt-[clamp(10px,1.5vh,18px)] flex flex-wrap items-center justify-center gap-x-[9px] gap-y-2 sm:gap-x-[15px] lg:gap-x-[19px] ${
                  editingLogos
                    ? `hero-editable ${activeElement === "trust" ? "hero-editable--active" : ""}`
                    : ""
                }`}
                style={elementTranslateStyle("trust")}
              >
                <div className="flex items-center" aria-label="Customer avatars">
                  {AVATARS.map((avatar, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={avatar.src}
                      src={avatar.src}
                      alt={avatar.alt}
                      width={45}
                      height={45}
                      className={`size-[32px] rounded-full object-cover sm:size-[38px] lg:size-[44.512px] ${
                        index > 0 ? "-ml-[8px] sm:-ml-[9.5px] lg:-ml-[10.68px]" : ""
                      }`}
                    />
                  ))}
                  <span
                    className="-ml-[8px] flex size-[32px] items-center justify-center rounded-full bg-[#efeef3] font-[Inter,sans-serif] text-[11px] text-[#757575] sm:-ml-[9.5px] sm:size-[38px] sm:text-[13px] lg:-ml-[10.68px] lg:size-[44.512px] lg:text-[17px]"
                    aria-label="4 more customers"
                  >
                    +4
                  </span>
                </div>
                <div className="flex items-center gap-[8px] sm:gap-[12px] lg:gap-[17px]">
                  <div
                    className="flex items-center gap-[4px] sm:gap-[6px] lg:gap-[8px]"
                    aria-label="5 out of 5 stars"
                  >
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                    <Star className="size-[15px] sm:size-[20px] lg:size-[24px]" />
                  </div>
                  <p className="muse-display text-[11.5px] leading-[1.4] font-medium whitespace-nowrap text-white sm:text-[13px] lg:text-[16px]">
                    Trusted by 200+ Teams
                  </p>
                </div>
                {editingLogos && activeElement === "trust" && activeElementOffset ? (
                  <span className="hero-editable__badge">
                    Trust row · {editorPhase === "start" ? "Initial" : "Final"} ·{" "}
                    {activeElementOffset.x}, {activeElementOffset.y}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
