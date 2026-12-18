import { useState, useEffect } from 'react';
import { ContainerDoorPreloader } from '@/components/global/ContainerDoorPreloader';
import { AnviGroupsPreloader } from '@/components/global/AnviGroupsPreloader';
import { SEO } from '@/components/global/SEO';
import { Play, RotateCcw, ShieldCheck, Sparkles, Box, CheckCircle2, Image as ImageIcon } from 'lucide-react';

export default function GifPreloaderPage() {
  const [key, setKey] = useState(1);
  const [isPreloaderActive, setIsPreloaderActive] = useState(true);
  const [exitCount, setExitCount] = useState(0);
  const [activeMode, setActiveMode] = useState<'container' | 'shutter'>('container');

  const handleReplay = (mode?: 'container' | 'shutter') => {
    try {
      sessionStorage.removeItem('anvi_groups_preloader_seen_v4');
    } catch {
      // ignore
    }
    if (mode) {
      setActiveMode(mode);
    }
    setIsPreloaderActive(true);
    setKey((prev) => prev + 1);
  };

  const handleComplete = () => {
    setIsPreloaderActive(false);
    setExitCount((prev) => prev + 1);
  };

  useEffect(() => {
    // Clear session storage on initial mount so visiting /gif ALWAYS tests the preloader fresh
    try {
      sessionStorage.removeItem('anvi_groups_preloader_seen_v4');
    } catch {
      // ignore
    }
  }, []);

  return (
    <>
      <SEO
        title="Luxury Container Splash Screen Testing Studio | ANVI GROUPS"
        description="Interactive laboratory for testing, customizing, and previewing the Anvi Groups luxury shipping container preloader matching the 6-frame storyboard."
      />

      {/* The Active Luxury Cinematic Preloader Component */}
      {isPreloaderActive && activeMode === 'container' && (
        <ContainerDoorPreloader
          key={`preloader-container-${key}`}
          forceShow={true}
          onComplete={handleComplete}
        />
      )}

      {isPreloaderActive && activeMode === 'shutter' && (
        <AnviGroupsPreloader
          key={`preloader-shutter-${key}`}
          forceShow={true}
          onComplete={handleComplete}
        />
      )}

      {/* Laboratory & Testing Workbench (Visible when preloader exits or in background) */}
      <div className="min-h-screen bg-[#070b14] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 font-sans selection:bg-[#ff7a1a] selection:text-white">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-widest bg-gradient-to-r from-[#ff7a1a] to-[#d9480f] text-white px-2.5 py-0.5 rounded-full font-mono">
                  DEV LAB · /gif
                </span>
                <span className="text-xs text-white/50 font-mono">
                  Completed Runs: {exitCount}
                </span>
                <span className="text-xs text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                  Mode: {activeMode === 'container' ? '6-Frame Storyboard 3D Container' : 'Shutter Style'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-headline text-white">
                Storyboard Splash Screen Testing Studio
              </h1>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                Matching the 6-frame visual storyboard exactly: front-facing orange container, reflective polished dark floor, radiating light streaks, neon outline logo draw, brand reveal, and 3D door swing exit.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => handleReplay('container')}
                className="px-5 py-3.5 bg-gradient-to-r from-[#ff7a1a] to-[#d9480f] hover:from-[#ff8c3a] hover:to-[#e0531a] text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-orange-950/40 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Box className="w-4 h-4" />
                Play Storyboard Preloader
              </button>
              <button
                onClick={() => handleReplay('shutter')}
                className="px-4 py-3.5 bg-white/10 hover:bg-white/15 text-slate-200 rounded-xl font-semibold text-xs flex items-center gap-2 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                Play Shutter Style
              </button>
            </div>
          </div>

          {/* Storyboard Reference Card */}
          <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-400">
                <ImageIcon className="w-5 h-5" />
                <h3 className="font-bold text-sm uppercase tracking-wider text-white">
                  Visual Source of Truth: 6-Frame Storyboard (/docs/splash-storyboard.png)
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">6 Distinct Storyboard Steps</span>
            </div>
            <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/40">
              <img
                src="/docs/splash-storyboard.png"
                alt="ANVI GROUPS 6-Frame Storyboard"
                className="w-full object-contain max-h-[380px]"
                onError={(e) => {
                  // Fallback in case of static asset path resolution
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* Quick Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-amber-400">
                <Sparkles className="w-4 h-4" />
                <h3 className="font-bold text-sm uppercase tracking-wider text-white">Scene &amp; Lighting</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Brown-to-black vignette (#1a0803 → #7A2406), horizontal light streaks radiating at mid-height, and bottom 25% reflective polished floor with mirrored container.
              </p>
            </div>

            <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#ff7a1a]">
                <Box className="w-4 h-4" />
                <h3 className="font-bold text-sm uppercase tracking-wider text-white">Neon Draw &amp; Glass Overlay</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Step 2 draws glowing neon outline, Step 3 fills to solid white, Step 4 pushes in camera with warm orange glass overlay and reveals ANVI GROUPS.
              </p>
            </div>

            <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <h3 className="font-bold text-sm uppercase tracking-wider text-white">Exit &amp; Reliability</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Step 6 progress bar with tabular 100%, followed by cam handle unlock, 3D double doors swing open (rotateY ±105°), portal zoom, and 8000ms safety timeout.
              </p>
            </div>
          </div>

          {/* 6-Step Storyboard Checklist */}
          <div className="bg-[#0f172a]/80 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-lg font-bold text-white font-headline flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              6-Frame Storyboard Specification Compliance
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[#ff7a1a] font-bold">FRAME 1 · CONTAINER ENTRANCE (0.0s – 1.2s)</div>
                <div className="text-slate-300">✓ Container slides up and zooms scale 0.88 → 1.0</div>
                <div className="text-slate-300">✓ Radiating horizontal light streaks &amp; floor reflections fade in</div>
                <div className="text-slate-300">✓ Door face is clean: bars &amp; corrugated panels only, no logo</div>
              </div>

              <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[#ff7a1a] font-bold">FRAME 2 · LOGO ANIMATION (1.2s – 2.4s)</div>
                <div className="text-slate-300">✓ White AN monogram draws as glowing NEON OUTLINE</div>
                <div className="text-slate-300">✓ White core with amber glow (drop-shadow 0 0 6px #fff, 16px #FF7A1A)</div>
                <div className="text-slate-300">✓ Stroke-dashoffset line draw across center seam</div>
              </div>

              <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[#ff7a1a] font-bold">FRAME 3 · LOGO COMPLETE (2.4s – 3.0s)</div>
                <div className="text-slate-300">✓ Monogram fill transitions from transparent to solid #FFFFFF</div>
                <div className="text-slate-300">✓ Neon glow softens to gentle pure white halo</div>
                <div className="text-slate-300">✓ Logo bold and clean as shown in Frame 3</div>
              </div>

              <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[#ff7a1a] font-bold">FRAME 4 · BRAND REVEAL (3.0s – 4.0s)</div>
                <div className="text-slate-300">✓ Camera push-in: container scales 1.0 → 1.12, floor slides down</div>
                <div className="text-slate-300">✓ Translucent warm-orange glass overlay fades in (blur 6px)</div>
                <div className="text-slate-300">✓ Logo moves up slightly (translateY -4%)</div>
                <div className="text-slate-300">✓ "ANVI GROUPS" in luxury serif with glowing 1px divider</div>
              </div>

              <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[#ff7a1a] font-bold">FRAME 5 · SUBSIDIARIES REVEAL (4.0s – 5.0s)</div>
                <div className="text-slate-300">✓ 1. "ANVI TECH INDIA PVT. LTD." fades up</div>
                <div className="text-slate-300">✓ 2. "ANVI MERCANTILE PVT. LTD." fades up</div>
                <div className="text-slate-300">✓ Plus Jakarta Sans, uppercase, weight 600, pure #FFFFFF</div>
              </div>

              <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="text-[#ff7a1a] font-bold">FRAME 6 · LOADING PROGRESS &amp; EXIT (5.0s – 6.0s+)</div>
                <div className="text-slate-300">✓ Rounded 6px progress bar with gradient fill + tabular 100%</div>
                <div className="text-slate-300">✓ Cam handles unlock &amp; locking bars slide up (0.4s)</div>
                <div className="text-slate-300">✓ Double doors swing open 3D (rotateY ±105°) with portal glow</div>
                <div className="text-slate-300">✓ Container scales 1 → 2.4 and fades into application</div>
              </div>
            </div>
          </div>

          {/* Test Buttons Toolbar */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => handleReplay('container')}
              className="px-5 py-2.5 bg-gradient-to-r from-[#ff7a1a] to-[#d9480f] hover:from-[#ff8c3a] hover:to-[#e0531a] text-white rounded-xl text-xs font-bold font-headline flex items-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Storyboard Splash Screen
            </button>
            <a
              href="/gif?intro"
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white rounded-xl text-xs font-bold font-mono transition-all"
            >
              Test with ?intro bypass
            </a>
            <a
              href="/gif?preloader"
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white rounded-xl text-xs font-bold font-mono transition-all"
            >
              Test with ?preloader bypass
            </a>
          </div>

        </div>
      </div>
    </>
  );
}
