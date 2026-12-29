import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, ChevronRight, MapPin, Shield, Zap } from "lucide-react";
import type { AuthUser, Bike, BikeCategory, Station } from "@/types/rental";
import { formatCurrency } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  bikes: Bike[];
  stations: Station[];
  user: AuthUser | null;
  onEnterSystem: (opts?: { category?: BikeCategory | "ALL"; stationId?: number }) => void;
  onOpenLogin: () => void;
}

export function LandingPage({ bikes, stations, user, onEnterSystem, onOpenLogin }: LandingPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#060B14] text-slate-100 overflow-x-hidden">
      {/* Clean Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#060B14]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 text-slate-950">
              <Zap className="h-4 w-4 fill-slate-950" />
            </div>
            <span className="text-sm font-extrabold tracking-[0.2em] text-white uppercase">
              APEXRIDE
            </span>
          </div>

          <nav className="hidden items-center gap-9 text-xs font-semibold tracking-[0.15em] text-slate-400 uppercase md:flex">
            <a href="#fleet" className="hover:text-white transition-colors">
              Fleet
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#stations" className="hover:text-white transition-colors">
              Station Hubs
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenLogin}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-wider text-slate-200 uppercase transition-colors hover:border-cyan-400/50 hover:text-white cursor-pointer"
            >
              {user ? user.fullName : "Login"}
            </button>
            <button
              type="button"
              onClick={() => onEnterSystem()}
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-300 cursor-pointer"
            >
              Rent Now
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO: Full-bleed geared motorcycle behind tags & headline */}
      <section className="relative isolate min-h-[84vh] flex items-center border-b border-white/5 overflow-hidden">
        {/* Background Geared Motorcycle Image (High Visibility) */}
        <img
          src="/images/moto-sport.jpg"
          alt="Geared performance motorcycle"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-90 brightness-110"
        />
        {/* Clean dark-navy editorial gradient scrims — keeps motorbike bright on right */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#060B14]/90 via-[#060B14]/45 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#060B14] via-transparent to-[#060B14]/25" />

        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-7">
            <div className="hero-fade inline-flex items-center rounded-full border border-cyan-400/35 bg-cyan-950/50 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-cyan-300 uppercase backdrop-blur-sm">
              Premium Motorcycles • India
            </div>

            <h1 className="hero-fade text-5xl font-black tracking-tight text-white uppercase sm:text-6xl lg:text-7xl leading-[0.95]">
              Your Next Ride <br />
              Starts <span className="text-cyan-400">Here.</span>
            </h1>

            <p className="hero-fade max-w-xl text-base text-slate-300 sm:text-lg leading-relaxed">
              Pick a geared machine, choose your dates, and hit the road. Transparent daily rates in
              rupees, clean motorcycles, and no payment step standing between you and the ride.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onEnterSystem()}
                className="inline-flex items-center gap-2.5 rounded-full bg-cyan-400 px-7 py-3.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase shadow-lg shadow-cyan-500/25 transition-all hover:bg-cyan-300 cursor-pointer"
              >
                Rent a Bike
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#fleet"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-sm transition-colors hover:border-cyan-400/50 hover:bg-white/10"
              >
                Explore Fleet
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            <div className="hero-fade flex flex-wrap items-center gap-8 pt-6 border-t border-white/10 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-2">
                <Shield className="h-4 w-4 text-cyan-400" />
                Roadside assist
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-cyan-400" />
                2 helmets included
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4 text-cyan-400" />
                Fast station pickup
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FLEET GRID SECTION */}
      <section id="fleet" className="section-reveal mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-8 mb-10">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-cyan-400 uppercase">
              Find Your Machine
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ten ways to leave ordinary behind.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
            From easy city cruisers to fast weekend machines. Every rental includes a sanitised
            helmet pair.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bikes.slice(0, 6).map((bike, idx) => (
            <div
              key={bike.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B1320] transition-all duration-300 hover:border-cyan-400/40 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden bg-slate-950">
                <img
                  src={bike.imageUrl}
                  alt={bike.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320] via-transparent to-black/30" />
                <span className="absolute top-3.5 left-4 font-mono text-xs font-semibold text-white/80">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="absolute bottom-3.5 left-4 rounded-full border border-cyan-400/30 bg-[#060B14]/80 px-3 py-1 text-[10px] font-bold tracking-widest text-cyan-300 uppercase backdrop-blur-sm">
                  {bike.category}
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{bike.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {bike.engineCc > 0
                      ? `${bike.engineCc}cc • ${bike.horsepower} BHP • ${bike.mileageKmpl} km/l`
                      : `${bike.gearbox} • ${bike.mileageKmpl > 0 ? `${bike.mileageKmpl} km range` : `${bike.weightKg} kg`}`}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-lg font-extrabold text-cyan-400">
                      {formatCurrency(bike.dailyRate)}
                    </span>
                    <span className="text-xs text-slate-400"> / day</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnterSystem({ category: bike.category })}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-200 uppercase transition-colors hover:text-cyan-400 cursor-pointer"
                  >
                    Choose
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => onEnterSystem()}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-cyan-400 hover:text-cyan-300 cursor-pointer"
          >
            View All {bikes.length} Motorcycles in Rental System
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="section-reveal border-y border-white/5 bg-[#08101C] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold tracking-[0.2em] text-cyan-400 uppercase">
                No Fuss, Just Throttle
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl leading-tight">
                From browse to bike in three clear moves.
              </h2>
            </div>

            <div className="lg:col-span-7 grid gap-8 sm:grid-cols-3">
              {[
                {
                  num: "01",
                  title: "Choose your ride",
                  desc: "Compare the fleet and pick your pace.",
                },
                {
                  num: "02",
                  title: "Set your dates",
                  desc: "Select a station hub and rental window.",
                },
                {
                  num: "03",
                  title: "Ride out",
                  desc: "Confirm your request. Pay at the station later.",
                },
              ].map((step) => (
                <div key={step.num} className="border-l border-cyan-500/30 pl-5 space-y-2">
                  <span className="font-mono text-xs font-bold text-cyan-400">{step.num}</span>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATION HUBS */}
      <section id="stations" className="section-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-cyan-400 uppercase">
              Station Hubs
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              Pickup across {stations.length} city paddocks.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onEnterSystem()}
            className="text-xs font-bold tracking-wider text-cyan-400 uppercase hover:text-cyan-300 cursor-pointer"
          >
            Open Live Hub Availability →
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stations.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => onEnterSystem({ stationId: st.id })}
              className="rounded-2xl border border-white/10 bg-[#0B1320] p-4 text-left transition-all hover:border-cyan-400/50 cursor-pointer"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
                <span>{st.code}</span>
                <span>{st.district}</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">{st.name}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="h-3 w-3 text-cyan-400 shrink-0" />
                <span className="truncate">{st.address}</span>
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
          <span>APEXRIDE • Geared Motorcycle Rentals (Java + MySQL)</span>
          <span>Station hubs across Bengaluru, Mumbai, Delhi, Gurugram & Goa</span>
        </div>
      </footer>
    </div>
  );
}
