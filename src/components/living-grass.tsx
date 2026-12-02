import Image from "next/image";

type WaveKind = 1 | 2 | 3 | 4 | 5;

interface FloraPlacement {
  src: string;
  w: number;
  h: number;
  leftPct: number;
  bottomPct: number;
  heightPct: number;
  wave: WaveKind;
  flip?: boolean;
  baseLean?: number;
  opacity?: number;
  distant?: boolean;
  still?: boolean;
}

const WAVE_DURATIONS: Record<WaveKind, string> = {
  1: "5.7s",
  2: "6.9s",
  3: "7.8s",
  4: "9.1s",
  5: "10.4s",
};

const SPRITES = {
  f1: { src: "/hero/botanicals/wildflower-1.webp", w: 85, h: 260 },
  f2: { src: "/hero/botanicals/wildflower-2.webp", w: 108, h: 260 },
  f3: { src: "/hero/botanicals/wildflower-3.webp", w: 132, h: 260 },
  f4: { src: "/hero/botanicals/wildflower-4.webp", w: 100, h: 260 },
  g1: { src: "/hero/botanicals/tuft-1.webp", w: 238, h: 300 },
  g2: { src: "/hero/botanicals/tuft-2.webp", w: 141, h: 300 },
  g3: { src: "/hero/botanicals/tuft-3.webp", w: 217, h: 300 },
  g4: { src: "/hero/botanicals/tuft-4.webp", w: 373, h: 300 },
} as const;

// Midground & distant layer (renders behind the 3D Kodevio logo)
const MID_FLORA: FloraPlacement[] = [
  // Distant hillside wildflower flecks (mostly still / soft focus optical DOF)
  { ...SPRITES.f1, leftPct: 9, bottomPct: 40.5, heightPct: 4.0, wave: 5, opacity: 0.74, distant: true, still: true },
  { ...SPRITES.f4, leftPct: 16.5, bottomPct: 39.0, heightPct: 4.4, wave: 5, flip: true, opacity: 0.78, distant: true },
  { ...SPRITES.f2, leftPct: 24.5, bottomPct: 37.5, heightPct: 4.6, wave: 5, opacity: 0.80, distant: true, still: true },
  { ...SPRITES.f3, leftPct: 33.0, bottomPct: 35.5, heightPct: 4.8, wave: 5, opacity: 0.78, distant: true },
  { ...SPRITES.f1, leftPct: 68.5, bottomPct: 36.5, heightPct: 4.5, wave: 5, flip: true, opacity: 0.76, distant: true, still: true },
  { ...SPRITES.f4, leftPct: 77.5, bottomPct: 39.0, heightPct: 4.2, wave: 5, opacity: 0.78, distant: true },
  { ...SPRITES.f2, leftPct: 86.5, bottomPct: 37.0, heightPct: 4.6, wave: 5, flip: true, opacity: 0.75, distant: true, still: true },

  // Midground organic grass clumps & clustered wildflower sprays
  { ...SPRITES.g3, leftPct: 11, bottomPct: 24.5, heightPct: 11.5, wave: 4, baseLean: -1, opacity: 0.92 },
  { ...SPRITES.f3, leftPct: 14.5, bottomPct: 26.5, heightPct: 8.4, wave: 2, baseLean: -2 },
  { ...SPRITES.f2, leftPct: 18.0, bottomPct: 24.0, heightPct: 8.8, wave: 1, flip: true, baseLean: 2 },
  { ...SPRITES.f1, leftPct: 26.5, bottomPct: 28.0, heightPct: 7.4, wave: 3, baseLean: -1, opacity: 0.9 },
  { ...SPRITES.g2, leftPct: 29.5, bottomPct: 22.0, heightPct: 13.5, wave: 5, opacity: 0.88 },
  { ...SPRITES.f4, leftPct: 32.5, bottomPct: 21.5, heightPct: 9.2, wave: 2, baseLean: 2 },
  { ...SPRITES.f3, leftPct: 36.5, bottomPct: 17.5, heightPct: 9.8, wave: 1, flip: true, baseLean: -1 },

  { ...SPRITES.g1, leftPct: 62.5, bottomPct: 19.5, heightPct: 12.5, wave: 4, flip: true, opacity: 0.9 },
  { ...SPRITES.f2, leftPct: 65.0, bottomPct: 20.5, heightPct: 9.4, wave: 3, baseLean: 2 },
  { ...SPRITES.f4, leftPct: 68.5, bottomPct: 24.5, heightPct: 8.2, wave: 1, flip: true, baseLean: -2 },
  { ...SPRITES.g3, leftPct: 75.5, bottomPct: 23.0, heightPct: 11.5, wave: 4, baseLean: 1, opacity: 0.9 },
  { ...SPRITES.f3, leftPct: 78.5, bottomPct: 24.5, heightPct: 8.8, wave: 2, baseLean: -1 },
  { ...SPRITES.f1, leftPct: 82.0, bottomPct: 22.0, heightPct: 9.0, wave: 3, flip: true, baseLean: 2 },
  { ...SPRITES.f2, leftPct: 89.0, bottomPct: 26.5, heightPct: 7.8, wave: 5, baseLean: -1, opacity: 0.9 },
];

// Foreground layer (renders in front of the 3D Kodevio logo base)
const FRONT_FLORA: FloraPlacement[] = [
  // Lush selected foreground grass & clover clumps
  { ...SPRITES.g4, leftPct: 6.5, bottomPct: 0.0, heightPct: 18.5, wave: 4, baseLean: -1 },
  { ...SPRITES.g2, leftPct: 19.0, bottomPct: 2.5, heightPct: 19.5, wave: 3, flip: true, baseLean: 1 },
  { ...SPRITES.g1, leftPct: 30.5, bottomPct: 0.0, heightPct: 17.5, wave: 4, baseLean: -1 },
  { ...SPRITES.g3, leftPct: 41.5, bottomPct: 0.0, heightPct: 15.5, wave: 2, baseLean: -2 },
  { ...SPRITES.g4, leftPct: 54.0, bottomPct: 0.0, heightPct: 15.0, wave: 4, flip: true, baseLean: 1 },
  { ...SPRITES.g2, leftPct: 67.5, bottomPct: 1.5, heightPct: 19.0, wave: 3, baseLean: 2 },
  { ...SPRITES.g1, leftPct: 81.5, bottomPct: 0.0, heightPct: 18.0, wave: 4, flip: true, baseLean: -1 },
  { ...SPRITES.g3, leftPct: 91.5, bottomPct: 3.5, heightPct: 15.5, wave: 2, baseLean: 1 },

  // Foreground botanical wildflower sprays anchored naturally inside turf
  { ...SPRITES.f3, leftPct: 12.0, bottomPct: 2.0, heightPct: 13.5, wave: 1, baseLean: -2 },
  { ...SPRITES.f1, leftPct: 16.5, bottomPct: 6.0, heightPct: 11.5, wave: 2, flip: true, baseLean: 2 },
  { ...SPRITES.f4, leftPct: 25.0, bottomPct: 4.5, heightPct: 12.2, wave: 3, baseLean: -1 },
  { ...SPRITES.f2, leftPct: 36.0, bottomPct: 1.5, heightPct: 13.2, wave: 1, flip: true, baseLean: 2 },
  { ...SPRITES.f1, leftPct: 44.0, bottomPct: 0.5, heightPct: 12.5, wave: 2, baseLean: -2 },
  { ...SPRITES.f3, leftPct: 49.5, bottomPct: 0.0, heightPct: 13.0, wave: 3, flip: true, baseLean: 1 },
  { ...SPRITES.f4, leftPct: 57.5, bottomPct: 1.0, heightPct: 12.0, wave: 1, baseLean: 2 },
  { ...SPRITES.f2, leftPct: 64.0, bottomPct: 5.5, heightPct: 12.5, wave: 2, flip: true, baseLean: -1 },
  { ...SPRITES.f3, leftPct: 73.5, bottomPct: 2.5, heightPct: 13.8, wave: 3, baseLean: 1 },
  { ...SPRITES.f1, leftPct: 77.5, bottomPct: 7.0, heightPct: 11.2, wave: 1, flip: true, baseLean: -2 },
  { ...SPRITES.f4, leftPct: 86.5, bottomPct: 2.0, heightPct: 13.0, wave: 2, baseLean: 2 },
];

export default function MeadowFloraLayer({ layer }: { layer: "mid" | "front" }) {
  const items = layer === "mid" ? MID_FLORA : FRONT_FLORA;

  return (
    <>
      {items.map((item, idx) => {
        const delay = -(item.leftPct * 0.065 + idx * 0.43);
        const poseTransform = `${item.flip ? "scaleX(-1) " : ""}${
          item.baseLean ? `rotate(${item.baseLean}deg)` : ""
        }`.trim();

        return (
          <div
            key={`${layer}-${idx}`}
            className="flora-anchor"
            style={{
              left: `${item.leftPct}%`,
              bottom: `${item.bottomPct}%`,
              height: `${item.heightPct}%`,
              opacity: item.opacity ?? 1,
              transform: poseTransform || undefined,
            }}
          >
            <Image
              unoptimized
              src={item.src}
              alt=""
              width={item.w}
              height={item.h}
              loading="eager"
              className="flora-item"
              style={
                item.still
                  ? { willChange: "auto" }
                  : {
                      animation: `flora-breeze-${item.wave} ${WAVE_DURATIONS[item.wave]} ease-in-out ${delay.toFixed(2)}s infinite`,
                    }
              }
            />
          </div>
        );
      })}
    </>
  );
}
