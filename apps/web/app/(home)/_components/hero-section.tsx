"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { Link2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- used again when the hero URL handoff is uncommented
import { URL_PLACEHOLDERS, validateVideoUrl } from "@/lib/url-placeholders";
import HeroDemoCarousel from "./hero-demo-carousel";

// const BADGES = [
//   { icon: Zap, label: "10x faster editing" },
//   { icon: Scissors, label: "AI-powered clips" },
//   { icon: Play, label: "Auto captions" },
// ];

export default function HeroSection() {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState<string | null>(null);
  const { isSignedIn } = useAuth();
  const router = useRouter();

  const handleUploadClick = () => {
    if (isSignedIn) {
      router.push("/dashboard?upload=1");
    } else {
      router.push("/sign-up?redirect_url=/dashboard?upload=1");
    }
  };

  const goToDashboard = (e?: React.FormEvent) => {
    e?.preventDefault();
    // Temporary: only open the dashboard. Forwarding ?url= started a clip and skipped the pause. Restore the block below on Monday.
    router.push("/dashboard");

    /* Restore on Monday:
    const trimmed = url.trim();

    // If a URL was entered, validate it before proceeding
    if (trimmed) {
      const validation = validateVideoUrl(trimmed);
      if (!validation.valid) {
        setUrlError(validation.error ?? "Please enter a valid video URL.");
        return;
      }
      setUrlError(null);
    }

    const destination = trimmed
      ? `/dashboard?url=${encodeURIComponent(trimmed)}`
      : "/dashboard";

    if (isSignedIn) {
      router.push(destination);
    } else {
      const signUpUrl = trimmed
        ? `/sign-up?redirect_url=${encodeURIComponent(destination)}`
        : "/sign-up";
      router.push(signUpUrl);
    }
    */
  };

  const handleInputSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    goToDashboard(e);
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-start overflow-hidden px-4 pt-36 sm:pt-42 md:pt-46 pb-12">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.015] blur-[120px]" />
      </div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-8">
        {/* Badge row */}
        {/* <div className="flex flex-wrap items-center justify-center gap-2">
          {BADGES.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] font-medium text-white/50"
            >
              <Icon className="h-3 w-3 text-white/70" strokeWidth={2.5} />
              {label}
            </span>
          ))}
        </div> */}

        {/* Headline */}
        <div className="flex flex-col items-center gap-4 text-center">
          {/* Line 1 — small label */}
          <p className="text-[14px] font-semibold tracking-[0.18em] uppercase text-white/70">
            AI Video Clipping Tool
          </p>

          {/* Line 2 — big H1: smaller on mobile, single line on desktop */}
          <h1 className="max-w-[380px] sm:max-w-full text-[2.2rem] sm:text-[clamp(2.4rem,4.2vw,4.2rem)] lg:sm:text-[clamp(2.2rem,3.9vw,3.8rem)] leading-[1.1] tracking-[-0.02em] text-white text-center sm:whitespace-nowrap">
            Turn long videos into viral short clips with AI.
          </h1>

          {/* Line 3 — short subline: wraps on mobile, full width on desktop */}
          <p className="max-w-[330px] sm:max-w-full text-[clamp(0.9rem,1.8vw,1rem)] font-normal leading-relaxed text-white/50">
            Drop a video. <strong className="font-medium text-white/75">Choppr AI</strong> clips, captions, and reframes it for TikTok, Reels, and Shorts.
          </p>
        </div>

        {/* Input + CTA */}
        <div className="flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-3">
          {/* URL input — full width on mobile */}
          <div className={cn(
              "flex min-h-[48px] h-12 w-full min-w-0 flex-1 items-center gap-2.5 rounded-2xl border px-3.5 sm:px-4 transition-all duration-200",
              "border-white/12 bg-white/[0.07] focus-within:border-white/30 focus-within:bg-white/10",
              urlError && "border-red-500/40",
            )}
          >
            <Link2 className="h-4 w-4 shrink-0 text-white/45" />
            <div className="min-w-0 flex-1 h-full">
              <PlaceholdersAndVanishInput
                inline
                placeholders={URL_PLACEHOLDERS}
                value={url}
                onValueChange={v => { setUrl(v); if (urlError) setUrlError(null); }}
                onSubmit={handleInputSubmit}
                hideSubmitButton
              />
            </div>
          </div>
          {urlError && (
            <p className="w-full text-[12px] text-red-400/90 px-1 -mt-1">{urlError}</p>
          )}

          {/* Buttons — below input on mobile, beside on desktop */}
          <div className="flex w-full sm:w-auto items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => goToDashboard()}
              className="cursor-pointer flex-1 sm:flex-none rounded-2xl bg-white px-4 py-2.5 sm:px-5 sm:py-3.5 text-[13px] sm:text-[14px] font-semibold text-black transition-all hover:bg-white/90 active:scale-95 whitespace-nowrap"
            >
              Get free clips
            </button>
            <span className="text-[12px] sm:text-[13px] text-white/40 shrink-0">or</span>
            <button
              type="button"
              onClick={handleUploadClick}
              className="cursor-pointer flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-white/12 bg-white/6 px-4 py-2.5 sm:px-5 sm:py-3.5 text-[13px] sm:text-[14px] font-medium text-white/55 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white/80 active:scale-95 whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Upload files
            </button>
          </div>
        </div>

        {/* Social proof */}
        <p className="text-[12.5px] text-white/45">
          No credit card required &nbsp;·&nbsp; Start creating in seconds
        </p>
      </div>

      {/* Feature demos — carousel spans full screen width */}
      <div className="relative z-10 mt-12 w-full max-w-none px-2 sm:px-6">
        <HeroDemoCarousel />
      </div>
    </section>
  );
}
