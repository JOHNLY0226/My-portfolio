"use client";

import { ReactNode } from "react";

interface ElectricBorderProps {
  children: ReactNode;
  color?: string;
  className?: string;
  borderWidth?: number;
  speed?: number;
  chaos?: number;
  borderRadius?: number;
}

export default function ElectricBorder({
  children,
  color = "#EF2B2D",
  className = "",
  borderWidth = 2,
  speed = 3,
  chaos = 0,
  borderRadius = 8,
}: ElectricBorderProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Animated border container */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          padding: `${borderWidth}px`,
          borderRadius: `${borderRadius}px`,
        }}
      >
        {/* Rotating gradient border */}
        <div
          className="absolute inset-0 animate-spin"
          style={{
            animationDuration: `${speed}s`,
            background: `conic-gradient(from 0deg, transparent 0%, ${color} 50%, transparent 100%)`,
            borderRadius: "inherit",
          }}
        />
        
        {/* Inner mask to create border effect */}
        <div
          className="absolute bg-[#070707]"
          style={{
            inset: `${borderWidth}px`,
            borderRadius: `${borderRadius}px`,
          }}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
