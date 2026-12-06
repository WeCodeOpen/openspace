import { useEffect, useState } from 'react';
import { DotLottieReact, type DotLottie } from '@lottiefiles/dotlottie-react';

/**
 * Drop your animation into /public/animations/ and point this at it.
 * Both .lottie and Lottie .json files work.
 */
const LOADER_ANIMATION_SRC = '/animations/WeCodeOpen-symbol-reveal-transparent.json';

/** Used only when the animation can't load: minimum time the fallback is visible. */
const MIN_DURATION_MS = 1800;
/** Safety cap so a stalled animation never blocks the site. */
const MAX_DURATION_MS = 7000;

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [animationFailed, setAnimationFailed] = useState(false);
  const [dotLottie, setDotLottie] = useState<DotLottie | null>(null);

  const [animationDone, setAnimationDone] = useState(false);

  // Play the reveal once; fall back to the logo pulse if the file is missing or invalid.
  useEffect(() => {
    if (!dotLottie) return;
    const onError = () => setAnimationFailed(true);
    const onComplete = () => setAnimationDone(true);
    dotLottie.addEventListener('loadError', onError);
    dotLottie.addEventListener('complete', onComplete);
    return () => {
      dotLottie.removeEventListener('loadError', onError);
      dotLottie.removeEventListener('complete', onComplete);
    };
  }, [dotLottie]);

  // Fallback path: no animation to wait for, so use a fixed minimum.
  useEffect(() => {
    if (!animationFailed) return;
    const t = setTimeout(() => setAnimationDone(true), MIN_DURATION_MS);
    return () => clearTimeout(t);
  }, [animationFailed]);

  useEffect(() => {
    const t = setTimeout(() => setAnimationDone(true), MAX_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!animationDone) return;
    const pageLoaded = new Promise<void>((r) => {
      if (document.readyState === 'complete') r();
      else window.addEventListener('load', () => r(), { once: true });
    });

    // Show the site the instant the animation ends (no fade).
    let cancelled = false;
    pageLoaded.then(() => {
      if (!cancelled) onDone();
    });
    return () => {
      cancelled = true;
    };
  }, [animationDone, onDone]);

  return (
    <div
      role="status"
      aria-label="Loading openspace"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fafafa]"
    >
      {animationFailed ? (
        <img src="/logo.png" alt="" className="w-20 h-20 object-contain animate-pulse" />
      ) : (
        <div className="w-64 h-64 sm:w-80 sm:h-80">
          <DotLottieReact
            src={LOADER_ANIMATION_SRC}
            autoplay
            dotLottieRefCallback={setDotLottie}
          />
        </div>
      )}

    
    </div>
  );
}
