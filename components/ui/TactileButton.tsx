"use client";

import React, { useState } from "react";
import { playClickSound, playHoverTickSound } from "@/lib/audio";

export interface TactileButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "emerald" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export default function TactileButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className = "",
  style = {},
  onClick,
  onMouseEnter,
  disabled,
  ...props
}: TactileButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case "emerald":
        return {
          backgroundColor: isHovered ? "#047857" : "#059669",
          color: "#FFFFFF",
          border: "1px solid #047857",
          boxShadow: isHovered
            ? "0 6px 16px rgba(5, 150, 105, 0.3)"
            : "0 2px 8px rgba(5, 150, 105, 0.2)",
        };
      case "outline":
        return {
          backgroundColor: isHovered ? "#F8FAFC" : "#FFFFFF",
          color: "#0F172A",
          border: isHovered ? "1px solid #94A3B8" : "1px solid #CBD5E1",
          boxShadow: isHovered ? "0 4px 12px rgba(15, 23, 42, 0.05)" : "none",
        };
      case "ghost":
        return {
          backgroundColor: isHovered ? "#F1F5F9" : "transparent",
          color: "#334155",
          border: "1px solid transparent",
        };
      case "primary":
      default:
        return {
          backgroundColor: isHovered ? "#1E293B" : "#0F172A",
          color: "#FFFFFF",
          border: "1px solid #0F172A",
          boxShadow: isHovered
            ? "0 6px 18px rgba(15, 23, 42, 0.15)"
            : "0 2px 8px rgba(15, 23, 42, 0.08)",
        };
    }
  };

  const getSizeStyles = (): React.CSSProperties => {
    switch (size) {
      case "sm":
        return {
          padding: "4px 10px",
          fontSize: "11px",
          borderRadius: "4px",
          gap: "5px",
        };
      case "lg":
        return {
          padding: "12px 24px",
          fontSize: "14px",
          borderRadius: "8px",
          gap: "8px",
        };
      case "md":
      default:
        return {
          padding: "8px 16px",
          fontSize: "12px",
          borderRadius: "6px",
          gap: "6px",
        };
    }
  };

  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onMouseEnter={(e) => {
        setIsHovered(true);
        playHoverTickSound();
        if (onMouseEnter) onMouseEnter(e);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onClick={(e) => {
        playClickSound();
        if (onClick) onClick(e);
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "monospace",
        fontWeight: 600,
        letterSpacing: "0.5px",
        textTransform: "uppercase",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transform: isPressed ? "scale(0.95)" : isHovered ? "translateY(-1px)" : "translateY(0)",
        transition: "all 0.15s cubic-bezier(0.16, 1, 0.3, 1)",
        userSelect: "none",
        ...getVariantStyles(),
        ...getSizeStyles(),
        ...style,
      }}
      {...props}
    >
      {icon && iconPosition === "left" && <span>{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span>{icon}</span>}
    </button>
  );
}
