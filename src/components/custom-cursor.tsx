"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Only enable on devices that have a precise pointer (mouse / trackpad)
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    setIsTouchDevice(false);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovering = false;
    let isClicking = false;
    let isOverText = false;
    let animationFrameId: number;

    const updateVisibility = (visible: boolean) => {
      isVisible = visible;
      if (dotRef.current) {
        dotRef.current.style.opacity = visible && !isOverText ? "1" : "0";
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = visible && !isOverText ? "1" : "0";
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        updateVisibility(true);
        ringX = mouseX;
        ringY = mouseY;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${Math.round(mouseX) - 5}px, ${Math.round(mouseY) - 5}px, 0)`;
      }

      // Check what element the mouse is currently hovering over
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = Boolean(
          target.closest(
            'a, button, [role="button"], input[type="submit"], input[type="button"], label, summary, .cursor-pointer'
          )
        );
        const isTextElement = Boolean(
          target.closest(
            'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]'
          )
        );

        isOverText = isTextElement;
        isHovering = isInteractive && !isTextElement;

        if (dotRef.current) {
          dotRef.current.style.opacity = isOverText ? "0" : "1";
        }
        if (ringRef.current) {
          ringRef.current.style.opacity = isOverText ? "0" : "1";
          ringRef.current.style.borderColor = "#000000";
          ringRef.current.style.backgroundColor = isHovering
            ? "rgba(0, 0, 0, 0.2)"
            : "rgba(0, 0, 0, 0.08)";
        }
      }
    };

    const handleMouseDown = () => {
      isClicking = true;
    };

    const handleMouseUp = () => {
      isClicking = false;
    };

    const handleMouseLeave = () => {
      updateVisibility(false);
    };

    const handleMouseEnter = () => {
      updateVisibility(true);
    };

    // Smooth physics loop for the trailing ring
    const render = () => {
      const ease = 0.18;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      if (ringRef.current) {
        let scale = 1;
        if (isClicking) {
          scale = 0.8;
        } else if (isHovering) {
          scale = 1.5;
        }

        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      <style jsx global>{`
        @media (hover: hover) and (pointer: fine) {
          *, *::before, *::after {
            cursor: none !important;
          }
          input, textarea, select, [contenteditable="true"] {
            cursor: text !important;
          }
        }
      `}</style>

      {/* Center sharp round dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[10px] h-[10px] rounded-full pointer-events-none z-[999999] opacity-0 transition-opacity duration-150"
        style={{
          backgroundColor: "#000000",
          boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.4)",
        }}
      />

      {/* Smooth outer round ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[999998] opacity-0 transition-[opacity,border-color,background-color] duration-150 ease-out"
        style={{
          border: "2px solid #000000",
          backgroundColor: "rgba(0, 0, 0, 0.08)",
          boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.25)",
          willChange: "transform",
        }}
      />
    </>
  );
}
