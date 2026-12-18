import { useEffect, useState, useRef } from 'react';
import './Preloader.css';

/* ========================================================================== */
/* EDITABLE PRELOADER CONFIGURATION CONSTANTS                                 */
/* ========================================================================== */
export const PRELOADER_CONFIG = {
  // Brand Content (Matching the Real Brand Logo)
  companyName: 'ANVI GROUPS',
  subsidiary1: 'ANVI TECH INDIA PVT. LTD.',
  subsidiary2: 'ANVI MERCANTILE PVT. LTD.',
  tagline: '', // Optional tagline (omit if empty string)

  // Timing (milliseconds)
  minDuration: 3600, // Total sequence duration before panel split (~3.6s)
  failsafeDuration: 6000, // Maximum safety failsafe timeout (6.0s)
  exitAnimDuration: 1000, // Vertical panel exit slide duration (1.0s)

  // Brand Orange Palette (Variables also exposed in Preloader.css)
  bgDark: '#7A2406',
  bgRich: '#D9480F',
  bgBright: '#FF7A1A',
  amberHighlight: '#FFB36B',
  pureWhite: '#FFFFFF',

  // Session Storage Key
  storageKey: 'anvi_groups_preloader_seen_v4',
  allowBypassQuery: 'intro', // Append ?intro=1 or ?intro to URL to re-trigger anytime
};

// Traced vector path of the authentic ANVI "AN" monogram
const AN_MONOGRAM_PATH =
  'M 3.0 679.0 L 8.0 695.0 L 24.0 722.0 L 40.0 739.0 L 63.0 755.0 L 102.0 769.0 L 117.0 771.0 L 154.0 769.0 L 191.0 756.0 L 217.0 739.0 L 232.0 725.0 L 370.0 540.0 L 384.0 526.0 L 667.0 526.0 L 672.0 521.0 L 630.0 448.0 L 622.0 442.0 L 237.0 442.0 L 191.0 449.0 L 156.0 460.0 L 115.0 481.0 L 86.0 503.0 L 59.0 531.0 L 27.0 574.0 L 8.0 610.0 L 0.0 648.0 Z M 275.0 528.0 L 268.0 536.0 L 263.0 544.0 L 259.0 548.0 L 257.0 552.0 L 253.0 556.0 L 246.0 567.0 L 240.0 573.0 L 235.0 582.0 L 231.0 586.0 L 217.0 605.0 L 210.0 616.0 L 206.0 620.0 L 201.0 628.0 L 191.0 640.0 L 187.0 647.0 L 180.0 655.0 L 173.0 666.0 L 165.0 676.0 L 152.0 689.0 L 142.0 696.0 L 136.0 699.0 L 127.0 702.0 L 115.0 702.0 L 107.0 699.0 L 101.0 695.0 L 94.0 688.0 L 86.0 674.0 L 83.0 663.0 L 83.0 649.0 L 85.0 640.0 L 88.0 632.0 L 95.0 619.0 L 105.0 608.0 L 107.0 604.0 L 133.0 574.0 L 153.0 554.0 L 162.0 547.0 L 180.0 537.0 L 205.0 529.0 L 224.0 526.0 Z M 195.0 411.0 L 296.0 405.0 L 507.0 117.0 L 543.0 91.0 L 583.0 88.0 L 621.0 106.0 L 878.0 507.0 L 927.0 537.0 L 991.0 533.0 L 1033.0 500.0 L 1049.0 466.0 L 1053.0 113.0 L 1070.0 87.0 L 1100.0 86.0 L 1119.0 112.0 L 1119.0 618.0 L 1101.0 663.0 L 1061.0 695.0 L 1020.0 707.0 L 968.0 706.0 L 930.0 691.0 L 892.0 659.0 L 627.0 227.0 L 595.0 200.0 L 562.0 194.0 L 522.0 209.0 L 378.0 410.0 L 475.0 407.0 L 562.0 295.0 L 790.0 676.0 L 833.0 728.0 L 877.0 759.0 L 951.0 784.0 L 1018.0 787.0 L 1085.0 773.0 L 1162.0 719.0 L 1200.0 633.0 L 1195.0 75.0 L 1162.0 27.0 L 1099.0 3.0 L 1033.0 16.0 L 986.0 60.0 L 968.0 108.0 L 968.0 436.0 L 956.0 460.0 L 706.0 61.0 L 665.0 24.0 L 590.0 0.0 L 512.0 10.0 L 447.0 54.0 Z';

export interface PreloaderProps {
  onComplete?: () => void;
  forceShow?: boolean;
}

export default function Preloader({ onComplete, forceShow = false }: PreloaderProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const startTimeRef = useRef<number | null>(null);
  const isExitedRef = useRef(false);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // 1. Session Storage & Bypass Query Check
    const urlParams = new URLSearchParams(window.location.search);
    const hasBypassParam =
      urlParams.has(PRELOADER_CONFIG.allowBypassQuery) || urlParams.has('preloader');
    const hasSeen = sessionStorage.getItem(PRELOADER_CONFIG.storageKey);

    if (hasSeen && !hasBypassParam && !forceShow) {
      return;
    }

    setIsVisible(true);
    document.documentElement.classList.add('anvi-preloader-active');
    document.body.classList.add('anvi-preloader-active');

    try {
      if (!hasBypassParam) {
        sessionStorage.setItem(PRELOADER_CONFIG.storageKey, 'true');
      }
    } catch {}

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 1000 : PRELOADER_CONFIG.minDuration;

    // Progress counter animation from 0% to 100%
    const start = performance.now();
    startTimeRef.current = start;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };
    animFrameRef.current = requestAnimationFrame(tick);

    const triggerExit = () => {
      if (isExitedRef.current) return;
      isExitedRef.current = true;
      setIsExiting(true);

      setTimeout(() => {
        setIsVisible(false);
        document.documentElement.classList.remove('anvi-preloader-active');
        document.body.classList.remove('anvi-preloader-active');
        onComplete?.();
      }, PRELOADER_CONFIG.exitAnimDuration);
    };

    const minTimer = setTimeout(() => {
      triggerExit();
    }, duration);

    const failsafeTimer = setTimeout(() => {
      triggerExit();
    }, PRELOADER_CONFIG.failsafeDuration);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      clearTimeout(minTimer);
      clearTimeout(failsafeTimer);
      document.documentElement.classList.remove('anvi-preloader-active');
      document.body.classList.remove('anvi-preloader-active');
    };
  }, [forceShow, onComplete]);

  if (!isVisible) return null;

  return (
    <div className={`anvi-preloader-root ${isExiting ? 'is-exiting' : ''}`}>
      {/* 7 Vertical Panel Strips */}
      <div className="anvi-panels-layer" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="anvi-panel-strip">
            <div className="anvi-panel-streak" />
          </div>
        ))}
      </div>

      {/* Radial Vignette */}
      <div className="anvi-vignette" aria-hidden="true" />

      {/* Noise Grain */}
      <div className="anvi-noise-overlay" aria-hidden="true">
        <svg width="100%" height="100%">
          <filter id="anvi-noise-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#anvi-noise-filter)" />
        </svg>
      </div>

      {/* Center Brand Block */}
      <div className="anvi-brand-container">
        <div className="anvi-brand-monogram">
          <svg className="anvi-monogram-svg" viewBox="0 0 1203 788" fill="none">
            <path
              className="anvi-monogram-path"
              d={AN_MONOGRAM_PATH}
              pathLength="100"
              fillRule="evenodd"
              clipRule="evenodd"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <h1 className="anvi-brand-title">{PRELOADER_CONFIG.companyName}</h1>

        <div className="anvi-divider-line anvi-divider-top" />

        <div className="anvi-subsidiaries-wrap">
          <p className="anvi-subsidiary-name anvi-sub-first">{PRELOADER_CONFIG.subsidiary1}</p>
          <p className="anvi-subsidiary-name anvi-sub-second">{PRELOADER_CONFIG.subsidiary2}</p>
        </div>

        <div className="anvi-divider-line anvi-divider-bottom" />
      </div>

      {/* Bottom Progress Bar */}
      <div className="anvi-bottom-progress">
        <div className="anvi-progress-track">
          <div className="anvi-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="anvi-progress-value">
          {String(Math.floor(progress)).padStart(2, '0')}%
        </span>
      </div>
    </div>
  );
}
