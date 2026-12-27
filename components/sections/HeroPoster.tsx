"use client";

import type { PointerEvent } from "react";
import SpecularButton from "../ui/SpecularButton";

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

function scrollToProjects() {
  const projects = document.getElementById("projects");
  if (!projects) return;
  
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  projects.scrollIntoView({ 
    behavior: prefersReducedMotion ? "instant" : "smooth" 
  });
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
        <p className="hello">Hello, I'm</p>
        <h2>Johnly<br />Carable</h2>
        <p className="bio">
          Crafting elegant digital experiences with modern web technologies.
          Passionate about clean code and thoughtful design.
        </p>
        <SpecularButton
          size="lg"
          textColor="#ffffff"
          lineColor="#EF2B2D"
          followMouse
          onClick={scrollToProjects}
        >
          See my projects
        </SpecularButton>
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
