"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW 06 — THE ART OF DISCRETION
 * Most atmospheric, poetic, and emotionally cinematic.
 * Soft focus, mist, reflection, and powerful negative space.
 */

export default function Preview6() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      <div className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="text-[10px] tracking-[3.5px] text-[var(--cb-gold)] mb-4">THE HIGHEST FORM OF CRAFT</div>
        <h1 className="font-serif text-6xl tracking-[-2.6px] leading-[0.96]">We do not seek attention.<br />We create the conditions<br />for peace.</h1>
      </div>

      {/* Ethereal Hero Image */}
      <div className="relative w-full aspect-[16/9] overflow-hidden">
        <img src="/images/previews/17.jpg" alt="Ethereal luxury estate at first light" className="w-full h-full object-cover" />
        {/* Replace with Grok Imagine image: Ethereal serene luxury estate at first light with mist, soft reflections, extremely atmospheric and poetic, high-end cinematic photography, no people */}
      </div>

      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-xl leading-tight tracking-[-0.3px] text-[var(--cb-text-muted)]">
          Legacy Resolution is not crisis management.<br />It is the restoration of dignity to a place and to the people who must live with it.
        </p>
      </div>

      {/* Overlapping / Poetic Projects */}
      <div className="max-w-5xl mx-auto px-6 pb-16">
        <div className="text-[10px] tracking-[2.5px] text-[var(--cb-gold)] mb-3">TRANSFORMATIONS</div>
        <h2 className="font-serif text-5xl tracking-[-1.8px] mb-12">Places that remember<br />what they were meant to be.</h2>

        <div className="space-y-6">
          <div className="relative rounded-3xl overflow-hidden aspect-[16/9]">
            <img src="/images/previews/12.jpg" alt="Dramatic serene estate" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 p-8 text-white bg-gradient-to-t from-black/60">
              <div className="text-xs tracking-[2px]">2022 • AWARD OF EXCELLENCE</div>
              <div className="font-serif text-3xl tracking-tight mt-1">Historic Estate Rescue</div>
            </div>
          </div>
        </div>
      </div>

      {/* Team - Very minimal and atmospheric */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-4">THE STEWARDS</div>
          <h2 className="font-serif text-5xl tracking-[-1.5px] mb-12">A small circle.<br />An unbreakable standard.</h2>

          <div className="space-y-4 text-left max-w-md mx-auto">
            {["Frank R. Coppola, III", "Paul Cronin", "Al Zichella", "Kan K. Devnani", "Gregory Stouffer"].map((name, i) => (
              <div key={i} className="flex justify-between border-b border-[#EDE8E0] pb-3 text-xl font-serif tracking-tight">
                <div>{name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-6 py-16 text-center">
        <p className="text-[var(--cb-text-muted)]">“It is truly wonderful when you find a construction management team that you have confidence in… You cannot be in better hands.”</p>
        <div className="mt-4 text-sm text-[var(--cb-text-muted)]">— Sue Nordstrom</div>
      </div>

      <PreviewNote version={6} />
    </div>
  );
}
