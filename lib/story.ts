import html2canvas from "html2canvas";

export interface ShareResult {
  shared: boolean;
  downloaded: boolean;
  message: string;
}

/**
 * Internal helper: capture the story DOM element at 3× resolution.
 *
 * Key options:
 *  - scale: 3        → high-res output
 *  - useCORS: true   → allow external images served with CORS headers
 *  - allowTaint: true → allow data-URL images (our previewUrl is always base64)
 *  - foreignObjectRendering: false → more reliable cross-browser
 *  - backgroundColor: null → preserve transparent / template background
 */
async function captureStoryCanvas(el: HTMLElement): Promise<HTMLCanvasElement> {
  return html2canvas(el, {
    scale: 3,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    foreignObjectRendering: false,
    logging: false,
    imageTimeout: 15000,
    // Snapshot the element at its own size so nothing is cropped
    width: el.offsetWidth,
    height: el.offsetHeight,
  });
}

/**
 * Trigger a PNG download of the story card.
 * Returns true on success, false on failure.
 */
export async function exportStory(
  storyElement: HTMLElement | null,
  filename: string = "onam-story.png"
): Promise<boolean> {
  if (!storyElement) {
    console.error("exportStory: Story element reference is null.");
    return false;
  }

  try {
    const canvas = await captureStoryCanvas(storyElement);

    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            resolve(true);
          } else {
            // Safari / older browsers: fall back to data URL
            const dataUrl = canvas.toDataURL("image/png");
            const a = document.createElement("a");
            a.href = dataUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            resolve(true);
          }
        },
        "image/png"
      );
    });
  } catch (error) {
    console.error("exportStory error:", error);
    return false;
  }
}

/**
 * Share the story image via the Web Share API (files) when supported,
 * or fall back to triggering a download on desktop.
 */
export async function shareStory(
  storyElement: HTMLElement | null,
  filename: string = "onam-story.png"
): Promise<ShareResult> {
  if (!storyElement) {
    return {
      shared: false,
      downloaded: false,
      message: "Story preview is not ready.",
    };
  }

  try {
    const canvas = await captureStoryCanvas(storyElement);

    return new Promise((resolve) => {
      canvas.toBlob(async (blob) => {
        // ── No blob? Fall back to data URL download ────────────────────────
        if (!blob) {
          try {
            const dataUrl = canvas.toDataURL("image/png");
            const a = document.createElement("a");
            a.href = dataUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            resolve({
              shared: false,
              downloaded: true,
              message: "Story saved! Upload it to your Instagram Story 📸",
            });
          } catch {
            resolve({
              shared: false,
              downloaded: false,
              message: "Failed to generate story image.",
            });
          }
          return;
        }

        const file = new File([blob], filename, { type: "image/png" });

        // ── Native Web Share API (mobile / Chrome 93+) ─────────────────────
        if (
          typeof navigator !== "undefined" &&
          navigator.share &&
          navigator.canShare?.({ files: [file] })
        ) {
          try {
            await navigator.share({
              title: "Onam Unfiltered",
              text: "Check out my Onam Unfiltered story! 🌼🔥 #OnamUnfiltered",
              files: [file],
            });
            resolve({
              shared: true,
              downloaded: false,
              message: "Story shared successfully! 🌟",
            });
            return;
          } catch (err) {
            if ((err as Error).name === "AbortError") {
              resolve({
                shared: false,
                downloaded: false,
                message: "Share cancelled.",
              });
              return;
            }
            console.warn("Native share failed, falling back to download:", err);
          }
        }

        // ── Desktop fallback: trigger download + toast instruction ──────────
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        resolve({
          shared: false,
          downloaded: true,
          message:
            "Story saved to Downloads — upload it to your Instagram Story 📸",
        });
      }, "image/png");
    });
  } catch (error) {
    console.error("shareStory error:", error);
    return {
      shared: false,
      downloaded: false,
      message: "Error capturing the story image. Please try again.",
    };
  }
}
