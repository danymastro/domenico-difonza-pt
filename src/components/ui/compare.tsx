"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";

interface CompareProps {
  firstImage?: string;
  secondImage?: string;
  className?: string;
  firstImageClassName?: string;
  secondImageClassname?: string;
  initialSliderPercentage?: number;
  slideMode?: "hover" | "drag";
  showHandlebar?: boolean;
  autoplay?: boolean;
  autoplayDuration?: number;
  firstImageAlt?: string;
  secondImageAlt?: string;
}

export const Compare = ({
  firstImage = "",
  secondImage = "",
  className,
  firstImageClassName,
  secondImageClassname,
  initialSliderPercentage = 50,
  slideMode = "drag",
  showHandlebar = true,
  autoplay = false,
  autoplayDuration = 5000,
  firstImageAlt = "First Image",
  secondImageAlt = "Second Image",
}: CompareProps) => {
  const [sliderPosition, setSliderPosition] = useState(initialSliderPercentage);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const handleSliderMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  // Global window listeners for foolproof drag
  useEffect(() => {
    const handleGlobalMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingRef.current) return;
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      handleSliderMove(clientX);
    };

    const handleGlobalEnd = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsDragging(false);
      }
    };

    window.addEventListener("mousemove", handleGlobalMove, { passive: true });
    window.addEventListener("touchmove", handleGlobalMove, { passive: true });
    window.addEventListener("mouseup", handleGlobalEnd);
    window.addEventListener("touchend", handleGlobalEnd);

    return () => {
      window.removeEventListener("mousemove", handleGlobalMove);
      window.removeEventListener("touchmove", handleGlobalMove);
      window.removeEventListener("mouseup", handleGlobalEnd);
      window.removeEventListener("touchend", handleGlobalEnd);
    };
  }, [handleSliderMove]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    isDraggingRef.current = true;
    setIsDragging(true);
    handleSliderMove(e.clientX);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (slideMode === "hover") {
      handleSliderMove(e.clientX);
    } else if (isDraggingRef.current) {
      handleSliderMove(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Autoplay functionality
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setSliderPosition((prev) => (prev >= 85 ? 15 : prev + 0.5));
    }, autoplayDuration / 120);

    return () => clearInterval(interval);
  }, [autoplay, autoplayDuration]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden w-full h-[400px] md:h-[520px] select-none rounded-[32px] touch-none",
        className
      )}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* 1. Base Image (Full width underneath) */}
      <div key="compare-base" className="absolute inset-0 w-full h-full pointer-events-none select-none">
        <img
          src={firstImage}
          alt={firstImageAlt}
          draggable={false}
          className={cn(
            "absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none",
            firstImageClassName
          )}
        />
      </div>

      {/* 2. Top Clipped Image (Wiped by percentage) */}
      <div
        key="compare-clipped"
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
        }}
      >
        <img
          src={secondImage}
          alt={secondImageAlt}
          draggable={false}
          className={cn(
            "absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none",
            secondImageClassname
          )}
        />
      </div>

      {/* 3. Divider Line & Handlebar */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-white z-30 shadow-[0_0_15px_rgba(0,0,0,0.6)] pointer-events-none transition-transform"
        style={{ left: `${sliderPosition}%` }}
      >
        {showHandlebar && (
          <div
            className={cn(
              "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-neutral-900 shadow-2xl flex items-center justify-center border-2 border-neutral-200/90 pointer-events-none transition-transform",
              isDragging ? "scale-110 shadow-emerald-500/20 border-emerald-400" : "scale-100"
            )}
          >
            <GripVertical className="w-5 h-5 text-neutral-700" />
          </div>
        )}
      </div>
    </div>
  );
};
