"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface MotionPreferenceContextValue {
  reducedMotion: boolean;
  isCompactViewport: boolean;
  isTouchDevice: boolean;
}

const MotionPreferenceContext = createContext<MotionPreferenceContextValue>({
  reducedMotion: false,
  isCompactViewport: false,
  isTouchDevice: false,
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MotionPreferenceContextValue>({
    reducedMotion: false,
    isCompactViewport: false,
    isTouchDevice: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 767px)");
    const touchQuery = window.matchMedia("(pointer: coarse)");

    const update = () => {
      setState({
        reducedMotion: motionQuery.matches,
        isCompactViewport: compactQuery.matches,
        isTouchDevice: touchQuery.matches,
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    compactQuery.addEventListener("change", update);
    touchQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      compactQuery.removeEventListener("change", update);
      touchQuery.removeEventListener("change", update);
    };
  }, []);

  return (
    <MotionPreferenceContext.Provider value={state}>
      {children}
    </MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference(): MotionPreferenceContextValue {
  return useContext(MotionPreferenceContext);
}
