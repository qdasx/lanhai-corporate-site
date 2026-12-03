import type { ArtVariant } from "@/data/industries";

interface IndustryArtProps {
  variant: ArtVariant;
  accent?: "champagne" | "cocoa" | "stone";
  className?: string;
}

const ACCENTS = {
  champagne: "#B49A72",
  cocoa: "#6E5B44",
  stone: "#A9A59C",
};

function GridArt({ accent }: { accent: string }) {
  const cells: React.ReactNode[] = [];
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 40 + col * 64;
      const y = 50 + row * 72;
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={x}
          y={y}
          width={44}
          height={44}
          fill="none"
          stroke="#A9A59C"
          strokeOpacity={0.22}
        />,
      );
    }
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {cells}
      <rect x={232} y={122} width={44} height={44} fill="none" stroke={accent} strokeWidth={1.2} />
      <line x1="40" y1="320" x2="360" y2="320" stroke={accent} strokeOpacity={0.5} />
    </svg>
  );
}

function TopoArt({ accent }: { accent: string }) {
  const rings: React.ReactNode[] = [];
  for (let i = 0; i < 7; i++) {
    rings.push(
      <ellipse
        key={i}
        cx={200 + i * 6}
        cy={250 + i * 3}
        rx={40 + i * 32}
        ry={70 + i * 24}
        fill="none"
        stroke="#A9A59C"
        strokeOpacity={0.2 + i * 0.04}
      />,
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {rings}
      <ellipse cx={236} cy={268} rx={38} ry={62} fill="none" stroke={accent} strokeWidth={1.2} />
    </svg>
  );
}

function ArcsArt({ accent }: { accent: string }) {
  const arcs: React.ReactNode[] = [];
  for (let i = 0; i < 8; i++) {
    arcs.push(
      <path
        key={i}
        d={`M ${50 + i * 10} 450 A ${320 - i * 30} ${320 - i * 30} 0 0 1 ${360 - i * 10} 450`}
        fill="none"
        stroke="#A9A59C"
        strokeOpacity={0.2 + i * 0.03}
      />,
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {arcs}
      <path d="M 90 450 A 260 260 0 0 1 350 450" fill="none" stroke={accent} strokeWidth={1.2} />
    </svg>
  );
}

function IsometricArt({ accent }: { accent: string }) {
  const boxes: React.ReactNode[] = [];
  const top = (x: number, y: number, w: number) => {
    const h = w * 0.5;
    return (
      <g key={`${x}-${y}`}>
        <path
          d={`M ${x} ${y} L ${x + w} ${y} L ${x + w + h} ${y + h} L ${x + h} ${y + h} Z`}
          fill="none"
          stroke="#A9A59C"
          strokeOpacity={0.25}
        />
        <path
          d={`M ${x} ${y} L ${x + h} ${y + h} L ${x + h} ${y + h + w} L ${x} ${y + w} Z`}
          fill="none"
          stroke="#A9A59C"
          strokeOpacity={0.16}
        />
      </g>
    );
  };
  boxes.push(top(120, 120, 90));
  boxes.push(top(210, 165, 110));
  boxes.push(top(140, 260, 80));
  boxes.push(top(150, 320, 70));
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {boxes}
      <path d="M 120 120 L 210 120 L 265 165 L 175 165 Z" fill="none" stroke={accent} strokeWidth={1.2} />
    </svg>
  );
}

function HatchArt({ accent }: { accent: string }) {
  const lines: React.ReactNode[] = [];
  for (let i = 0; i < 14; i++) {
    lines.push(
      <line
        key={i}
        x1={60 + i * 22}
        y1={0}
        x2={60 + i * 22}
        y2={500}
        stroke="#A9A59C"
        strokeOpacity={0.14}
      />,
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {lines}
      <rect x={104} y={120} width={176} height={220} fill="none" stroke={accent} strokeWidth={1.2} />
      <rect x={104} y={120} width={176} height={110} fill={accent} fillOpacity={0.08} />
    </svg>
  );
}

function DotsArt({ accent }: { accent: string }) {
  const dots: React.ReactNode[] = [];
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 8; col++) {
      const x = 55 + col * 42;
      const y = 60 + row * 42;
      const highlight = row === 5 && col === 3;
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={x}
          cy={y}
          r={highlight ? 5 : 2.2}
          fill={highlight ? accent : "#A9A59C"}
          fillOpacity={highlight ? 0.9 : 0.3}
        />,
      );
    }
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {dots}
    </svg>
  );
}

function WavesArt({ accent }: { accent: string }) {
  const waves: React.ReactNode[] = [];
  for (let i = 0; i < 6; i++) {
    const y = 90 + i * 64;
    waves.push(
      <path
        key={i}
        d={`M 40 ${y} C 100 ${y - 24}, 140 ${y + 24}, 200 ${y} S 300 ${y - 24}, 360 ${y}`}
        fill="none"
        stroke={i === 3 ? accent : "#A9A59C"}
        strokeOpacity={i === 3 ? 0.9 : 0.2}
      />,
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {waves}
    </svg>
  );
}

function RadialArt({ accent }: { accent: string }) {
  const rays: React.ReactNode[] = [];
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    rays.push(
      <line
        key={i}
        x1={200}
        y1={250}
        x2={200 + Math.cos(angle) * 170}
        y2={250 + Math.sin(angle) * 170}
        stroke={i === 7 ? accent : "#A9A59C"}
        strokeOpacity={i === 7 ? 0.9 : 0.15}
      />,
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {rays}
      <circle cx={200} cy={250} r={26} fill="none" stroke={accent} />
    </svg>
  );
}

function CrossArt({ accent }: { accent: string }) {
  const linesA: React.ReactNode[] = [];
  const linesB: React.ReactNode[] = [];
  for (let i = 0; i < 20; i++) {
    const off = i * 26 - 260;
    linesA.push(
      <line
        key={`a${i}`}
        x1={off}
        y1={500}
        x2={off + 500}
        y2={0}
        stroke="#A9A59C"
        strokeOpacity={0.1}
      />,
    );
    linesB.push(
      <line
        key={`b${i}`}
        x1={-off + 400}
        y1={0}
        x2={-off + 400 - 500}
        y2={500}
        stroke="#A9A59C"
        strokeOpacity={0.08}
      />,
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {linesA}
      {linesB}
      <rect x={140} y={180} width={120} height={140} fill="none" stroke={accent} strokeWidth={1.2} />
    </svg>
  );
}

function MatrixArt({ accent }: { accent: string }) {
  const ticks: React.ReactNode[] = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 7; col++) {
      const x = 56 + col * 44;
      const y = 62 + row * 48;
      const highlight = col === 5 && row === 3;
      ticks.push(
        <rect
          key={`${row}-${col}`}
          x={x - 9}
          y={y - 9}
          width={18}
          height={18}
          fill="none"
          stroke={highlight ? accent : "#A9A59C"}
          strokeOpacity={highlight ? 0.9 : 0.28}
          strokeWidth={highlight ? 1.2 : 0.7}
        />,
      );
    }
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true">
      {ticks}
      <rect x={47} y={53} width={306} height={390} fill="none" stroke={accent} strokeOpacity={0.4} strokeWidth={1.2} />
      <circle cx={200} cy={248} r={46} fill="none" stroke={accent} strokeOpacity={0.5} />
    </svg>
  );
}

export function IndustryArt({ variant, accent = "champagne", className }: IndustryArtProps) {
  const color = ACCENTS[accent];
  const art: Record<ArtVariant, React.ReactNode> = {
    grid: <GridArt accent={color} />,
    topo: <TopoArt accent={color} />,
    arcs: <ArcsArt accent={color} />,
    isometric: <IsometricArt accent={color} />,
    hatch: <HatchArt accent={color} />,
    dots: <DotsArt accent={color} />,
    waves: <WavesArt accent={color} />,
    radial: <RadialArt accent={color} />,
    cross: <CrossArt accent={color} />,
    matrix: <MatrixArt accent={color} />,
  };
  return <div className={className}>{art[variant]}</div>;
}
