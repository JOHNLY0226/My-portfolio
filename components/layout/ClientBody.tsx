"use client";

export default function ClientBody({ children }: { children: React.ReactNode }) {
  return (
    <body 
      className="min-h-full flex flex-col"
      onMouseMove={(e) => {
        document.body.style.setProperty("--x", `${e.clientX}px`);
        document.body.style.setProperty("--y", `${e.clientY}px`);
      }}
    >
      {children}
    </body>
  );
}
