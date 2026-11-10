"use client";

import { useEffect } from "react";

/**
 * Marks that React has mounted. The tiny inline gate script in the root
 * layout uses this to decide whether the no-flash start state is safe to keep.
 */
export default function MotionGate() {
  useEffect(() => {
    document.documentElement.setAttribute("data-motion-mounted", "true");
  }, []);

  return null;
}
