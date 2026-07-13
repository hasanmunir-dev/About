"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const SLIDE_COUNT = 10;

const slides = Array.from({ length: SLIDE_COUNT }, (_, index) => ({
  number: index + 1,
  src: `/slides/slide-${index + 1}.png`,
  alt: `Hasan Munir professional presentation slide ${index + 1}`,
}));

const profileLinks = [
  {
    label: "Portfolio",
    href: "https://hasanmunir.dev",
    icon: Globe,
  },
  {
    label: "GitHub",
    href: "https://github.com/hasanmunir-dev",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/hasanmunir-dev",
    icon: FaLinkedin,
  },
];

export default function PresentationViewer() {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const activeSlide = slides[index];
  const progress = useMemo(() => ((index + 1) / slides.length) * 100, [index]);

  const goNext = useCallback(() => {
    setIndex((current) => Math.min(current + 1, slides.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setIndex((current) => Math.max(current - 1, 0));
  }, []);

  const reset = () => {
    setIndex(0);
    setAutoPlay(false);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "Escape") setIsFullscreen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = window.setInterval(() => {
      setIndex((current) => {
        if (current === slides.length - 1) {
          setAutoPlay(false);
          return current;
        }

        return current + 1;
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const showLinks = index === 8 || index === 9;

  return (
    <main
      className={cn(
        "presentation-grid relative min-h-screen overflow-hidden px-4 py-5 text-white sm:px-6 lg:px-8",
        isFullscreen && "fixed inset-0 z-50 bg-[#090f1c]",
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.18),transparent_34rem)]" />

      <section className="relative mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col">
        <Header
          index={index}
          total={slides.length}
          autoPlay={autoPlay}
          isFullscreen={isFullscreen}
          onAutoPlay={() => setAutoPlay((value) => !value)}
          onFullscreen={() => setIsFullscreen((value) => !value)}
          onReset={reset}
        />

        <div className="grid flex-1 items-center gap-6 py-5 lg:grid-cols-[1fr_18rem]">
          <motion.div
            layout
            className="relative mx-auto w-full max-w-6xl"
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
          >
            <div className="slide-shadow relative overflow-hidden rounded-xl border border-white/10 bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.src}
                  initial={{ opacity: 0, scale: 0.985, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.99, y: -8 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    width={1280}
                    height={720}
                    priority={index === 0}
                    className="aspect-video h-auto w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                onClick={goPrev}
                disabled={index === 0}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/15 bg-black/45 p-3 text-white backdrop-blur transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-20 md:block"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                onClick={goNext}
                disabled={index === slides.length - 1}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/15 bg-black/45 p-3 text-white backdrop-blur transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-20 md:block"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-sky-400"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>

            <MobileControls
              index={index}
              total={slides.length}
              onPrev={goPrev}
              onNext={goNext}
            />

            {showLinks && <ProfileLinks />}
          </motion.div>

          <Aside
            index={index}
            total={slides.length}
            setIndex={setIndex}
            autoPlay={autoPlay}
          />
        </div>
      </section>
    </main>
  );
}

function Header({
  index,
  total,
  autoPlay,
  isFullscreen,
  onAutoPlay,
  onFullscreen,
  onReset,
}: {
  index: number;
  total: number;
  autoPlay: boolean;
  isFullscreen: boolean;
  onAutoPlay: () => void;
  onFullscreen: () => void;
  onReset: () => void;
}) {
  return (
    <header className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="border-sky-300/30 bg-sky-400/10 text-sky-200 hover:bg-sky-400/10">
            Professional Profile
          </Badge>
          <Badge className="border-white/10 bg-white/5 text-slate-300 hover:bg-white/5">
            Slide {index + 1} / {total}
          </Badge>
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          Hasan Munir Presentation
        </h1>

        <p className="mt-1 max-w-2xl text-sm text-slate-400">
          Full-Stack Software Engineer · Next.js · React · FastAPI · Supabase
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="icon" onClick={onReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Restart</TooltipContent>
        </Tooltip>

        <Button
          variant={autoPlay ? "default" : "secondary"}
          onClick={onAutoPlay}
          className="gap-2"
        >
          <Play className="h-4 w-4" />
          {autoPlay ? "Playing" : "Auto Play"}
        </Button>

        <Button variant="secondary" onClick={onFullscreen} className="gap-2">
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
          {isFullscreen ? "Exit" : "Focus"}
        </Button>

        <Button asChild className="bg-sky-400 text-slate-950 hover:bg-sky-300">
          <Link href="/hasan-munir-executive-profile.pptx">
            <Download className="h-4 w-4" />
            PPTX
          </Link>
        </Button>
      </div>
    </header>
  );
}

function MobileControls({
  index,
  total,
  onPrev,
  onNext,
}: {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="mt-4 flex items-center justify-between gap-3 md:hidden">
      <Button variant="secondary" onClick={onPrev} disabled={index === 0}>
        <ChevronLeft className="mr-2 h-4 w-4" />
        Prev
      </Button>

      <span className="text-sm text-slate-400">
        {index + 1} / {total}
      </span>

      <Button
        variant="secondary"
        onClick={onNext}
        disabled={index === total - 1}
      >
        Next
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}

function Aside({
  index,
  total,
  setIndex,
  autoPlay,
}: {
  index: number;
  total: number;
  setIndex: (index: number) => void;
  autoPlay: boolean;
}) {
  return (
    <aside className="hidden rounded-xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur lg:block">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-white">Slides</p>
        <span className="text-xs text-slate-400">
          {autoPlay ? "Auto playing" : "Manual"}
        </span>
      </div>

      <Separator className="my-4 bg-white/10" />

      <div className="grid gap-2">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={cn(
              "flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition",
              index === i
                ? "border-sky-300/50 bg-sky-400/15 text-sky-100"
                : "border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-white",
            )}
          >
            <span>Slide {i + 1}</span>
            {index === i && (
              <span className="h-2 w-2 rounded-full bg-sky-300" />
            )}
          </button>
        ))}
      </div>

      <Separator className="my-4 bg-white/10" />

      <p className="text-xs leading-relaxed text-slate-400">
        Use keyboard arrows for quick navigation. Links become active on the
        links/closing slides.
      </p>
    </aside>
  );
}

function ProfileLinks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mt-5 flex flex-wrap justify-center gap-3"
    >
      {profileLinks.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:border-sky-300/50 hover:bg-sky-400/15"
          >
            <Icon className="h-4 w-4 text-sky-300" />
            {item.label}
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-200" />
          </a>
        );
      })}
    </motion.div>
  );
}
