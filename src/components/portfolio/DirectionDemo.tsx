import { useState } from 'react';

const bases = [0, 45, 135, 180, -135, -45];
const names = ['正前', '右前', '右后', '正后', '左后', '左前'];
const delta = (base: number, angle: number) => (angle - base + 540) % 360 - 180;

function point(angle: number, radius: number) {
  const rad = angle * Math.PI / 180;
  return [96 + Math.sin(rad) * radius, 96 - Math.cos(rad) * radius];
}

export default function DirectionDemo() {
  const [move, setMove] = useState({ angle: 90, sector: 1 });
  // Mirror the six base angles and 5° hysteresis used by UStrafeAnim.
  function change(angle: number) {
    setMove(({ sector }) => {
      const errors = bases.map(a => Math.abs(delta(a, angle)));
      const best = errors.indexOf(Math.min(...errors));
      return { angle, sector: errors[sector] > errors[best] + 2 * 5 ? best : sector };
    });
  }
  const base = bases[move.sector];
  const warp = Math.max(-55, Math.min(55, delta(base, move.angle)));
  return <section className="direction-demo">
    <svg viewBox="0 0 192 192" aria-hidden="true" fill="none">
      <circle cx="96" cy="96" r="61" stroke="currentColor" opacity=".28" />
      {bases.map((angle, i) => {
        const [x, y] = point(angle, 61);
        const [tx, ty] = point(angle, 82);
        const color = i === move.sector ? 'var(--gold)' : 'var(--muted)';
        return <g key={angle}>
          <path d={'M96 96L' + x + ' ' + y} stroke={color} strokeDasharray={i === move.sector ? '0' : '3 4'} />
          <circle cx={x} cy={y} r={i === move.sector ? 4 : 2} fill={color} />
          <text x={tx} y={ty + 4} fill={color} textAnchor="middle" fontSize="11">{names[i]}</text>
        </g>;
      })}
      <g transform={'rotate(' + move.angle + ' 96 96)'} stroke="white" strokeWidth="2.5" strokeLinecap="round">
        <path d="M96 96V36m-6 7 6-7 6 7" />
      </g>
      <circle cx="96" cy="96" r="4" fill="white" />
    </svg>
    <div>
      <h3>六向移动示意</h3>
      <p>拖动滑块改变移动方向，观察金色的基础动作何时切换。</p>
      <input type="range" min={-180} max={180} step={1} aria-label="移动方向" aria-valuetext={move.angle + ' 度'}
        value={move.angle} onChange={event => change(Number(event.target.value))} />
      <output>输入 {move.angle}° · {names[move.sector]} {base}° · 偏转 {warp > 0 ? '+' : ''}{warp}°</output>
    </div>
  </section>;
}
