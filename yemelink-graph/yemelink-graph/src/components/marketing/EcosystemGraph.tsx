"use client";

/**
 * EcosystemGraph — the hero's signature element.
 *
 * The idea: don't illustrate "Africa" and don't illustrate "a graph" —
 * illustrate them as the same object, because that IS the product thesis.
 * Nodes sit at stylized hub-city positions (Casablanca, Dakar, Lagos, Accra,
 * Kinshasa, Addis Ababa, Nairobi, Johannesburg...) and are wired together
 * like a knowledge graph, gold nodes = verified businesses, azure = pending.
 * On mount, edges draw themselves in, then nodes settle — one orchestrated
 * moment rather than continuous ambient motion (which reads as decorative).
 */

type Node = { id: string; x: number; y: number; r: number; kind: "verified" | "pending"; label?: string };
type Edge = [string, string];

const NODES: Node[] = [
  { id: "casablanca", x: 88, y: 58, r: 5, kind: "verified", label: "Casablanca" },
  { id: "dakar", x: 34, y: 148, r: 6, kind: "verified", label: "Dakar" },
  { id: "accra", x: 108, y: 236, r: 7, kind: "verified", label: "Accra" },
  { id: "lagos", x: 150, y: 226, r: 11, kind: "verified", label: "Lagos" },
  { id: "abidjan", x: 78, y: 214, r: 5, kind: "pending" },
  { id: "cairo", x: 342, y: 66, r: 8, kind: "verified", label: "Cairo" },
  { id: "addis", x: 332, y: 226, r: 7, kind: "verified", label: "Addis Ababa" },
  { id: "nairobi", x: 322, y: 288, r: 9, kind: "verified", label: "Nairobi" },
  { id: "kigali", x: 288, y: 300, r: 5, kind: "pending" },
  { id: "dar", x: 330, y: 336, r: 5, kind: "pending" },
  { id: "kinshasa", x: 216, y: 320, r: 6, kind: "verified", label: "Kinshasa" },
  { id: "luanda", x: 190, y: 372, r: 5, kind: "pending" },
  { id: "lusaka", x: 250, y: 400, r: 5, kind: "pending" },
  { id: "joburg", x: 258, y: 468, r: 9, kind: "verified", label: "Johannesburg" },
  { id: "capetown", x: 222, y: 518, r: 6, kind: "verified", label: "Cape Town" },
];

const EDGES: Edge[] = [
  ["lagos", "accra"], ["lagos", "abidjan"], ["lagos", "dakar"], ["lagos", "casablanca"],
  ["lagos", "kinshasa"], ["lagos", "cairo"], ["lagos", "nairobi"], ["lagos", "addis"],
  ["cairo", "addis"], ["addis", "nairobi"], ["nairobi", "kigali"], ["nairobi", "dar"],
  ["nairobi", "joburg"], ["kinshasa", "luanda"], ["kinshasa", "lusaka"], ["lusaka", "joburg"],
  ["joburg", "capetown"], ["luanda", "capetown"], ["dakar", "abidjan"], ["accra", "abidjan"],
];

export function EcosystemGraph() {
  return (
    <svg
      viewBox="0 0 400 560"
      className="h-full w-full"
      role="img"
      aria-label="Stylized map of Africa rendered as a network graph of connected businesses across major hub cities"
    >
      <defs>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E7A33E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E7A33E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="150" cy="226" r="70" fill="url(#hubGlow)" />

      {EDGES.map(([a, b], i) => {
        const from = NODES.find((n) => n.id === a)!;
        const to = NODES.find((n) => n.id === b)!;
        return (
          <line
            key={`${a}-${b}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="#E7A33E"
            strokeOpacity="0.28"
            strokeWidth="1"
            className="graph-edge"
            style={{ animationDelay: `${i * 45}ms` }}
          />
        );
      })}

      {NODES.map((n, i) => (
        <g key={n.id} className="graph-node" style={{ animationDelay: `${400 + i * 60}ms` }}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.kind === "verified" ? "#E7A33E" : "#3E86E8"}
            fillOpacity={n.kind === "verified" ? 1 : 0.85}
          />
          {n.label && (
            <text
              x={n.x + n.r + 6}
              y={n.y + 3}
              fill="#9AA0AC"
              fontSize="9"
              fontFamily="var(--font-mono)"
              className="hidden md:block"
            >
              {n.label}
            </text>
          )}
        </g>
      ))}

      <style>{`
        .graph-edge {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          pathLength: 1;
          animation: draw 900ms var(--ease-signature, cubic-bezier(0.16,1,0.3,1)) forwards;
        }
        .graph-node {
          opacity: 0;
          transform-origin: center;
          transform-box: fill-box;
          animation: pop 520ms cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pop {
          from { opacity: 0; transform: scale(0.4); }
          to { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .graph-edge, .graph-node { animation: none !important; opacity: 1; stroke-dashoffset: 0; }
        }
      `}</style>
    </svg>
  );
}
