import { useEffect, useState, useRef } from 'react';
import './ContainerDoorPreloader.css';

interface ContainerDoorPreloaderProps {
  onComplete?: () => void;
  forceShow?: boolean;
}

const STORAGE_KEY = 'anvi_groups_preloader_seen_v4';
const MONOGRAM_PATH =
  'M 3.0 679.0 L 8.0 695.0 L 24.0 722.0 L 40.0 739.0 L 63.0 755.0 L 102.0 769.0 L 117.0 771.0 L 154.0 769.0 L 191.0 756.0 L 217.0 739.0 L 232.0 725.0 L 370.0 540.0 L 384.0 526.0 L 667.0 526.0 L 672.0 521.0 L 630.0 448.0 L 622.0 442.0 L 237.0 442.0 L 191.0 449.0 L 156.0 460.0 L 115.0 481.0 L 86.0 503.0 L 59.0 531.0 L 27.0 574.0 L 8.0 610.0 L 0.0 648.0 Z M 275.0 528.0 L 268.0 536.0 L 263.0 544.0 L 259.0 548.0 L 257.0 552.0 L 253.0 556.0 L 246.0 567.0 L 240.0 573.0 L 235.0 582.0 L 231.0 586.0 L 217.0 605.0 L 210.0 616.0 L 206.0 620.0 L 201.0 628.0 L 191.0 640.0 L 187.0 647.0 L 180.0 655.0 L 173.0 666.0 L 165.0 676.0 L 152.0 689.0 L 142.0 696.0 L 136.0 699.0 L 127.0 702.0 L 115.0 702.0 L 107.0 699.0 L 101.0 695.0 L 94.0 688.0 L 86.0 674.0 L 83.0 663.0 L 83.0 649.0 L 85.0 640.0 L 88.0 632.0 L 95.0 619.0 L 105.0 608.0 L 107.0 604.0 L 133.0 574.0 L 153.0 554.0 L 162.0 547.0 L 180.0 537.0 L 205.0 529.0 L 224.0 526.0 Z M 195.0 411.0 L 296.0 405.0 L 507.0 117.0 L 543.0 91.0 L 583.0 88.0 L 621.0 106.0 L 878.0 507.0 L 927.0 537.0 L 991.0 533.0 L 1033.0 500.0 L 1049.0 466.0 L 1053.0 113.0 L 1070.0 87.0 L 1100.0 86.0 L 1119.0 112.0 L 1119.0 618.0 L 1101.0 663.0 L 1061.0 695.0 L 1020.0 707.0 L 968.0 706.0 L 930.0 691.0 L 892.0 659.0 L 627.0 227.0 L 595.0 200.0 L 562.0 194.0 L 522.0 209.0 L 378.0 410.0 L 475.0 407.0 L 562.0 295.0 L 790.0 676.0 L 833.0 728.0 L 877.0 759.0 L 951.0 784.0 L 1018.0 787.0 L 1085.0 773.0 L 1162.0 719.0 L 1200.0 633.0 L 1195.0 75.0 L 1162.0 27.0 L 1099.0 3.0 L 1033.0 16.0 L 986.0 60.0 L 968.0 108.0 L 968.0 436.0 L 956.0 460.0 L 706.0 61.0 L 665.0 24.0 L 590.0 0.0 L 512.0 10.0 L 447.0 54.0 Z';

export const ContainerDoorPreloader: React.FC<ContainerDoorPreloaderProps> = ({
  onComplete,
  forceShow = false,
}) => {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<number>(1); // Steps 1 to 6
  const [exitPhase, setExitPhase] = useState<'idle' | 'unlocked' | 'doors-open' | 'finished'>('idle');
  const [progress, setProgress] = useState(0);
  const hasFinishedRef = useRef(false);

  useEffect(() => {
    // 1. Session Storage & URL bypass checks
    let shouldPlay = forceShow;
    if (!shouldPlay) {
      try {
        const params = new URLSearchParams(window.location.search);
        const hasBypass = params.has('intro') || params.has('preloader');
        const seen = sessionStorage.getItem(STORAGE_KEY);
        shouldPlay = hasBypass || !seen;
      } catch {
        shouldPlay = true;
      }
    }

    // 2. Accessibility: prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion && !forceShow) {
      try {
        sessionStorage.setItem(STORAGE_KEY, 'true');
      } catch {
        // ignore
      }
      onComplete?.();
      return;
    }

    if (!shouldPlay) {
      onComplete?.();
      return;
    }

    setVisible(true);

    // Scroll lock
    document.documentElement.classList.add('anvi-preloader-active');
    document.body.classList.add('anvi-preloader-active');

    // 3. Continuous 0% -> 100% progress counter over 6000ms
    const totalDuration = 6000;
    const startTime = performance.now();
    let animFrame: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.floor((elapsed / totalDuration) * 100));
      setProgress(pct);

      if (elapsed < totalDuration) {
        animFrame = requestAnimationFrame(tick);
      } else {
        setProgress(100);
      }
    };
    animFrame = requestAnimationFrame(tick);

    // 4. Storyboard Steps Timeline:
    // Step 1: 0.0s - 1.2s (Container Entrance)
    // Step 2: 1.2s - 2.4s (Logo Neon Outline Draw)
    // Step 3: 2.4s - 3.0s (Logo Fill to Solid White)
    // Step 4: 3.0s - 4.0s (Brand Reveal: Camera Push-in, Translucent Glass Overlay, Title Settle)
    // Step 5: 4.0s - 5.0s (Subsidiaries Reveal)
    // Step 6: 5.0s - 6.0s (Loading Progress Bar & 100%)

    const t2 = setTimeout(() => setStep(2), 1200);
    const t3 = setTimeout(() => setStep(3), 2400);
    const t4 = setTimeout(() => setStep(4), 3000);
    const t5 = setTimeout(() => setStep(5), 4000);
    const t6 = setTimeout(() => setStep(6), 5000);

    // Exit transition starts at 6000ms
    const tExit = setTimeout(() => {
      startExitSequence();
    }, 6000);

    // 8000ms Failsafe timer so user is never stuck
    const tFailsafe = setTimeout(() => {
      finishPreloader();
    }, 8000);

    return () => {
      cancelAnimationFrame(animFrame);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(tExit);
      clearTimeout(tFailsafe);
      document.documentElement.classList.remove('anvi-preloader-active');
      document.body.classList.remove('anvi-preloader-active');
    };
  }, [forceShow]);

  const startExitSequence = () => {
    // Phase 1: Cam handles rotate, locking bars slide up, text/glass overlay fades (0.4s)
    setExitPhase('unlocked');

    // Phase 2: Double doors swing open 3D + container zooms into camera (1.1s)
    setTimeout(() => {
      setExitPhase('doors-open');
    }, 400);

    // Phase 3: Complete & unmount
    setTimeout(() => {
      finishPreloader();
    }, 1550);
  };

  const finishPreloader = () => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;

    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // ignore
    }

    document.documentElement.classList.remove('anvi-preloader-active');
    document.body.classList.remove('anvi-preloader-active');

    setExitPhase('finished');
    setVisible(false);
    onComplete?.();
  };

  if (!visible) return null;

  return (
    <div
      className={`anvi-preloader anvi-storyboard-preloader step-${step} exit-${exitPhase}`}
      data-step={step}
      role="dialog"
      aria-modal="true"
      aria-label="ANVI GROUPS Preloader"
    >
      {/* 1. SCENE BACKGROUND LAYERS */}
      <div className="anvi-scene-bg" />
      <div className="anvi-center-glow" />
      <div className="anvi-light-streaks" />
      <div className="anvi-bg-vignette" />

      {/* 2. MAIN STAGE (Centerpiece & Reflective Floor) */}
      <div className="anvi-stage">
        
        {/* Container Viewport with 3D perspective for door opening */}
        <div className="anvi-container-wrapper">
          
          {/* Inner Light Glow behind doors (floods out upon exit swing) */}
          <div className="container-inner-portal-glow" />

          {/* Front-Facing Orange Shipping Container */}
          <div className="container-body">
            
            {/* 4 Corner Castings (Dark metallic blocks with oval apertures) */}
            <div className="corner-casting corner-tl"><div className="corner-hole" /></div>
            <div className="corner-casting corner-tr"><div className="corner-hole" /></div>
            <div className="corner-casting corner-bl"><div className="corner-hole" /></div>
            <div className="corner-casting corner-br"><div className="corner-hole" /></div>

            {/* Industrial Hinges on Outer Edges (3 left, 3 right) */}
            <div className="container-hinge hinge-lt" />
            <div className="container-hinge hinge-lm" />
            <div className="container-hinge hinge-lb" />
            <div className="container-hinge hinge-rt" />
            <div className="container-hinge hinge-rm" />
            <div className="container-hinge hinge-rb" />

            {/* Double Door Assembly */}
            <div className="container-doors">
              
              {/* LEFT DOOR LEAF */}
              <div className="door-leaf door-left">
                {/* Corrugated Panels */}
                <div className="corrugated-grooves">
                  <div className="corrugated-ridge" />
                  <div className="corrugated-ridge" />
                </div>

                {/* Left Half of White AN Monogram */}
                <div className="monogram-clip-wrap clip-left">
                  <svg
                    viewBox="0 0 1203 788"
                    className="monogram-svg"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <path
                      d={MONOGRAM_PATH}
                      className="monogram-path"
                      pathLength={100}
                    />
                  </svg>
                </div>

                {/* 2 Vertical Silver Locking Bars */}
                <div className="locking-bar-assembly bar-1">
                  <div className="bar-clamp clamp-top" />
                  <div className="locking-rod" />
                  <div className="bar-clamp clamp-bot" />
                  <div className="cam-handle-mount">
                    <div className="cam-handle" />
                  </div>
                </div>

                <div className="locking-bar-assembly bar-2">
                  <div className="bar-clamp clamp-top" />
                  <div className="locking-rod" />
                  <div className="bar-clamp clamp-bot" />
                  <div className="cam-handle-mount">
                    <div className="cam-handle" />
                  </div>
                </div>
              </div>

              {/* Black Center Seam */}
              <div className="door-center-seam" />

              {/* RIGHT DOOR LEAF */}
              <div className="door-leaf door-right">
                {/* Corrugated Panels */}
                <div className="corrugated-grooves">
                  <div className="corrugated-ridge" />
                  <div className="corrugated-ridge" />
                </div>

                {/* Right Half of White AN Monogram */}
                <div className="monogram-clip-wrap clip-right">
                  <svg
                    viewBox="0 0 1203 788"
                    className="monogram-svg"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <path
                      d={MONOGRAM_PATH}
                      className="monogram-path"
                      pathLength={100}
                    />
                  </svg>
                </div>

                {/* 2 Vertical Silver Locking Bars */}
                <div className="locking-bar-assembly bar-1">
                  <div className="bar-clamp clamp-top" />
                  <div className="locking-rod" />
                  <div className="bar-clamp clamp-bot" />
                  <div className="cam-handle-mount">
                    <div className="cam-handle" />
                  </div>
                </div>

                <div className="locking-bar-assembly bar-2">
                  <div className="bar-clamp clamp-top" />
                  <div className="locking-rod" />
                  <div className="bar-clamp clamp-bot" />
                  <div className="cam-handle-mount">
                    <div className="cam-handle" />
                  </div>
                </div>
              </div>

            </div>

            {/* TRANSLUCENT WARM-ORANGE GLASS OVERLAY (Steps 4-6) */}
            <div className="door-glass-overlay">
              
              {/* Brand Content (Positioned ON the container doors as in Storyboard Frames 4-6) */}
              <div className="door-content-box">
                
                {/* Monogram Spacer (Leaves space for the logo in upper-middle) */}
                <div className="monogram-ghost-spacer" />

                {/* "ANVI GROUPS" Title (Frame 4) */}
                <h1 className="brand-title">ANVI GROUPS</h1>

                {/* 1px Glowing Horizontal Divider Line (Frame 4) */}
                <div className="brand-divider-line" />

                {/* Subsidiaries Stack (Frame 5) */}
                <div className="subsidiaries-list">
                  <div className="subsidiary-item sub-1">ANVI TECH INDIA PVT. LTD.</div>
                  <div className="subsidiary-item sub-2">ANVI MERCANTILE PVT. LTD.</div>
                </div>

                {/* Loading Progress Bar with Percentage Counter (Frame 6) */}
                <div className="progress-container-row">
                  <div className="progress-track-bar">
                    <div
                      className="progress-fill-bar"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="progress-counter-text">{progress}%</span>
                </div>

              </div>
            </div>

          </div>

          {/* Floor Shadow Under Container */}
          <div className="container-ground-shadow" />
        </div>

        {/* 3. REFLECTIVE DARK POLISHED FLOOR (Bottom ~25%) */}
        <div className="anvi-reflective-floor">
          <div className="floor-orange-sheen" />
          {/* Flipped, blurred reflection of container */}
          <div className="floor-mirror-reflection">
            <div className="mirrored-container-replica" />
          </div>
          <div className="floor-fade-mask" />
        </div>

      </div>
    </div>
  );
};

export default ContainerDoorPreloader;
