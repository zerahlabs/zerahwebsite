"use client";

import { MotionConfig } from "framer-motion";

/**
 * Makes every framer-motion animation on the site respect the user's
 * prefers-reduced-motion setting.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
