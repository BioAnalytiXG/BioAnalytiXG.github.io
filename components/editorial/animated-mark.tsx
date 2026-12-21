type Dot = readonly [x: number, y: number, diameter: number];

// Each original stroke rolls up into a dot, moves twice, then unfolds.
const strokes: readonly [path: string, cluster: Dot, scatter: Dot][] = [
  [
    "M30 5.5C32.92 5.5 35.83 5.5 38.75 5.5 41.67 5.5 44.58 5.5 47.5 5.5 53.33 5.5 59.17 5.5 65 5.5",
    [46, 16, 12],
    [15, 16, 13],
  ],
  [
    "M65 5.5C73.83 5.53 82.67 5.57 91.5 5.6 110 6 118 17 116.5 30 115.5 39 110 43 101 46.5",
    [74, 17, 29],
    [63, 13, 16],
  ],
  [
    "M101 46.5C119 50 122.8 60 120.5 72 119.25 79 116.13 83.25 110.69 85.88 105.25 88.5 97.5 89.5 87 90",
    [100, 39, 14],
    [101, 19, 10],
  ],
  [
    "M82 75C83.5 80.83 85 86.67 86.5 92.5 90 111 66 116 61.6 100",
    [92, 73, 34],
    [110, 51, 17],
  ],
  [
    "M61.6 100C58.13 89.33 54.67 78.67 51.2 68 58.67 68 66.13 68 73.6 68 81.07 68 88.53 68 96 68",
    [69, 97, 11],
    [95, 81, 22],
  ],
  [
    "M65 5.5C69.8 24.27 74.6 43.03 79.4 61.8",
    [67, 49, 10],
    [85, 37, 24],
  ],
  [
    "M61.4 19.8C64.7 33.8 68 47.8 71.3 61.8",
    [45, 38, 19],
    [44, 36, 13],
  ],
  [
    "M73.4 74.2C74.7 79.47 76 84.73 77.3 90 78.5 95 76.6 99.3 73.7 101.7",
    [53, 67, 25],
    [65, 61, 34],
  ],
  [
    "M25.6 36.75C34.65 36.75 43.7 36.75 52.75 36.75",
    [24, 32, 8],
    [24, 43, 14],
  ],
  [
    "M11.4 68.5C16.73 68.5 22.07 68.5 27.4 68.5 32.73 68.5 38.07 68.5 43.4 68.5",
    [21, 60, 24],
    [19, 73, 27],
  ],
  [
    "M8.6 103.75C13.12 103.75 17.63 103.75 22.15 103.75 24.41 103.75 26.67 103.75 28.92 103.75 31.18 103.75 33.44 103.75 35.7 103.75",
    [32, 91, 16],
    [45, 94, 12],
  ],
];

const terminals = [
  ["30 5.5", 3.38, 3.1],
  ["20.1 36.75", 1.05, 2.1],
  ["11.4 68.5", 3.38, 3.1],
  ["3.1 103.75", 1.05, 2.1],
  ["96 68", 1.05, 2.1],
] as const;

function ring(index: number): Dot {
  const angle = (2 * Math.PI * index) / strokes.length - 2.2;
  return [
    62 + 40 * Math.cos(angle),
    56 + 40 * Math.sin(angle),
    7 + 1.35 * index,
  ];
}

// Match the original cubic commands so SVG can interpolate each stroke.
// A short segment with round caps stays visible even at the smallest sizes.
function dotPath(path: string, [x, y]: Dot) {
  const segments = path.split("C")[1].split(" ").length / 6;
  const point = [x.toFixed(2), y.toFixed(2)].join(" ");
  const end = [(x + 0.01).toFixed(2), y.toFixed(2)].join(" ");
  return "M" + point + "C" + (point + " ").repeat(segments * 3 - 1) + end;
}

// Hold each drawing briefly and ease between them once per mount.
const order = [0, 0, 1, 1, 2, 2, 3, 3, 0, 0] as const;
const timing = {
  dur: "3.2s",
  fill: "freeze",
  calcMode: "spline",
  keyTimes: "0;.04;.19;.30;.45;.56;.71;.82;.97;1",
  keySplines: order
    .slice(1)
    .map((id, i) => (id === order[i] ? "0 0 1 1" : ".68 0 .32 1"))
    .join(";"),
} as const;

function values(start: string | number, ...steps: (string | number)[]) {
  const frames = [start, ...steps];
  return order.map((index) => frames[index]).join(";");
}

export function AnimatedMark() {
  return (
    <svg viewBox="0 0 124 112" aria-hidden="true">
      {strokes.map(([path, cluster, scatter], i) => {
        const dots = [cluster, scatter, ring(i)];
        return (
          <path key={path} d={path} strokeWidth={3.3}>
            <animate
              {...timing}
              attributeName="d"
              values={values(path, ...dots.map((dot) => dotPath(path, dot)))}
            />
            <animate
              {...timing}
              attributeName="stroke-width"
              values={values(3.3, ...dots.map((dot) => dot[2]))}
            />
          </path>
        );
      })}
      <g fill="var(--sage)">
        {terminals.map(([position, radius, width]) => (
          <circle
            key={position}
            transform={`translate(${position})`}
            r={radius}
            strokeWidth={width}
          >
            <animateTransform
              {...timing}
              attributeName="transform"
              type="translate"
              values={values(position, "62 56", "62 56", "62 56")}
            />
            <animate {...timing} attributeName="r" values={values(radius, 0, 0, 0)} />
            <animate
              {...timing}
              attributeName="stroke-width"
              values={values(width, 0, 0, 0)}
            />
          </circle>
        ))}
      </g>
    </svg>
  );
}
