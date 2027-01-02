"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { gsap, registerGsap } from "@/lib/gsap";
import { KAYWA_INFO, KAYWA_SERVICES, KaywaServiceId } from "@/data/kaywa";
import {
  DummyChatbot,
  ModeBottomSheet,
  ModernFooter,
  ModernNavbar,
  useThemeAndLang,
} from "./StudioWidgets";
import { RichSections } from "./RichSections";

const CHAPTERS = [
  { id: "ch1", label: "Muslimah", targetProgress: 0.02 },
  { id: "ch2", label: "Privasi", targetProgress: 0.28 },
  { id: "ch3", label: "Kenyamanan", targetProgress: 0.50 },
  { id: "ch4", label: "Detail", targetProgress: 0.72 },
  { id: "ch5", label: "Reservasi", targetProgress: 0.94 },
] as const;

export function KaywaExperience() {
  const [serviceId, setServiceId] = useState<KaywaServiceId>("hijab-hair");
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(KAYWA_SERVICES[0].hotspots[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(KAYWA_SERVICES[0].options[0].id);
  const [preferredDay, setPreferredDay] = useState("Weekday (Senin – Jumat)");
  const [preferredTime, setPreferredTime] = useState("Pagi (09:00 – 12:00)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { dark, toggleDark, lang, toggleLang } = useThemeAndLang();

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseRx: 0, baseRy: 0 });

  const runwayRef = useRef<HTMLDivElement>(null);
  const warmWashRef = useRef<HTMLDivElement>(null);
  const centerpieceRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2LeftRef = useRef<HTMLDivElement>(null);
  const ch2RightRef = useRef<HTMLDListElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const ch4Ref = useRef<HTMLDivElement>(null);
  const ch5Ref = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  const service = useMemo(
    () => KAYWA_SERVICES.find((s) => s.id === serviceId) ?? KAYWA_SERVICES[0],
    [serviceId]
  );

  const handleSelectService = (nextId: KaywaServiceId) => {
    setServiceId(nextId);
    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--kaywa-accent", service.accent);
    root.style.setProperty("--kaywa-accent-soft", service.accentSoft);
    setSelectedOptionId(service.options[0].id);
    setSelectedHotspotId(service.hotspots[0].id);
    setTilt({ rx: 0, ry: 0 });

    if (centerpieceRef.current) {
      gsap.fromTo(
        centerpieceRef.current,
        { scale: 0.94, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" }
      );
    }
  }, [service]);

  // Unified Mobile + Desktop 5-Chapter Pinned Scroll Choreography
  useEffect(() => {
    registerGsap();
    const runway = runwayRef.current;
    const centerpiece = centerpieceRef.current;
    if (!runway || !centerpiece) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 50, yPercent: 0, scale: 1.0, rotateZ: 0 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0, y: 34, pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });
      gsap.set(railRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway, start: "top top", end: "bottom bottom", scrub: 0.65, invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            setActiveChapter(p < 0.17 ? 0 : p < 0.4 ? 1 : p < 0.62 ? 2 : p < 0.83 ? 3 : 4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.12, ease: "power2.in" }, 0.06)
        .to(railRef.current, { opacity: 1, duration: 0.08 }, 0.10)
        .to(centerpiece, { xPercent: 0, scale: 0.88, rotateZ: -1.2, duration: 0.16, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { xPercent: 46, scale: 1.07, rotateZ: 1.4, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.3, duration: 0.10 }, 0.58)
        .to(centerpiece, { xPercent: 32, scale: 1.0, rotateZ: 0, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { xPercent: -50, scale: 0.92, rotateZ: -1, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current, railRef.current], { clearProps: "all" });
      };
    });

    mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 0, yPercent: 46, scale: 0.72, rotateZ: 0, opacity: 0.95 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0, y: 26, pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            setActiveChapter(p < 0.17 ? 0 : p < 0.4 ? 1 : p < 0.62 ? 2 : p < 0.83 ? 3 : 4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -22, pointerEvents: "none", duration: 0.11, ease: "power2.in" }, 0.06)
        .to(centerpiece, { yPercent: -2, scale: 0.74, rotateZ: -2, duration: 0.15, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { yPercent: 4, scale: 0.96, rotateZ: 2, opacity: 0.42, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.25, duration: 0.10 }, 0.58)
        .to(centerpiece, { yPercent: -4, scale: 0.80, rotateZ: 0, opacity: 1, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { yPercent: -34, scale: 0.64, opacity: 0.35, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current], { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  const activeHotspot = service.hotspots.find((h) => h.id === selectedHotspotId) ?? service.hotspots[0];
  const selectedOption = service.options.find((o) => o.id === selectedOptionId) ?? service.options[0];

  const whatsappBookingUrl = useMemo(() => {
    const msg = `Assalamualaikum Kaywa Salon Muslimah, saya ingin booking ${service.name} — ${selectedOption.label} (${selectedOption.duration}). Jadwal: ${preferredDay}, ${preferredTime}.`;
    return `${KAYWA_INFO.whatsappHref}?text=${encodeURIComponent(msg)}`;
  }, [service.name, selectedOption, preferredDay, preferredTime]);

  const jumpToChapter = (targetProgress: number) => {
    setMobileMenuOpen(false);
    const runway = runwayRef.current;
    if (!runway) return;
    window.scrollTo({
      top: runway.offsetTop + (runway.offsetHeight - window.innerHeight) * targetProgress,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const nudgeTurn = (deltaY: number) =>
    setTilt((prev) => ({ rx: prev.rx, ry: Math.max(-20, Math.min(20, prev.ry + deltaY)) }));

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, baseRx: tilt.rx, baseRy: tilt.ry };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    setTilt({
      rx: Math.max(-12, Math.min(12, dragRef.current.baseRx - (e.clientY - dragRef.current.startY) * 0.12)),
      ry: Math.max(-20, Math.min(20, dragRef.current.baseRy + (e.clientX - dragRef.current.startX) * 0.16)),
    });
  };
  const handlePointerUp = () => { dragRef.current.active = false; };

  return (
    <div className="relative min-h-screen">
      {/* MODERN FLOATING GLASS NAVBAR */}
      <ModernNavbar
        brandName={KAYWA_INFO.shortName}
        locationBadge="100% Muslimah · Metland Cibitung"
        accent={service.accent}
        modes={KAYWA_SERVICES.map((s) => ({ id: s.id, label: s.shortName, accent: s.accent }))}
        activeModeId={service.id}
        onSelectMode={(id) => handleSelectService(id as KaywaServiceId)}
        onOpenMobileSheet={() => setSheetOpen(true)}
        dark={dark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        ctaLabel={lang === "id" ? "Reservasi" : "Reserve"}
        onCtaClick={() => jumpToChapter(0.94)}
      />

      {/* UNIFIED MOBILE + DESKTOP 5-CHAPTER PINNED SCROLL STAGE */}
      <div id="top" ref={runwayRef} className="relative h-[460vh] lg:h-[520vh]">
        <div className="kaywa-stage-bg sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={warmWashRef}
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(60% 75% at 64% 48%, ${service.accentSoft} 0%, transparent 72%)` }}
          />

          <aside ref={railRef} aria-label="Chapters" className="absolute right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
            {CHAPTERS.map((ch, idx) => {
              const on = idx === activeChapter;
              return (
                <button key={ch.id} type="button" onClick={() => jumpToChapter(ch.targetProgress)} className="group flex h-7 items-center justify-end gap-3 cursor-pointer">
                  <span className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${on ? "opacity-100 translate-x-0 font-semibold text-deep" : "opacity-0 translate-x-1.5 text-deep-soft group-hover:opacity-100 group-hover:translate-x-0"}`}>
                    {ch.label}
                  </span>
                  <i className={`block h-2 w-2 rounded-full transition-all ${on ? "scale-150 kaywa-accent-bg" : "bg-deep/25 group-hover:bg-deep/55"}`} />
                </button>
              );
            })}
          </aside>

          {/* CENTERPIECE */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={centerpieceRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="pointer-events-auto relative w-[min(68vw,280px)] select-none cursor-grab active:cursor-grabbing lg:w-[min(30vw,410px)]"
              style={{ perspective: "1200px" }}
            >
              <div
                className="relative overflow-hidden rounded-[30px] border border-deep/12 bg-pearl shadow-[0_32px_80px_-20px_rgba(27,36,33,0.24)] transition-transform duration-150 ease-out"
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img src={service.image} alt={service.imageAlt} draggable={false} className="h-full w-full object-cover" />
                </div>
                {service.hotspots.map((spot) => {
                  const isSelected = spot.id === activeHotspot.id;
                  const showHs = activeChapter === 3;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      data-active={isSelected}
                      onClick={(e) => { e.stopPropagation(); setSelectedHotspotId(spot.id); }}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%`, opacity: showHs ? 1 : 0, visibility: showHs ? "visible" : "hidden" }}
                      className="kaywa-hs cursor-pointer"
                    >
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: isSelected ? "#FFFDF9" : service.accent }} />
                      <span>{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CH 1: HERO */}
          <div ref={ch1Ref} className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-[clamp(112px,15vh,168px)] lg:w-[min(45vw,640px)]">
            <div className="mb-3 inline-flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-deep-soft sm:text-[11px] lg:mb-4">
              <span className="inline-flex items-center gap-1.5 font-semibold kaywa-accent-text">
                <ShieldCheck className="h-3.5 w-3.5" />
                100% Khusus Muslimah
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-current kaywa-accent-text" />
                {KAYWA_INFO.rating} ({KAYWA_INFO.reviews} Reviews)
              </span>
            </div>

            <h1 className="font-serif text-[clamp(38px,10vw,90px)] font-semibold leading-[0.92] tracking-[-0.02em] text-deep lg:text-[clamp(52px,5.8vw,90px)]">
              {service.name}
              <span className="mt-1 block font-normal italic kaywa-accent-text">{service.tagline}</span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-deep-soft sm:text-base lg:mt-5">{service.summary}</p>

            <div className="mt-4 hidden flex-wrap gap-2 lg:flex lg:mt-6">
              {KAYWA_SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectService(s.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    s.id === service.id ? "border-transparent text-pearl" : "border-deep/15 bg-pearl/80 text-deep hover:border-deep/45"
                  }`}
                  style={s.id === service.id ? { backgroundColor: s.accent } : undefined}
                >
                  {s.shortName}
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-4 lg:mt-7">
              <button type="button" onClick={() => jumpToChapter(0.28)} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-pearl kaywa-accent-bg hover:opacity-90 sm:px-6 sm:py-3.5 sm:text-sm cursor-pointer">
                <span>{lang === "id" ? `Jelajahi ${service.name}` : `Explore ${service.name}`}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-deep-soft sm:inline">Scroll ↓</span>
            </div>
          </div>

          {/* CH 2 */}
          <div ref={ch2LeftRef} className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:w-[min(29vw,430px)] lg:-translate-y-1/2">
            <p className="kaywa-eyebrow">02 · Privasi &amp; Halal</p>
            <h2 className="mt-2 font-serif text-[clamp(30px,8vw,64px)] font-semibold leading-[0.95] text-deep lg:mt-3 lg:text-[clamp(40px,4.2vw,66px)]">
              Nyaman, tertutup, dan ramah ibadah.
            </h2>
            <p className="mt-3 hidden text-base leading-relaxed text-deep-soft lg:block">{service.note}</p>
          </div>

          <dl ref={ch2RightRef} className="absolute inset-x-5 bottom-5 z-30 m-0 grid grid-cols-2 gap-x-5 rounded-2xl bg-pearl/90 p-4 backdrop-blur-md lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:block lg:w-[min(21vw,310px)] lg:-translate-y-1/2 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            {service.specs.map((sp, i) => (
              <div key={sp.k} className={`border-t border-deep/15 py-2.5 lg:py-4 ${i === service.specs.length - 1 ? "lg:border-b" : ""}`}>
                <dt className="kaywa-spec-dt">{sp.k}</dt>
                <dd className="kaywa-spec-dd">{sp.v}</dd>
              </div>
            ))}
          </dl>

          {/* CH 3 */}
          <div ref={ch3Ref} className="absolute inset-x-5 top-20 bottom-6 z-30 flex flex-col justify-between lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(38vw,560px)] lg:-translate-y-1/2">
            <div>
              <p className="kaywa-eyebrow">03 · Kenyamanan Muslimah</p>
              <h2 className="mt-2 font-serif text-[clamp(34px,9vw,78px)] font-semibold leading-[0.94] text-deep lg:mt-3 lg:text-[clamp(44px,4.8vw,78px)]">
                <span className="italic kaywa-accent-text">{service.sensoryHeadline[0]}</span>{" "}
                <span>{service.sensoryHeadline[1]}</span>
              </h2>
            </div>
            <div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-deep sm:text-base lg:text-deep-soft">{service.sensoryLine}</p>
              <div className="mt-4 flex flex-wrap gap-2 lg:mt-6 lg:gap-2.5">
                {service.highlights.map((h) => (
                  <div key={h.label} className="inline-flex items-center gap-2 rounded-full border border-deep/15 bg-pearl/85 px-3.5 py-2 text-xs font-semibold text-deep">
                    <span className="h-2.5 w-2.5 rounded-full kaywa-accent-bg" />
                    <span>{h.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CH 4 */}
          <div ref={ch4Ref} className="absolute inset-x-5 top-20 bottom-5 z-30 flex flex-col justify-between pointer-events-none lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(31vw,440px)] lg:-translate-y-1/2 lg:pointer-events-auto">
            <div>
              <p className="kaywa-eyebrow">04 · Detail Perawatan</p>
              <h2 className="mt-2 font-serif text-[clamp(34px,8.5vw,70px)] font-semibold leading-[0.94] text-deep lg:mt-3 lg:text-[clamp(42px,4.4vw,70px)]">
                Sentuhan lembut &amp; halal.
              </h2>
            </div>
            <div className="pointer-events-auto">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-pearl/90 p-1.5 shadow-sm lg:mt-5">
                <button type="button" aria-label="Putar kiri" onClick={() => nudgeTurn(-10)} className="grid h-8 w-8 place-items-center rounded-full bg-deep text-pearl lg:h-9 lg:w-9 cursor-pointer">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-2.5 text-xs font-semibold text-deep">Geser atau ketuk</span>
                <button type="button" aria-label="Putar kanan" onClick={() => nudgeTurn(10)} className="grid h-8 w-8 place-items-center rounded-full bg-deep text-pearl lg:h-9 lg:w-9 cursor-pointer">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 rounded-2xl border border-deep/12 bg-pearl/95 p-4 lg:mt-5 lg:p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] kaywa-accent-text">Detail Terpilih</p>
                <h3 className="mt-0.5 font-serif text-xl font-semibold text-deep lg:mt-1 lg:text-2xl">{activeHotspot.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-deep-soft lg:text-sm">{activeHotspot.detail}</p>
              </div>
            </div>
          </div>

          {/* CH 5: BOOKING */}
          <div ref={ch5Ref} className="absolute inset-x-4 bottom-4 z-30 lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:w-[min(42vw,520px)] lg:-translate-y-1/2">
            <div className="rounded-3xl border border-deep/12 bg-pearl/95 p-5 shadow-xl lg:p-7">
              <p className="kaywa-eyebrow">05 · Reservasi Khusus Muslimah</p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-deep lg:text-4xl">Booking {service.name}</h2>
              <p className="mt-1 text-xs text-deep-soft">{service.note}</p>
              <div className="mt-4 space-y-2 lg:mt-5">
                {service.options.map((opt) => {
                  const active = opt.id === selectedOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all lg:px-4 lg:py-3 cursor-pointer ${
                        active ? "border-deep bg-sand-bg" : "border-deep/12 bg-pearl hover:border-deep/35"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-deep">{opt.label}</div>
                        <div className="text-xs text-deep-soft">{opt.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-deep-soft">{opt.duration}</span>
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${active ? "border-transparent text-pearl kaywa-accent-bg" : "border-deep/25"}`}>
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 lg:mt-4">
                <select aria-label="Hari pilihan" value={preferredDay} onChange={(e) => setPreferredDay(e.target.value)} className="w-full rounded-xl border border-deep/15 bg-sand-bg px-3 py-2 text-xs font-semibold text-deep">
                  <option>Weekday (Senin – Jumat)</option>
                  <option>Weekend (Sabtu – Minggu)</option>
                  <option>Hari Ini / Terdekat</option>
                </select>
                <select aria-label="Waktu pilihan" value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} className="w-full rounded-xl border border-deep/15 bg-sand-bg px-3 py-2 text-xs font-semibold text-deep">
                  <option>Pagi (09:00 – 12:00)</option>
                  <option>Siang (13:00 – 16:00)</option>
                  <option>Sore (16:00 – 19:00)</option>
                </select>
              </div>
              <a href={whatsappBookingUrl} target="_blank" rel="noreferrer" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-pearl kaywa-accent-bg hover:opacity-90 lg:mt-5">
                <MessageCircle className="h-4 w-4" />
                <span>Booking WhatsApp ({KAYWA_INFO.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ALL 4 SERVICES */}
      <section id="services" className="border-t border-deep/12 bg-pearl py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="kaywa-eyebrow">Menu Kaywa Muslimah</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-deep sm:text-5xl">
                Perawatan menyeluruh khusus muslimah.
              </h2>
            </div>
            <p className="max-w-md text-sm text-deep-soft">
              Seluruh ruangan tertutup privat, dikerjakan 100% terapis wanita, dengan mushola nyaman di dalam salon.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KAYWA_SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => { setServiceId(s.id); window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                  s.id === service.id ? "border-deep bg-sand-bg" : "border-deep/12 bg-pearl hover:border-deep/45"
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img src={s.image} alt={s.imageAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <span className="mb-3 block h-1.5 w-10 rounded-full" style={{ backgroundColor: s.accent }} />
                    <h3 className="font-serif text-2xl font-semibold text-deep">{s.name}</h3>
                    <p className="mt-1 text-sm text-deep-soft">{s.tagline}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-deep/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-deep">
                    <span>{s.specs[1].v}</span>
                    <span className="inline-flex items-center gap-1 font-semibold">Pilih <ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <RichSections
        accent={service.accent}
        businessName={KAYWA_INFO.name}
        ratingLabel="5.0 ★ dari 675 ulasan Muslimah di Metland Cibitung, Cikarang Barat"
        trustHighlights={[
          { value: "5.0 ★", label: "675 Ulasan Sempurna Google Maps" },
          { value: "100%", label: "Khusus Wanita & Terapis Muslimah" },
          { value: "Halal", label: "Produk Ramah Wudhu & Mushola" },
        ]}
        menuCategories={["Hijab Hair", "Body Spa", "Halal Facial", "Wudhu Care"]}
        menuItems={[
          { category: "Hijab Hair", name: "Hijab Scalp Detox & Anti-Hairfall Spa", duration: "75 Min", desc: "Mengatasi kulit kepala gerah, lepek, dan rambut rontok khusus wanita berhijab.", tag: "Best Seller" },
          { category: "Hijab Hair", name: "Muslimah Haircut + Vitamin & Blow", duration: "60 Min", desc: "Potongan ringan dan mudah ditata di ruang tertutup privat." },
          { category: "Body Spa", name: "Traditional Muslimah Massage & Lulur Rempah", duration: "90 Min", desc: "Relaksasi otot dan lulur bahan alami di kamar spa tertutup." },
          { category: "Halal Facial", name: "Halal Deep Cleanse & Totok Wajah", duration: "60–90 Min", desc: "Pembersihan lembut bersertifikat halal, aman untuk ibu hamil & menyusui.", tag: "Favorit" },
          { category: "Wudhu Care", name: "Wudhu-Friendly Manicure + Natural Henna", duration: "60 Min", desc: "Perapian kutikula & pewarnaan henna alami yang tetap menyerap air wudhu." },
          { category: "Body Spa", name: "Kaywa Complete Wellness Package", duration: "120 Min", desc: "Kombinasi Body Spa, Hair Spa, dan Totok Wajah dalam satu sesi tenang." },
        ]}
        steps={[
          { num: "01", title: "Reservasi Privat via WA", desc: "Amankan jadwal perawatan Anda melalui WhatsApp +62 857-1018-0129." },
          { num: "02", title: "Ruang Tertutup & Terapis Wanita", desc: "Seluruh area terlindungi dari pandangan luar sehingga aurat terjaga penuh." },
          { num: "03", title: "Nyaman Beribadah", desc: "Tersedia tempat wudhu dan mushola bersih di dalam area Kaywa Salon Muslimah." },
        ]}
        faqs={[
          { q: "Apakah 100% khusus wanita & terapisnya wanita semua?", a: "Betul, seluruh ruangan tertutup khusus muslimah dan seluruh stylist serta terapis adalah wanita." },
          { q: "Apakah perawatan kuku & facial ramah ibadah?", a: "Ya, kami menyediakan opsi buffing alami / henna ramah wudhu dan skincare halal." },
          { q: "Di mana lokasi Kaywa Salon Muslimah?", a: "Di kawasan Metland Cibitung, Cikarang Barat (lihat peta interaktif di bawah)." },
        ]}
        onQuickBook={() => jumpToChapter(0.94)}
      />

      {/* LOCATION & GOOGLE MAPS */}
      <section id="location" className="kaywa-accent-bg py-24 text-pearl">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-pearl/75">Metland Cibitung · Cikarang Barat</p>
            <h2 className="font-serif text-4xl font-semibold leading-[0.98] sm:text-5xl">
              5.0 ★ dari 675 ulasan muslimah di Cikarang Barat.
            </h2>
            <p className="text-base leading-relaxed text-pearl/90">
              Kaywa Salon Muslimah hadir di Metland Cibitung sebagai ruang perawatan kecantikan dan
              wellness khusus wanita dengan privasi terjaga, produk halal, dan mushola bersih.
            </p>
            <div className="space-y-2 border-y border-pearl/25 py-5 font-mono text-xs text-pearl/85">
              <p>{KAYWA_INFO.address}</p>
              <p>{KAYWA_INFO.hours}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href={whatsappBookingUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-pearl px-6 py-3.5 text-sm font-semibold text-deep hover:opacity-90">
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {KAYWA_INFO.whatsappDisplay}</span>
              </a>
              <a href="https://www.google.com/maps/search/?api=1&query=Kaywa+Salon+Muslimah+Metland+Cibitung+Cikarang+Barat" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-pearl/40 px-5 py-3.5 text-sm font-semibold text-pearl hover:border-pearl">
                <MapPin className="h-4 w-4" />
                <span>Buka Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-pearl/25 bg-night">
              <iframe
                title="Peta Lokasi Kaywa Salon Muslimah — Metland Cibitung, Cikarang Barat"
                src="https://maps.google.com/maps?q=Kaywa+Salon+Muslimah+Metland+Cibitung+Cikarang+Barat&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MODERN EDITORIAL FOOTER */}
      <ModernFooter
        brandWordmark={KAYWA_INFO.shortName}
        fullName={KAYWA_INFO.name}
        tagline="Salon & Spa 100% khusus muslimah dengan ruangan privat tertutup, terapis wanita, produk halal & mushola di Metland Cibitung."
        address={KAYWA_INFO.address}
        hours={KAYWA_INFO.hours}
        ratingBadge={`${KAYWA_INFO.rating} ★ · ${KAYWA_INFO.reviews} Google Reviews`}
        accent={service.accent}
        modes={KAYWA_SERVICES.map((s) => ({ id: s.id, name: s.name, badge: s.specs[1].v }))}
        onSelectMode={(id) => handleSelectService(id as KaywaServiceId)}
        primaryCtaLabel={lang === "id" ? "Booking WhatsApp" : "Book via WhatsApp"}
        primaryCtaHref={whatsappBookingUrl}
        mapsHref="https://www.google.com/maps/search/?api=1&query=Kaywa+Salon+Muslimah+Metland+Cibitung"
        contactLabel={`WhatsApp ${KAYWA_INFO.whatsappDisplay}`}
        lang={lang}
      />

      <ModeBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={lang === "id" ? "PILIH PERAWATAN KAYWA" : "CHOOSE TREATMENT"}
        activeId={service.id}
        onSelect={(id) => handleSelectService(id as KaywaServiceId)}
        items={KAYWA_SERVICES.map((s) => ({
          id: s.id,
          name: s.name,
          subtitle: s.tagline,
          badge: s.specs[1].v,
          image: s.image,
          accent: s.accent,
        }))}
      />

      <DummyChatbot
        lang={lang}
        config={{
          studioName: KAYWA_INFO.name,
          location: KAYWA_INFO.locationShort,
          hours: KAYWA_INFO.hours,
          whatsappDisplay: KAYWA_INFO.whatsappDisplay,
          whatsappHref: KAYWA_INFO.whatsappHref,
          accent: service.accent,
          quickPrompts: [
            { id: "Apakah 100% khusus muslimah?", en: "Is it 100% private Muslimah?" },
            { id: "Perawatan rambut berhijab", en: "Hijab hair care options" },
            { id: "Lokasi Metland Cibitung", en: "Location & hours" },
          ],
          replyBuilder: (q, l) => {
            const s = q.toLowerCase();
            if (s.includes("muslimah") || s.includes("priv") || s.includes("hijab") || s.includes("mushola")) {
              return l === "id"
                ? "Betul, Kaywa Salon Muslimah 100% khusus wanita dengan ruang tertutup privat, seluruh terapis wanita, produk halal, dan tersedia mushola nyaman."
                : "Yes! Kaywa Salon Muslimah is 100% women-only with closed private rooms, all-female therapists, halal products, and an on-site prayer room.";
            }
            if (s.includes("lokasi") || s.includes("metland") || s.includes("location") || s.includes("jam")) {
              return l === "id"
                ? `Kami berada di ${KAYWA_INFO.address}. Buka ${KAYWA_INFO.hours}.`
                : `We are located at ${KAYWA_INFO.address}. Open ${KAYWA_INFO.hours}.`;
            }
            return l === "id"
              ? `Kami menyediakan Hijab Hair Care (anti-lepek & rontok), Muslimah Body Spa, Halal Facial, serta Wudhu Nail & Henna. Booking cepat via WhatsApp ${KAYWA_INFO.whatsappDisplay}.`
              : `We offer Hijab Hair Care, Muslimah Body Spa, Halal Facial, and Wudhu-Friendly Nail & Henna Care. Book via WhatsApp at ${KAYWA_INFO.whatsappDisplay}.`;
          },
        }}
      />
    </div>
  );
}
