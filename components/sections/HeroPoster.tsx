"use client";

import type { PointerEvent } from "react";
import ElectricBorder from "../ui/ElectricBorder";

const STATS = [
  ["03+", "Projects"],
  ["2026", "Active builds"],
  ["PH", "Based in Rizal"],
];

// the grid spotlight follows the cursor
function spotlight(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

export default function HeroPoster() {
  return (
    <section className="hero" onPointerMove={spotlight}>
      <div className="grid-wall" aria-hidden />
      <div className="grid-spot" aria-hidden />
      <div className="grid-floor" aria-hidden />
      <div className="beams" aria-hidden><i /><i /><i /></div>

      <h1 className="giant">PORTFOLIO</h1>
      <img className="portrait" src="/images/portrait.png" alt="Johnly Carable" />

      <div className="intro">
        <p className="subtitle">IT Student / Full-Stack Developer</p>
        <p className="hello">Hello, I’m</p>
        <h2>Johnly<br />Carable</h2>
        <p className="bio">
          Crafting elegant digital experiences with modern web technologies.
          Passionate about clean code and thoughtful design.
        </p>
        <ElectricBorder color="#EF2B2D" speed={1} chaos={0.1} borderRadius={12}>
          <a href="#projects">See my projects</a>
        </ElectricBorder>
      </div>

      <dl className="stats">
        {STATS.map(([value, label]) => (
          <div key={label}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
