"use client";

import { useEffect, useRef } from "react";

/* ============================================================
   Kodevio Living Grass & Flower Canvas Overlay
   - Transparent HTML5 Canvas 2D overlay positioned above meadow.png
   - Background photograph remains completely static (never redrawn)
   - Procedural gentle wind field with traveling gust wave
   - Physically realistic blade bending from anchored root
   - Small, proportional field daisies matching the photograph
   - Delta-time requestAnimationFrame loop, paused when off-screen
   - Respects prefers-reduced-motion (single still frame)
   - Capped DPR scaling for lightweight 60 FPS performance
   ============================================================ */

interface BladeData {
  c1: [number, number];
  c2: [number, number];
  tip: [number, number];
  c3: [number, number];
  c4: [number, number];
  sx: number;
  sy: number;
  fill: string;
}

interface GrassTemplate {
  sig?: string;
  blades: BladeData[];
  filament: { cp: [number, number]; tip: [number, number] } | null;
}

interface GrassInstance {
  x: number;
  scale: number;
  dur: number;
  delay: number;
  lean: number;
  tIdx: number;
}


const GRASS_TEMPLATES: GrassTemplate[] = [
  {
    "sig": "8.6,-87|-12.2,-101.2|15.8,-115.5|-19.4,-129.8",
    "blades": [
      {
        "c1": [
          3.4,
          -18.2
        ],
        "c2": [
          12,
          -47.9
        ],
        "tip": [
          8.6,
          -87
        ],
        "c3": [
          3.6,
          -60
        ],
        "c4": [
          2.2,
          -33.1
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          -4.8,
          -21.2
        ],
        "c2": [
          -17,
          -55.7
        ],
        "tip": [
          -12.2,
          -101.2
        ],
        "c3": [
          -5.1,
          -69.9
        ],
        "c4": [
          -3.1,
          -38.5
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          6.2,
          -24.1
        ],
        "c2": [
          22,
          -63.5
        ],
        "tip": [
          15.8,
          -115.5
        ],
        "c3": [
          6.6,
          -79.7
        ],
        "c4": [
          4,
          -43.9
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          -7.6,
          -27.1
        ],
        "c2": [
          -27,
          -71.4
        ],
        "tip": [
          -19.4,
          -129.8
        ],
        "c3": [
          -8.1,
          -89.5
        ],
        "c4": [
          -4.9,
          -49.3
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      }
    ],
    "filament": {
      "cp": [
        5,
        -67.5
      ],
      "tip": [
        10,
        -150
      ]
    }
  },
  {
    "sig": "8.6,-124.7|-12.2,-145.1|15.8,-165.6|-19.4,-186",
    "blades": [
      {
        "c1": [
          3.4,
          -26.1
        ],
        "c2": [
          12,
          -68.6
        ],
        "tip": [
          8.6,
          -124.7
        ],
        "c3": [
          3.6,
          -86
        ],
        "c4": [
          2.2,
          -47.4
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          -4.8,
          -30.3
        ],
        "c2": [
          -17,
          -79.8
        ],
        "tip": [
          -12.2,
          -145.1
        ],
        "c3": [
          -5.1,
          -100.1
        ],
        "c4": [
          -3.1,
          -55.1
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          6.2,
          -34.6
        ],
        "c2": [
          22,
          -91.1
        ],
        "tip": [
          15.8,
          -165.6
        ],
        "c3": [
          6.6,
          -114.2
        ],
        "c4": [
          4,
          -62.9
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          -7.6,
          -38.9
        ],
        "c2": [
          -27,
          -102.3
        ],
        "tip": [
          -19.4,
          -186
        ],
        "c3": [
          -8.1,
          -128.3
        ],
        "c4": [
          -4.9,
          -70.7
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      }
    ],
    "filament": {
      "cp": [
        -5,
        -96.8
      ],
      "tip": [
        -10,
        -215
      ]
    }
  },
  {
    "sig": "8.6,-95.7|-12.2,-111.4|15.8,-127|-19.4,-142.7",
    "blades": [
      {
        "c1": [
          3.4,
          -20
        ],
        "c2": [
          12,
          -52.6
        ],
        "tip": [
          8.6,
          -95.7
        ],
        "c3": [
          3.6,
          -66
        ],
        "c4": [
          2.2,
          -36.4
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          -4.8,
          -23.3
        ],
        "c2": [
          -17,
          -61.3
        ],
        "tip": [
          -12.2,
          -111.4
        ],
        "c3": [
          -5.1,
          -76.8
        ],
        "c4": [
          -3.1,
          -42.3
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          6.2,
          -26.6
        ],
        "c2": [
          22,
          -69.9
        ],
        "tip": [
          15.8,
          -127
        ],
        "c3": [
          6.6,
          -87.7
        ],
        "c4": [
          4,
          -48.3
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          -7.6,
          -29.8
        ],
        "c2": [
          -27,
          -78.5
        ],
        "tip": [
          -19.4,
          -142.7
        ],
        "c3": [
          -8.1,
          -98.5
        ],
        "c4": [
          -4.9,
          -54.2
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      }
    ],
    "filament": {
      "cp": [
        5,
        -74.2
      ],
      "tip": [
        10,
        -165
      ]
    }
  },
  {
    "sig": "8.6,-142.1|-12.2,-165.4|15.8,-188.7|-19.4,-211.9",
    "blades": [
      {
        "c1": [
          3.4,
          -29.7
        ],
        "c2": [
          12,
          -78.2
        ],
        "tip": [
          8.6,
          -142.1
        ],
        "c3": [
          3.6,
          -98
        ],
        "c4": [
          2.2,
          -54
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      },
      {
        "c1": [
          -4.8,
          -34.6
        ],
        "c2": [
          -17,
          -91
        ],
        "tip": [
          -12.2,
          -165.4
        ],
        "c3": [
          -5.1,
          -114.1
        ],
        "c4": [
          -3.1,
          -62.8
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      },
      {
        "c1": [
          6.2,
          -39.4
        ],
        "c2": [
          22,
          -103.8
        ],
        "tip": [
          15.8,
          -188.7
        ],
        "c3": [
          6.6,
          -130.2
        ],
        "c4": [
          4,
          -71.7
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      },
      {
        "c1": [
          -7.6,
          -44.3
        ],
        "c2": [
          -27,
          -116.6
        ],
        "tip": [
          -19.4,
          -211.9
        ],
        "c3": [
          -8.1,
          -146.2
        ],
        "c4": [
          -4.9,
          -80.5
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      }
    ],
    "filament": {
      "cp": [
        -5,
        -110.2
      ],
      "tip": [
        -10,
        -245
      ]
    }
  },
  {
    "sig": "8.6,-107.3|-12.2,-124.9|15.8,-142.5|-19.4,-160",
    "blades": [
      {
        "c1": [
          3.4,
          -22.4
        ],
        "c2": [
          12,
          -59
        ],
        "tip": [
          8.6,
          -107.3
        ],
        "c3": [
          3.6,
          -74
        ],
        "c4": [
          2.2,
          -40.8
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          -4.8,
          -26.1
        ],
        "c2": [
          -17,
          -68.7
        ],
        "tip": [
          -12.2,
          -124.9
        ],
        "c3": [
          -5.1,
          -86.2
        ],
        "c4": [
          -3.1,
          -47.5
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          6.2,
          -29.8
        ],
        "c2": [
          22,
          -78.3
        ],
        "tip": [
          15.8,
          -142.5
        ],
        "c3": [
          6.6,
          -98.3
        ],
        "c4": [
          4,
          -54.1
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          -7.6,
          -33.4
        ],
        "c2": [
          -27,
          -88
        ],
        "tip": [
          -19.4,
          -160
        ],
        "c3": [
          -8.1,
          -110.4
        ],
        "c4": [
          -4.9,
          -60.8
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      }
    ],
    "filament": {
      "cp": [
        5,
        -83.2
      ],
      "tip": [
        10,
        -185
      ]
    }
  },
  {
    "sig": "8.6,-130.5|-12.2,-151.9|15.8,-173.2|-19.4,-194.6",
    "blades": [
      {
        "c1": [
          3.4,
          -27.3
        ],
        "c2": [
          12,
          -71.8
        ],
        "tip": [
          8.6,
          -130.5
        ],
        "c3": [
          3.6,
          -90
        ],
        "c4": [
          2.2,
          -49.6
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          -4.8,
          -31.7
        ],
        "c2": [
          -17,
          -83.5
        ],
        "tip": [
          -12.2,
          -151.9
        ],
        "c3": [
          -5.1,
          -104.8
        ],
        "c4": [
          -3.1,
          -57.7
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          6.2,
          -36.2
        ],
        "c2": [
          22,
          -95.3
        ],
        "tip": [
          15.8,
          -173.2
        ],
        "c3": [
          6.6,
          -119.5
        ],
        "c4": [
          4,
          -65.8
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          -7.6,
          -40.7
        ],
        "c2": [
          -27,
          -107
        ],
        "tip": [
          -19.4,
          -194.6
        ],
        "c3": [
          -8.1,
          -134.3
        ],
        "c4": [
          -4.9,
          -74
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      }
    ],
    "filament": {
      "cp": [
        -5,
        -101.2
      ],
      "tip": [
        -10,
        -225
      ]
    }
  },
  {
    "sig": "8.6,-92.8|-12.2,-108|15.8,-123.2|-19.4,-138.4",
    "blades": [
      {
        "c1": [
          3.4,
          -19.4
        ],
        "c2": [
          12,
          -51
        ],
        "tip": [
          8.6,
          -92.8
        ],
        "c3": [
          3.6,
          -64
        ],
        "c4": [
          2.2,
          -35.3
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          -4.8,
          -22.6
        ],
        "c2": [
          -17,
          -59.4
        ],
        "tip": [
          -12.2,
          -108
        ],
        "c3": [
          -5.1,
          -74.5
        ],
        "c4": [
          -3.1,
          -41
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          6.2,
          -25.7
        ],
        "c2": [
          22,
          -67.8
        ],
        "tip": [
          15.8,
          -123.2
        ],
        "c3": [
          6.6,
          -85
        ],
        "c4": [
          4,
          -46.8
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          -7.6,
          -28.9
        ],
        "c2": [
          -27,
          -76.1
        ],
        "tip": [
          -19.4,
          -138.4
        ],
        "c3": [
          -8.1,
          -95.5
        ],
        "c4": [
          -4.9,
          -52.6
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      }
    ],
    "filament": {
      "cp": [
        5,
        -72
      ],
      "tip": [
        10,
        -160
      ]
    }
  },
  {
    "sig": "8.6,-146.2|-12.2,-170.1|15.8,-194|-19.4,-218",
    "blades": [
      {
        "c1": [
          3.4,
          -30.5
        ],
        "c2": [
          12,
          -80.4
        ],
        "tip": [
          8.6,
          -146.2
        ],
        "c3": [
          3.6,
          -100.9
        ],
        "c4": [
          2.2,
          -55.5
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      },
      {
        "c1": [
          -4.8,
          -35.6
        ],
        "c2": [
          -17,
          -93.6
        ],
        "tip": [
          -12.2,
          -170.1
        ],
        "c3": [
          -5.1,
          -117.4
        ],
        "c4": [
          -3.1,
          -64.6
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      },
      {
        "c1": [
          6.2,
          -40.6
        ],
        "c2": [
          22,
          -106.7
        ],
        "tip": [
          15.8,
          -194
        ],
        "c3": [
          6.6,
          -133.9
        ],
        "c4": [
          4,
          -73.7
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      },
      {
        "c1": [
          -7.6,
          -45.6
        ],
        "c2": [
          -27,
          -119.9
        ],
        "tip": [
          -19.4,
          -218
        ],
        "c3": [
          -8.1,
          -150.4
        ],
        "c4": [
          -4.9,
          -82.8
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#61983a"
      }
    ],
    "filament": {
      "cp": [
        -5,
        -113.4
      ],
      "tip": [
        -10,
        -252
      ]
    }
  },
  {
    "sig": "8.6,-111.4|-12.2,-129.6|15.8,-147.8|-19.4,-166.1",
    "blades": [
      {
        "c1": [
          3.4,
          -23.3
        ],
        "c2": [
          12,
          -61.2
        ],
        "tip": [
          8.6,
          -111.4
        ],
        "c3": [
          3.6,
          -76.8
        ],
        "c4": [
          2.2,
          -42.3
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          -4.8,
          -27.1
        ],
        "c2": [
          -17,
          -71.3
        ],
        "tip": [
          -12.2,
          -129.6
        ],
        "c3": [
          -5.1,
          -89.4
        ],
        "c4": [
          -3.1,
          -49.2
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          6.2,
          -30.9
        ],
        "c2": [
          22,
          -81.3
        ],
        "tip": [
          15.8,
          -147.8
        ],
        "c3": [
          6.6,
          -102
        ],
        "c4": [
          4,
          -56.2
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      },
      {
        "c1": [
          -7.6,
          -34.7
        ],
        "c2": [
          -27,
          -91.3
        ],
        "tip": [
          -19.4,
          -166.1
        ],
        "c3": [
          -8.1,
          -114.6
        ],
        "c4": [
          -4.9,
          -63.1
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#397b33"
      }
    ],
    "filament": {
      "cp": [
        5,
        -86.4
      ],
      "tip": [
        10,
        -192
      ]
    }
  },
  {
    "sig": "8.6,-133.4|-12.2,-155.2|15.8,-177.1|-19.4,-198.9",
    "blades": [
      {
        "c1": [
          3.4,
          -27.9
        ],
        "c2": [
          12,
          -73.4
        ],
        "tip": [
          8.6,
          -133.4
        ],
        "c3": [
          3.6,
          -92
        ],
        "c4": [
          2.2,
          -50.7
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          -4.8,
          -32.4
        ],
        "c2": [
          -17,
          -85.4
        ],
        "tip": [
          -12.2,
          -155.2
        ],
        "c3": [
          -5.1,
          -107.1
        ],
        "c4": [
          -3.1,
          -59
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          6.2,
          -37
        ],
        "c2": [
          22,
          -97.4
        ],
        "tip": [
          15.8,
          -177.1
        ],
        "c3": [
          6.6,
          -122.2
        ],
        "c4": [
          4,
          -67.3
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      },
      {
        "c1": [
          -7.6,
          -41.6
        ],
        "c2": [
          -27,
          -109.4
        ],
        "tip": [
          -19.4,
          -198.9
        ],
        "c3": [
          -8.1,
          -137.3
        ],
        "c4": [
          -4.9,
          -75.6
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#4c8a35"
      }
    ],
    "filament": {
      "cp": [
        -5,
        -103.5
      ],
      "tip": [
        -10,
        -230
      ]
    }
  },
  {
    "sig": "8.6,-99.8|-12.2,-116.1|15.8,-132.4|-19.4,-148.8",
    "blades": [
      {
        "c1": [
          3.4,
          -20.8
        ],
        "c2": [
          12,
          -54.9
        ],
        "tip": [
          8.6,
          -99.8
        ],
        "c3": [
          3.6,
          -68.8
        ],
        "c4": [
          2.2,
          -37.9
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          -4.8,
          -24.3
        ],
        "c2": [
          -17,
          -63.9
        ],
        "tip": [
          -12.2,
          -116.1
        ],
        "c3": [
          -5.1,
          -80.1
        ],
        "c4": [
          -3.1,
          -44.1
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          6.2,
          -27.7
        ],
        "c2": [
          22,
          -72.8
        ],
        "tip": [
          15.8,
          -132.4
        ],
        "c3": [
          6.6,
          -91.4
        ],
        "c4": [
          4,
          -50.3
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      },
      {
        "c1": [
          -7.6,
          -31.1
        ],
        "c2": [
          -27,
          -81.8
        ],
        "tip": [
          -19.4,
          -148.8
        ],
        "c3": [
          -8.1,
          -102.7
        ],
        "c4": [
          -4.9,
          -56.5
        ],
        "sx": 0.42,
        "sy": 1,
        "fill": "#2f6c32"
      }
    ],
    "filament": {
      "cp": [
        5,
        -77.4
      ],
      "tip": [
        10,
        -172
      ]
    }
  }
];

const GRASS_INSTANCES: GrassInstance[] = [
  {
    "x": 20,
    "scale": 1,
    "dur": 4.5,
    "delay": -1,
    "lean": 3,
    "tIdx": 0
  },
  {
    "x": 104,
    "scale": 1,
    "dur": 5.8,
    "delay": -3,
    "lean": -3.8,
    "tIdx": 1
  },
  {
    "x": 226,
    "scale": 1,
    "dur": 4.9,
    "delay": -2.2,
    "lean": 4.6,
    "tIdx": 2
  },
  {
    "x": 346,
    "scale": 1,
    "dur": 6.4,
    "delay": -4.1,
    "lean": -3,
    "tIdx": 3
  },
  {
    "x": 492,
    "scale": 1,
    "dur": 5.3,
    "delay": -0.4,
    "lean": 3.8,
    "tIdx": 4
  },
  {
    "x": 625,
    "scale": 1,
    "dur": 6.1,
    "delay": -2.8,
    "lean": -4.6,
    "tIdx": 5
  },
  {
    "x": 785,
    "scale": 1,
    "dur": 4.7,
    "delay": -3.3,
    "lean": 3,
    "tIdx": 6
  },
  {
    "x": 930,
    "scale": 1,
    "dur": 6.5,
    "delay": -1.4,
    "lean": -3.8,
    "tIdx": 7
  },
  {
    "x": 1082,
    "scale": 1,
    "dur": 5.1,
    "delay": -3.7,
    "lean": 4.6,
    "tIdx": 8
  },
  {
    "x": 1232,
    "scale": 1,
    "dur": 6.3,
    "delay": -0.7,
    "lean": -3,
    "tIdx": 9
  },
  {
    "x": 1400,
    "scale": 1,
    "dur": 5.5,
    "delay": -2.5,
    "lean": 3.8,
    "tIdx": 10
  },
  {
    "x": 62,
    "scale": 0.58,
    "dur": 2.8,
    "delay": 0,
    "lean": 5.8,
    "tIdx": 0
  },
  {
    "x": 178,
    "scale": 0.72,
    "dur": 3.22,
    "delay": -1.13,
    "lean": -6.6,
    "tIdx": 1
  },
  {
    "x": 286,
    "scale": 0.64,
    "dur": 3.64,
    "delay": -2.26,
    "lean": 7.5,
    "tIdx": 2
  },
  {
    "x": 406,
    "scale": 0.82,
    "dur": 4.06,
    "delay": -3.39,
    "lean": -5.8,
    "tIdx": 3
  },
  {
    "x": 548,
    "scale": 0.55,
    "dur": 4.48,
    "delay": -4.52,
    "lean": 6.6,
    "tIdx": 4
  },
  {
    "x": 675,
    "scale": 0.76,
    "dur": 2.8,
    "delay": -0.25,
    "lean": -7.5,
    "tIdx": 5
  },
  {
    "x": 846,
    "scale": 0.61,
    "dur": 3.22,
    "delay": -1.38,
    "lean": 5.8,
    "tIdx": 6
  },
  {
    "x": 974,
    "scale": 0.88,
    "dur": 3.64,
    "delay": -2.51,
    "lean": -6.6,
    "tIdx": 7
  },
  {
    "x": 1146,
    "scale": 0.58,
    "dur": 4.06,
    "delay": -3.64,
    "lean": 7.5,
    "tIdx": 8
  },
  {
    "x": 1268,
    "scale": 0.72,
    "dur": 4.48,
    "delay": -4.77,
    "lean": -5.8,
    "tIdx": 9
  },
  {
    "x": 1372,
    "scale": 0.64,
    "dur": 2.8,
    "delay": -0.5,
    "lean": 6.6,
    "tIdx": 10
  },
  {
    "x": 48,
    "scale": 0.82,
    "dur": 3.22,
    "delay": -1.63,
    "lean": -7.5,
    "tIdx": 0
  },
  {
    "x": 142,
    "scale": 0.55,
    "dur": 3.64,
    "delay": -2.76,
    "lean": 5.8,
    "tIdx": 1
  },
  {
    "x": 262,
    "scale": 0.76,
    "dur": 4.06,
    "delay": -3.89,
    "lean": -6.6,
    "tIdx": 2
  },
  {
    "x": 324,
    "scale": 0.61,
    "dur": 4.48,
    "delay": -5.02,
    "lean": 7.5,
    "tIdx": 3
  },
  {
    "x": 388,
    "scale": 0.88,
    "dur": 2.8,
    "delay": -0.75,
    "lean": -5.8,
    "tIdx": 4
  },
  {
    "x": 462,
    "scale": 0.58,
    "dur": 3.22,
    "delay": -1.88,
    "lean": 6.6,
    "tIdx": 5
  },
  {
    "x": 526,
    "scale": 0.72,
    "dur": 3.64,
    "delay": -3.01,
    "lean": -7.5,
    "tIdx": 6
  },
  {
    "x": 592,
    "scale": 0.64,
    "dur": 4.06,
    "delay": -4.14,
    "lean": 5.8,
    "tIdx": 7
  },
  {
    "x": 742,
    "scale": 0.82,
    "dur": 4.48,
    "delay": -5.27,
    "lean": -6.6,
    "tIdx": 8
  },
  {
    "x": 824,
    "scale": 0.55,
    "dur": 2.8,
    "delay": -1,
    "lean": 7.5,
    "tIdx": 9
  },
  {
    "x": 890,
    "scale": 0.76,
    "dur": 3.22,
    "delay": -2.13,
    "lean": -5.8,
    "tIdx": 10
  },
  {
    "x": 1038,
    "scale": 0.61,
    "dur": 3.64,
    "delay": -3.26,
    "lean": 6.6,
    "tIdx": 0
  },
  {
    "x": 1114,
    "scale": 0.88,
    "dur": 4.06,
    "delay": -4.39,
    "lean": -7.5,
    "tIdx": 1
  },
  {
    "x": 1200,
    "scale": 0.58,
    "dur": 4.48,
    "delay": -0.12,
    "lean": 5.8,
    "tIdx": 2
  },
  {
    "x": 1264,
    "scale": 0.72,
    "dur": 2.8,
    "delay": -1.25,
    "lean": -6.6,
    "tIdx": 3
  },
  {
    "x": 1344,
    "scale": 0.64,
    "dur": 3.22,
    "delay": -2.38,
    "lean": 7.5,
    "tIdx": 4
  },
  {
    "x": 1420,
    "scale": 0.82,
    "dur": 3.64,
    "delay": -3.51,
    "lean": -5.8,
    "tIdx": 5
  },
  {
    "x": 202,
    "scale": 0.55,
    "dur": 4.06,
    "delay": -4.64,
    "lean": 6.6,
    "tIdx": 6
  }
];

const BLADE_COLORS = ["#397b33", "#4c8a35", "#2f6c32", "#61983a"];

// Pre-computed blade instances bucketed by color for single-pass batched fills
interface FlatBlade {
  plantIdx: number;
  bladeIdx: number;
  tIdx: number;
}

const BLADE_BUCKETS: FlatBlade[][] = [[], [], [], []];
for (let pIdx = 0; pIdx < GRASS_INSTANCES.length; pIdx++) {
  const inst = GRASS_INSTANCES[pIdx];
  const tmpl = GRASS_TEMPLATES[inst.tIdx];
  if (!tmpl) continue;
  for (let bIdx = 0; bIdx < tmpl.blades.length; bIdx++) {
    const b = tmpl.blades[bIdx];
    const cIdx = BLADE_COLORS.indexOf(b.fill);
    if (cIdx !== -1) {
      BLADE_BUCKETS[cIdx].push({ plantIdx: pIdx, bladeIdx: bIdx, tIdx: inst.tIdx });
    }
  }
}
// Gentle natural wind field calculation
function getWind(x: number, t: number, W: number): number {
  // Gentle rolling gust front travelling left-to-right (period ~14s)
  const gustPhase = (x / Math.max(1, W) - t * 0.07) * Math.PI * 2;
  const gust = Math.sin(gustPhase) * 0.038 + Math.sin(gustPhase * 2.2 + 1.1) * 0.018;
  // Ambient natural breeze
  const breeze = Math.sin(t * 0.85 + x * 0.0025) * 0.03 + Math.sin(t * 1.45 - x * 0.004 + 0.9) * 0.016;
  return gust + breeze;
}

interface PhotoFlower {
  id: number;
  cx: number;
  cy: number;
  size: number;
  stemLen: number;
  phase: number;
  lean: number;
  freq: number;
}

interface PhotoGrassBlade {
  cx: number;
  cy: number;
  h: number;
  w: number;
  lean: number;
  color: string;
  phase: number;
  freq: number;
}

// 29 photorealistic front-view daisies across meadow depth matching the master photograph
// Sorted by cy ascending so distant midground flowers render behind foreground flowers
const PHOTO_FLOWERS: PhotoFlower[] = [
  // Distant Hill Blooms (cy: 764 - 974) — delicate & small to match true perspective depth
  { id: 4, cx: 268, cy: 764, size: 26, stemLen: 16, phase: 0.8, lean: 0.02, freq: 1.25 },
  { id: 4, cx: 635, cy: 830, size: 28, stemLen: 18, phase: 2.1, lean: -0.03, freq: 1.22 },
  { id: 3, cx: 2179, cy: 869, size: 30, stemLen: 20, phase: 4.5, lean: 0.03, freq: 1.20 },
  { id: 4, cx: 2335, cy: 852, size: 30, stemLen: 20, phase: 1.7, lean: -0.02, freq: 1.18 },
  { id: 3, cx: 2343, cy: 974, size: 34, stemLen: 22, phase: 3.4, lean: 0.02, freq: 1.15 },

  // Midground Left Blooms (cy: 1008 - 1101)
  { id: 4, cx: 745, cy: 1014, size: 52, stemLen: 36, phase: 1.2, lean: 0.03, freq: 1.12 },
  { id: 5, cx: 949, cy: 1008, size: 54, stemLen: 38, phase: 3.8, lean: -0.03, freq: 1.10 },
  { id: 5, cx: 693, cy: 1062, size: 58, stemLen: 40, phase: 2.5, lean: -0.02, freq: 1.08 },
  { id: 4, cx: 856, cy: 1057, size: 58, stemLen: 40, phase: 5.0, lean: 0.04, freq: 1.07 },
  { id: 3, cx: 976, cy: 1101, size: 68, stemLen: 46, phase: 0.4, lean: -0.02, freq: 1.05 },
  { id: 5, cx: 1091, cy: 1066, size: 72, stemLen: 50, phase: 4.2, lean: 0.03, freq: 1.04 }, // Left of logo

  // Midground Right Blooms (cy: 1046 - 1141)
  { id: 6, cx: 1838, cy: 1060, size: 60, stemLen: 42, phase: 1.9, lean: -0.04, freq: 1.06 },
  { id: 4, cx: 1941, cy: 1046, size: 58, stemLen: 40, phase: 3.3, lean: 0.02, freq: 1.05 },
  { id: 5, cx: 2174, cy: 1047, size: 60, stemLen: 42, phase: 4.8, lean: -0.02, freq: 1.03 },
  { id: 6, cx: 2250, cy: 1048, size: 60, stemLen: 42, phase: 2.7, lean: 0.03, freq: 1.02 },
  { id: 3, cx: 1763, cy: 1101, size: 70, stemLen: 48, phase: 0.9, lean: 0.02, freq: 1.02 },
  { id: 4, cx: 1643, cy: 1141, size: 74, stemLen: 52, phase: 5.2, lean: -0.03, freq: 1.00 }, // Right of logo

  // Foreground Left Blooms (cy: 1169 - 1420)
  { id: 6, cx: 789, cy: 1169, size: 90, stemLen: 65, phase: 3.1, lean: 0.03, freq: 0.98 },
  { id: 1, cx: 564, cy: 1220, size: 105, stemLen: 75, phase: 1.4, lean: -0.03, freq: 0.95 },
  { id: 5, cx: 615, cy: 1230, size: 102, stemLen: 72, phase: 4.6, lean: 0.04, freq: 0.94 },
  { id: 3, cx: 938, cy: 1356, size: 120, stemLen: 88, phase: 2.8, lean: -0.02, freq: 0.92 },
  { id: 5, cx: 809, cy: 1398, size: 125, stemLen: 92, phase: 0.3, lean: 0.03, freq: 0.90 },
  { id: 4, cx: 1141, cy: 1420, size: 118, stemLen: 85, phase: 3.9, lean: -0.03, freq: 0.89 },

  // Foreground Right Blooms (cy: 1256 - 1458)
  { id: 3, cx: 1814, cy: 1256, size: 105, stemLen: 75, phase: 1.1, lean: -0.03, freq: 0.96 },
  { id: 2, cx: 2386, cy: 1268, size: 122, stemLen: 90, phase: 4.3, lean: 0.03, freq: 0.93 },
  { id: 1, cx: 2288, cy: 1294, size: 120, stemLen: 88, phase: 2.4, lean: -0.04, freq: 0.92 },
  { id: 6, cx: 2309, cy: 1274, size: 112, stemLen: 80, phase: 5.6, lean: 0.02, freq: 0.93 },
  { id: 2, cx: 2485, cy: 1411, size: 138, stemLen: 100, phase: 1.8, lean: -0.03, freq: 0.88 },
  { id: 1, cx: 1382, cy: 1458, size: 145, stemLen: 105, phase: 0.0, lean: 0.02, freq: 0.86 }, // Center hero
];

// Naturally proportioned moving grass blades matching real meadow height
const PHOTO_GRASS_BLADES: PhotoGrassBlade[] = [
  // Midground right grass blades (natural 55-70px height)
  { cx: 1941, cy: 1046, h: 65, w: 1.9, lean: 0.05, color: "#326e2e", phase: 2.9, freq: 1.18 },
  { cx: 2174, cy: 1047, h: 70, w: 2.0, lean: 0.04, color: "#387d33", phase: 1.8, freq: 1.14 },
  { cx: 2250, cy: 1048, h: 68, w: 1.9, lean: -0.03, color: "#387d33", phase: 4.5, freq: 1.15 },
  { cx: 1952, cy: 1055, h: 56, w: 1.7, lean: -0.04, color: "#2d6329", phase: 5.1, freq: 1.22 },
  { cx: 2162, cy: 1055, h: 62, w: 1.8, lean: -0.05, color: "#2e682a", phase: 3.6, freq: 1.18 },
  { cx: 2262, cy: 1058, h: 60, w: 1.8, lean: 0.05, color: "#2e682a", phase: 0.3, freq: 1.20 },
  { cx: 1838, cy: 1060, h: 68, w: 2.0, lean: -0.04, color: "#326e2e", phase: 4.2, freq: 1.15 },
  { cx: 1848, cy: 1070, h: 58, w: 1.8, lean: 0.03, color: "#2d6329", phase: 0.7, freq: 1.20 },
  // Foreground left grass blades (natural 70-82px height)
  { cx: 730, cy: 1220, h: 76, w: 2.2, lean: -0.03, color: "#34782f", phase: 2.2, freq: 1.05 },
  { cx: 739, cy: 1236, h: 82, w: 2.4, lean: 0.04, color: "#3e8a37", phase: 1.5, freq: 1.00 },
  { cx: 755, cy: 1245, h: 72, w: 2.1, lean: 0.06, color: "#45963e", phase: 3.1, freq: 1.10 }
];

export default function LivingGrass() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Preload the 6 front-view photorealistic daisy cutouts
    const flowerImages: (HTMLImageElement | null)[] = [];
    for (let i = 1; i <= 6; i++) {
      const img = new Image();
      img.src = `/hero/flowers/front-${i}.png`;
      flowerImages[i] = img;
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      if (!width || !height) return;

      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      
    }

    const ro = new ResizeObserver(() => {
      resize();
    });
    ro.observe(canvas);
    resize();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Render one animation frame
    function draw(time: number) {
      if (!ctx || width === 0 || height === 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Coordinate scaling relative to original 1440x640 design
      const scaleH = (height / 640) * 1.06;
      const isMobile = width < 600;

      // ----------------------------------------------------
      // 1. Draw Grass Plants (Batched by Color)
      // ----------------------------------------------------
      const totalGrass = GRASS_INSTANCES.length;
      const stepGrass = isMobile ? 2 : 1; // airy spacing on small screens

      // Pre-compute plant cluster sway angles
      const plantAngles = new Float32Array(totalGrass);
      for (let i = 0; i < totalGrass; i++) {
        const inst = GRASS_INSTANCES[i];
        const x0 = (inst.x / 1440) * width;
        const wind = getWind(x0, time, width);
        const harmonic = Math.sin((time - inst.delay) * ((Math.PI * 2) / inst.dur)) * 0.025;
        plantAngles[i] = (inst.lean * Math.PI) / 180 + wind + harmonic;
      }

      // Draw all blades in 4 single-pass color batches
      ctx.globalAlpha = 0.58;
      for (let c = 0; c < 4; c++) {
        const bucket = BLADE_BUCKETS[c];
        if (!bucket.length) continue;
        ctx.fillStyle = BLADE_COLORS[c];
        ctx.beginPath();
        for (let k = 0; k < bucket.length; k++) {
          const item = bucket[k];
          if (isMobile && item.plantIdx % 2 !== 0) continue;
          const inst = GRASS_INSTANCES[item.plantIdx];
          const tmpl = GRASS_TEMPLATES[item.tIdx];
          const b = tmpl.blades[item.bladeIdx];

          const x0 = (inst.x / 1440) * width;
          const y0 = height;
          const S = inst.scale * scaleH;

          const flutter = Math.sin(time * (2.1 + item.bladeIdx * 0.4) + inst.delay * 2 + item.bladeIdx) * 0.012;
          const theta = plantAngles[item.plantIdx] + flutter;

          const tipBaseX = b.tip[0] * b.sx * S;
          const tipBaseY = b.tip[1] * b.sy * S;
          const Hb = Math.hypot(tipBaseX, tipBaseY);
          const alpha0 = Math.atan2(tipBaseX, -tipBaseY);

          const tipX = x0 + Hb * Math.sin(alpha0 + theta);
          const tipY = y0 - Hb * Math.cos(alpha0 + theta);

          const bendCp = (co: [number, number]) => {
            const bx = co[0] * b.sx * S;
            const by = co[1] * b.sy * S;
            const u = Math.min(1, Math.hypot(bx, by) / Math.max(1, Hb));
            const thetaMid = theta * Math.pow(u, 1.3);
            return [
              x0 + (bx * Math.cos(thetaMid) - by * Math.sin(thetaMid)),
              y0 + (bx * Math.sin(thetaMid) + by * Math.cos(thetaMid)),
            ];
          };

          const [c1x, c1y] = bendCp(b.c1);
          const [c2x, c2y] = bendCp(b.c2);
          const [c3x, c3y] = bendCp(b.c3);
          const [c4x, c4y] = bendCp(b.c4);

          ctx.moveTo(x0, y0);
          ctx.bezierCurveTo(c1x, c1y, c2x, c2y, tipX, tipY);
          ctx.bezierCurveTo(c3x, c3y, c4x, c4y, x0, y0);
        }
        ctx.fill();
      }

      // Draw all filaments in one single batched stroke
      ctx.strokeStyle = "#39773a";
      ctx.lineWidth = Math.max(1, 1.6 * scaleH);
      ctx.lineCap = "round";
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      for (let i = 0; i < totalGrass; i += stepGrass) {
        const inst = GRASS_INSTANCES[i];
        const tmpl = GRASS_TEMPLATES[inst.tIdx];
        if (!tmpl || !tmpl.filament) continue;
        const fil = tmpl.filament;
        const x0 = (inst.x / 1440) * width;
        const y0 = height;
        const S = inst.scale * scaleH;
        const plantAngle = plantAngles[i];

        const filTipX = fil.tip[0] * S;
        const filTipY = fil.tip[1] * S;
        const Hf = Math.hypot(filTipX, filTipY);
        const aFil = Math.atan2(filTipX, -filTipY);
        const fTipX = x0 + Hf * Math.sin(aFil + plantAngle);
        const fTipY = y0 - Hf * Math.cos(aFil + plantAngle);
        const fCpX = x0 + fil.cp[0] * S + Hf * 0.45 * Math.sin(plantAngle * 0.6);
        const fCpY = y0 + fil.cp[1] * S;

        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(fCpX, fCpY, fTipX, fTipY);
      }
      ctx.stroke();

      // ----------------------------------------------------
      // 2. Tall Moving Grass Blades (Marked by user)
      // ----------------------------------------------------
      const isNarrow = width < 650;
      const meadowWidth = width * (isNarrow ? 1.5 : 1.08);
      const meadowLeft = width * (isNarrow ? -0.25 : -0.04);
      const meadowHeight = meadowWidth * (1536 / 2752);
      const meadowBottom = height + 2;
      const flowerScale = meadowWidth / 2752;

      for (let i = 0; i < PHOTO_GRASS_BLADES.length; i++) {
        const b = PHOTO_GRASS_BLADES[i];
        const screenX = meadowLeft + (b.cx / 2752) * meadowWidth;
        const distFromBottom = ((1536 - b.cy) / 1536) * meadowHeight;
        const rootY = meadowBottom - distFromBottom;
        const rootX = screenX;

        if (rootX < -60 || rootX > width + 60) continue;

        const bladeH = b.h * flowerScale;
        const bladeW = Math.max(1.6, b.w * flowerScale);

        const wind = getWind(rootX, time, width) * 1.65;
        const sway = Math.sin(time * (2.2 * b.freq) + b.phase) * 0.055;
        const flutter = Math.sin(time * (4.2 * b.freq) + b.phase * 1.8) * 0.022;
        const theta = b.lean + wind + sway + flutter;

        const tipX = rootX + bladeH * Math.sin(theta);
        const tipY = rootY - bladeH * Math.cos(theta);

        const cpX = rootX + bladeH * 0.48 * Math.sin(theta * 0.72);
        const cpY = rootY - bladeH * 0.52;

        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.moveTo(rootX - bladeW / 2, rootY);
        ctx.quadraticCurveTo(cpX - bladeW * 0.28, cpY, tipX, tipY);
        ctx.quadraticCurveTo(cpX + bladeW * 0.28, cpY, rootX + bladeW / 2, rootY);
        ctx.closePath();
        ctx.fill();
      }

      // ----------------------------------------------------
      // 3. Photorealistic Front-View Daisies (29 Depth-Sorted Blooms)
      //    Observed natural kinematics: gust propagation, Euler stem bending,
      //    elastic head bobbing, and delicate blossom nodding.
      // ----------------------------------------------------
      for (let i = 0; i < PHOTO_FLOWERS.length; i++) {
        const f = PHOTO_FLOWERS[i];
        const img = flowerImages[f.id];
        if (!img || !img.complete || img.naturalWidth === 0) continue;

        // Exact screen position matching meadow.png plate coordinates
        const screenX = meadowLeft + (f.cx / 2752) * meadowWidth;
        const distFromBottom = ((1536 - f.cy) / 1536) * meadowHeight;
        const targetHeadY = meadowBottom - distFromBottom;

        // Skip if flower is outside visible viewport
        if (screenX < -90 || screenX > width + 90) continue;

        const renderSize = f.size * flowerScale;
        const stemHeight = f.stemLen * flowerScale;

        // Base anchor in the soil
        const rootX = screenX;
        const rootY = targetHeadY + stemHeight;

        // Aerodynamic wind force & stem elasticity
        const wind = getWind(rootX, time, width) * 1.55;
        // Natural pendular harmonic + vortex oscillation
        const primarySway = Math.sin(time * (1.85 * f.freq) + f.phase) * 0.055;
        const secondaryFlutter = Math.sin(time * (3.6 * f.freq) + f.phase * 1.7) * 0.022;
        const stemAngle = f.lean + wind + primarySway + secondaryFlutter;

        // Quadratic stem curvature
        const swayedHeadX = rootX + stemHeight * Math.sin(stemAngle);
        // Vertical dipping/bobbing as stem bends under wind load (elastic recovery)
        const bob = Math.sin(time * (3.2 * f.freq) + f.phase) * (3.8 * flowerScale * Math.abs(stemAngle));
        const swayedHeadY = (rootY - stemHeight * Math.cos(stemAngle)) + bob;

        const cpX = rootX + stemHeight * 0.44 * Math.sin(stemAngle * 0.68);
        const cpY = rootY - stemHeight * 0.52;

        // Stem lighting: midground stems slightly darker (#2b5c27), foreground stems crisper (#367a32)
        const isNear = f.cy > 1200;
        ctx.strokeStyle = isNear ? "#367a32" : "#2b5c27";
        ctx.lineWidth = Math.max(1.2, (isNear ? 2.4 : 1.7) * flowerScale);
        ctx.lineCap = "round";
        ctx.globalAlpha = isNear ? 0.88 : 0.72;
        ctx.beginPath();
        ctx.moveTo(rootX, rootY);
        ctx.quadraticCurveTo(cpX, cpY, swayedHeadX, swayedHeadY);
        ctx.stroke();

        // Flower head nods with stem + delicate high-frequency petal flutter
        const headNod = stemAngle * 0.86 + Math.sin(time * (4.5 * f.freq) + f.phase) * 0.026;
        ctx.globalAlpha = 1;
        ctx.save();
        ctx.translate(swayedHeadX, swayedHeadY);
        ctx.rotate(headNod);
        ctx.drawImage(
          img,
          -renderSize / 2,
          -renderSize / 2,
          renderSize,
          renderSize
        );
        ctx.restore();
      }

      ctx.globalAlpha = 1;
    }

    // Single still frame for prefers-reduced-motion
    if (reduceMotion) {
      draw(1.2);
      return () => {
        ro.disconnect();
      };
    }

    // Animation loop with delta time
    let lastTime = performance.now();
    let simTime = 0;

    function loop(now: number) {
      rafId = requestAnimationFrame(loop);
      if (!isVisible) return;

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      simTime += dt;

      draw(simTime);
    }

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        lastTime = performance.now();
      }
    });
    io.observe(canvas);

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="living-grass pointer-events-none"
    />
  );
}
