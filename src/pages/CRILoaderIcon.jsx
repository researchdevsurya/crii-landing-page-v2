import React from "react";

/**
 * CRI logo with static wordmark + animated constellation
 *
 * - Text stays fully static
 * - Only the right-side constellation animates
 * - Lines draw one after another
 * - Nodes light up in sequence
 * - Then the whole icon softly fades and restarts
 */

const NODES = [
  { x: 1527, y: 290 },
  { x: 1812, y: 350 },
  { x: 1812, y: 762 },
  { x: 1581, y: 826 },
  { x: 1473, y: 1086 },
  { x: 1370, y: 1288 },
  { x: 1455, y: 1618 },
];

const EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [3, 4],
  [4, 5],
  [5, 6],
];

const LETTERS = [
  {
    d: "M488 -16Q297 -16 180.5 103.0Q64 222 64 436V1248Q64 1504 165.5 1640.0Q267 1776 496 1776Q621 1776 718.5 1730.0Q816 1684 872.0 1592.5Q928 1501 928 1362V1058H578V1318Q578 1397 558.0 1424.5Q538 1452 496 1452Q447 1452 430.0 1416.5Q413 1381 413 1322V441Q413 368 434.5 338.0Q456 308 496 308Q541 308 559.5 345.0Q578 382 578 441V758H932V425Q932 193 815.0 88.5Q698 -16 488 -16Z",
    t: "translate(73.8 686) scale(0.2378 -0.2375)",
  },
  {
    d: "M30 0 200 1760H797L964 0H631L606 284H394L372 0ZM419 565H579L502 1460H486Z",
    t: "translate(304.7 686) scale(0.2378 -0.2375)",
  },
  {
    d: "M78 0V1760H618Q753 1760 822.0 1698.5Q891 1637 914.5 1526.5Q938 1416 938 1267Q938 1123 901.5 1037.0Q865 951 764 918Q847 901 880.5 835.5Q914 770 914 666V0H567V689Q567 766 535.5 784.5Q504 803 434 803V0ZM436 1108H521Q594 1108 594 1267Q594 1370 578.0 1402.0Q562 1434 518 1434H436Z",
    t: "translate(541.0 686) scale(0.2378 -0.2375)",
  },
  {
    d: "M78 0V1760H782V1420H436V1077H768V746H436V343H805V0Z",
    t: "translate(773.1 686) scale(0.2378 -0.2375)",
  },
  {
    d: "M78 0V1760H782V1420H436V1077H768V746H436V343H805V0Z",
    t: "translate(973.5 686) scale(0.2378 -0.2375)",
  },
  {
    d: "M78 0V1760H618Q753 1760 822.0 1698.5Q891 1637 914.5 1526.5Q938 1416 938 1267Q938 1123 901.5 1037.0Q865 951 764 918Q847 901 880.5 835.5Q914 770 914 666V0H567V689Q567 766 535.5 784.5Q504 803 434 803V0ZM436 1108H521Q594 1108 594 1267Q594 1370 578.0 1402.0Q562 1434 518 1434H436Z",
    t: "translate(1174.0 686) scale(0.2378 -0.2375)",
  },
  {
    d: "M78 0V1760H618Q753 1760 822.0 1698.5Q891 1637 914.5 1526.5Q938 1416 938 1267Q938 1123 901.5 1037.0Q865 951 764 918Q847 901 880.5 835.5Q914 770 914 666V0H567V689Q567 766 535.5 784.5Q504 803 434 803V0ZM436 1108H521Q594 1108 594 1267Q594 1370 578.0 1402.0Q562 1434 518 1434H436Z",
    t: "translate(73.5 1162) scale(0.2377 -0.2375)",
  },
  {
    d: "M78 0V1760H782V1420H436V1077H768V746H436V343H805V0Z",
    t: "translate(305.5 1162) scale(0.2377 -0.2375)",
  },
  {
    d: "M30 0 200 1760H797L964 0H631L606 284H394L372 0ZM419 565H579L502 1460H486Z",
    t: "translate(505.9 1162) scale(0.2377 -0.2375)",
  },
  {
    d: "M78 0V1760H562Q752 1760 848.0 1654.5Q944 1549 944 1346V522Q944 272 856.5 136.0Q769 0 550 0ZM432 311H493Q590 311 590 405V1313Q590 1401 566.5 1426.5Q543 1452 471 1452H432Z",
    t: "translate(742.2 1162) scale(0.2377 -0.2375)",
  },
  {
    d: "M291 0V579L10 1760H359L457 1164L555 1760H903L623 579V0Z",
    t: "translate(982.3 1162) scale(0.2377 -0.2375)",
  },
  { d: "M62 0V1760H402V0Z", t: "translate(74.3 1638) scale(0.2378 -0.2375)" },
  {
    d: "M78 0V1760H440L602 917V1760H942V0H598L422 880V0Z",
    t: "translate(184.6 1638) scale(0.2378 -0.2375)",
  },
  {
    d: "M78 0V1760H562Q752 1760 848.0 1654.5Q944 1549 944 1346V522Q944 272 856.5 136.0Q769 0 550 0ZM432 311H493Q590 311 590 405V1313Q590 1401 566.5 1426.5Q543 1452 471 1452H432Z",
    t: "translate(427.2 1638) scale(0.2378 -0.2375)",
  },
  { d: "M62 0V1760H402V0Z", t: "translate(667.4 1638) scale(0.2378 -0.2375)" },
  {
    d: "M30 0 200 1760H797L964 0H631L606 284H394L372 0ZM419 565H579L502 1460H486Z",
    t: "translate(777.7 1638) scale(0.2378 -0.2375)",
  },
];

const CYCLE = 2.6;
const EDGE_DELAY = 0.08;
const NODE_DELAY = 0.08;

export default function CRILogoLoader({
  className = "w-72 h-auto",
  dark = false,
}) {
  const ink = dark ? "#E7E5DE" : "#1E2A3F";
  const rest = dark ? "#55607A" : "#D8D6CE";
  const active = "#79849cff";

  return (
    <svg
      viewBox="50 220 1830 1460"
      className={className}
      fill="none"
      role="img"
      aria-label="Career Ready India"
    >
      <style>{`
        @keyframes cri-line {
          0% {
            stroke-dashoffset: 1;
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          35%, 75% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0;
          }
        }

        @keyframes cri-node {
          0%, 100% {
            opacity: 0.25;
            transform: scale(1);
            fill: ${rest};
          }
          30% {
            opacity: 1;
            transform: scale(1.18);
            fill: ${active};
          }
          55%, 75% {
            opacity: 1;
            transform: scale(1);
            fill: ${ink};
          }
        }

        .cri-line {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: cri-line ${CYCLE}s ease-in-out infinite;
        }

        .cri-node {
          transform-box: fill-box;
          transform-origin: center;
          animation: cri-node ${CYCLE}s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .cri-line {
            animation: none;
            stroke-dashoffset: 0;
            opacity: 1;
          }

          .cri-node {
            animation: none;
            opacity: 1;
            fill: ${ink};
          }
        }
      `}</style>

      {/* Static wordmark */}
      <g fill={ink}>
        {LETTERS.map((l, i) => (
          <path key={i} d={l.d} transform={l.t} />
        ))}
      </g>

      {/* Faint background skeleton */}
      <g opacity="0.12">
        {EDGES.map(([a, b], i) => (
          <line
            key={`base-line-${i}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke={ink}
            strokeWidth="45"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Animated lines */}
      {EDGES.map(([a, b], i) => (
        <line
          key={`line-${i}`}
          className="cri-line"
          x1={NODES[a].x}
          y1={NODES[a].y}
          x2={NODES[b].x}
          y2={NODES[b].y}
          stroke={ink}
          strokeWidth="45"
          strokeLinecap="round"
          pathLength="1"
          style={{
            animationDelay: `${i * EDGE_DELAY}s`,
          }}
        />
      ))}

      {/* Animated nodes */}
      {NODES.map((n, i) => (
        <circle
          key={`node-${i}`}
          className="cri-node"
          cx={n.x}
          cy={n.y}
          r="44"
          fill={rest}
          style={{
            animationDelay: `${i * NODE_DELAY}s`,
          }}
        />
      ))}
    </svg>
  );
}
