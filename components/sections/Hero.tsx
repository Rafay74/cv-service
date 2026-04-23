import React from "react";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="pt-24 pb-32 px-6">
      <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-outline bg-primary/5 text-sm font-semibold tracking-wide text-text-variant">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            Trusted Resume Writers · Canada
          </div>

          <h1 className="font-serif text-5xl lg:text-[64px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary text-balance">
            Bespoke resume strategy for high-earning professionals.
          </h1>

          <ul className="space-y-4 text-lg text-text-variant font-sans">
            <li className="flex items-start gap-3">
              <span className="text-secondary mt-1">✓</span>
              <span>ATS-optimized formatting that passes the filters.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-secondary mt-1">✓</span>
              <span>One-on-one executive consultation.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-secondary mt-1">✓</span>
              <span>Proven track record across competitive industries.</span>
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#packages">
              <Button variant="secondary" className="cursor-pointer">
                View Packages
              </Button>
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/5] rounded-[10px] overflow-hidden bg-outline/20">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
          {/* Placeholder for Hero Image */}
          <div className="w-full h-full flex items-center justify-center text-text-variant">
            [Professional Resume Preview Image]
          </div>
        </div>
      </div>

      <div className="container-custom mt-24 border-t border-outline pt-12">
        <p className="text-center text-sm font-semibold tracking-wider text-text-variant uppercase mb-8">
          Trusted by professionals working at
        </p>
        <div className="flex flex-wrap justify-center gap-10 opacity-70 grayscale">
          <span className="font-serif text-xl font-semibold">
            Pollard Banknote
          </span>
          <span className="font-serif text-xl font-semibold">
            K-Bro Linen Systems
          </span>
          <span className="font-serif text-xl font-semibold">RBC</span>
          <span className="font-serif text-xl font-semibold">
            Wheaton Precious Metals
          </span>
          <span className="font-serif text-xl font-semibold">Canada Post</span>
          <span className="font-serif text-xl font-semibold">IPaS</span>
          <span className="font-serif text-xl font-semibold">Hydro Ottawa</span>
        </div>
      </div>
    </section>
  );
}
