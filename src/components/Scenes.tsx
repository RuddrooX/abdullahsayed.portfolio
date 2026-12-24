import type { CSSProperties, ReactNode } from "react";
import data from "@/data/scenes.json";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Scene({ label, count, children }: { label: string; count: number; children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 210" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label} className="block h-auto w-full" style={{ "--n": count } as CSSProperties}>
      {children}
    </svg>
  );
}

/** One lit window for every qualified lead in a month. */
export function Skyline() {
  let lit = 0;
  return (
    <Scene label="Office buildings at night with 47 lit windows" count={47}>
      {data.buildings.map(([x, y, w]) => <path key={x} d={`M${x} 210V${y}h${w}V210z`} fill="#1b3a78" />)}
      {data.windows.map(([x, y, on], i) => (
        <rect key={i} x={x} y={y} width="6" height="8" fill={on ? "#dce8ff" : "#12295a"} className={on ? "lit" : undefined} style={on ? order(lit++) : undefined} />
      ))}
    </Scene>
  );
}

/** One face for every sale in the quarter. */
export function VideoCall() {
  return (
    <Scene label="A laptop video call with 24 people" count={24}>
      <rect x="38" y="6" width="244" height="172" rx="10" fill="#1b3a78" />
      <path d="M14 186h292l-10 14H24z" fill="#2c54a3" />
      {data.faces.map((color, i) => {
        const x = 47 + (i % 6) * 38, y = 15 + Math.floor(i / 6) * 39;
        return (
          <g key={i} className="lit" style={order(i)}>
            <rect x={x} y={y} width="35" height="36" rx="5" fill={color} />
            <circle cx={x + 17.5} cy={y + 14} r="6.5" fill="#eaf1ff" />
            <path d={`M${x + 5} ${y + 36}c0-17 25-17 25 0z`} fill="#eaf1ff" />
          </g>
        );
      })}
    </Scene>
  );
}

const starPath = (x: number, y: number) =>
  Array.from({ length: 10 }, (_, k) => {
    const r = k % 2 ? 2.7 : 6;
    return `${(x + r * Math.sin((k * Math.PI) / 5)).toFixed(1)},${(y - r * Math.cos((k * Math.PI) / 5)).toFixed(1)}`;
  }).join(" ");

/** Five properties, and one star for every five-star guest. */
export function Houses() {
  return (
    <Scene label="Five terraced houses under 43 stars" count={43}>
      {data.stars.map(([x, y], i) => <polygon key={i} points={starPath(x, y)} fill="#dce8ff" className="lit" style={order(i)} />)}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 5 + i * 62, wall = i % 2 ? "#234890" : "#1b3a78";
        return (
          <g key={i}>
            <path d={`M${x + 42} 128h9v18h-9z`} fill={wall} />
            <path d={`M${x} 210V154l31-24 31 24v56z`} fill={wall} />
            <rect x={x + 12} y="160" width="13" height="16" fill="#dce8ff" />
            <rect x={x + 37} y="160" width="13" height="16" fill="#dce8ff" />
            <rect x={x + 12} y="184" width="13" height="16" fill="#8fb2f5" />
            <path d={`M${x + 37} 210v-20a6.5 6.5 0 0113 0v20z`} fill="#5b8dff" />
          </g>
        );
      })}
    </Scene>
  );
}

const route = "M20 60H120Q140 60 140 80V96Q140 116 160 116H250Q270 116 270 136V146Q270 166 250 166H36";
const stops = [[20, 60], [82, 60], [140, 88], [180, 116], [238, 116], [262, 162], [180, 166], [36, 166]];

/** A bus on a line with one stop for every new route. */
export function BusRoute() {
  return (
    <Scene label="A shuttle bus driving a route with eight stops" count={8}>
      <path d="M56 0V210M204 0V210M300 0V210M0 28H320M0 140H320M0 196H320" stroke="#152f66" strokeWidth="7" />
      <path d={route} fill="none" stroke="#5b8dff" strokeWidth="7" strokeLinecap="round" />
      {stops.map(([x, y], i) => (
        <g key={i} className="lit" style={order(i)}>
          <circle cx={x} cy={y} r="8" fill="#fff" />
          <circle cx={x} cy={y} r="3.4" fill="#1f5eff" />
        </g>
      ))}
      <g className="bus" style={{ offsetPath: `path("${route}")` }}>
        <rect x="-25" y="-34" width="50" height="26" rx="5" fill="#fff" />
        <path d="M-20-29h9v10h-9zM-8-29h9v10h-9zM4-29h9v10H4zM16-29h5v10h-5z" fill="#1f5eff" />
        <circle cx="-13" cy="-7" r="5" fill="#dce8ff" />
        <circle cx="13" cy="-7" r="5" fill="#dce8ff" />
      </g>
    </Scene>
  );
}
