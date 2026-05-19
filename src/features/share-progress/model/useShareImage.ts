"use client";

import { useRef, useCallback } from "react";
import { toPng } from "html-to-image";

export const useShareImage = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const generateAndShare = useCallback(async () => {
    if (!cardRef.current) return;

    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 });

      if (navigator.share && navigator.canShare) {
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        const file = new File([blob], "milestone-tracker.png", { type: "image/png" });

        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title: "Milestone Tracker", files: [file] });
          return;
        }
      }

      // Fallback: download
      const link = document.createElement("a");
      link.download = "milestone-tracker.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Share failed:", error);
    }
  }, []);

  return { cardRef, generateAndShare };
};
