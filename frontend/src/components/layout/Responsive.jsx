import React from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

/**
 * Renders exactly one branch — mobile OR desktop — never both.
 * Avoids conflicting md:/lg: Tailwind classes in the same tree.
 */
export default function Responsive({ mobile, desktop }) {
  const isMobile = useIsMobile();
  return <>{isMobile ? mobile : desktop}</>;
}
