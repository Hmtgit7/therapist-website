"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { Button } from "@/components/ui/Button";
import { THERAPIST_INFO } from "@/lib/constants";

export function Hero() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-secondary/30 to-background pt-32 md:pt-40"
      aria-labelledby="hero-heading"
    >
      {/* Organic Blob Backgrounds */}
      <div className="absolute -right-32 top-0 h-[600px] w-[600px] opacity-30" aria-hidden="true">
        <div className="h-full w-full animate-pulse rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />
      </div>
      <div className="absolute -left-32 bottom-32 h-[400px] w-[400px] opacity-20" aria-hidden="true">
        <div className="h-full w-full animate-pulse rounded-[40%_60%_70%_30%/40%_70%_30%_60%] bg-gradient-to-tr from-accent/20 to-primary/20 blur-3xl" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-20 lg:pb-32">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left Column - Content */}
          <div className="flex flex-col space-y-8 lg:col-span-7">
            {/* Badge with gradient */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 px-5 py-2.5 shadow-sm">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-primary">Accepting New Clients in Santa Monica</span>
            </div>

            {/* Main Headline - More Editorial Style */}
            <div className="space-y-6">
              <h1
                id="hero-heading"
                className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-foreground md:text-6xl lg:text-7xl"
              >
                Therapy that feels{" "}
                <span className="relative inline-block text-primary">
                  like home
                  <svg
                    className="absolute -bottom-3 left-0 w-full"
                    viewBox="0 0 300 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 15C80 8 150 5 220 10C260 12 280 14 295 11"
                      stroke="#D4A574"
                      strokeWidth="4"
                      strokeLinecap="round"
                      opacity="0.6"
                    />
                  </svg>
                </span>
              </h1>

              <p className="max-w-xl text-xl leading-relaxed text-muted-foreground md:text-2xl">
                Compassionate support for anxiety, trauma, and burnout.
                Let's work together to help you feel like yourself again.
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-8 border-l-4 border-primary/30 pl-6">
              <div>
                <p className="font-serif text-4xl font-bold text-foreground">10+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-bold text-foreground">PsyD</p>
                <p className="text-sm text-muted-foreground">Licensed Psychologist</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-bold text-foreground">CA</p>
                <p className="text-sm text-muted-foreground">Santa Monica Based</p>
              </div>
            </div>


            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="group"
              >
                Book Free Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <button
                onClick={() => scrollToSection("how-it-works")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                See how it works →
              </button>
            </div>
          </div>

          {/* Right Column - Image with Unique Frame */}
          <div className="relative lg:col-span-5">
            {/* Main Image with Organic Shape */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[60%_40%_40%_60%/50%_60%_40%_50%] bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" aria-hidden="true" />

              <div className="relative aspect-[3/4] w-full max-w-lg overflow-hidden rounded-[40%_60%_60%_40%/60%_40%_60%_40%] border-4 border-background shadow-2xl lg:ml-auto">
                <Image
                  src="/images/hero.jpg"
                  alt={`${THERAPIST_INFO.name}, Licensed Psychologist in Santa Monica, California`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Floating Accent Card */}
              <div className="absolute -bottom-8 -left-8 rounded-3xl border border-border bg-card/90 p-6 shadow-2xl backdrop-blur-sm lg:-left-16">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80">
                    <span className="font-serif text-3xl font-bold text-primary-foreground">
                      ✓
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">HIPAA Compliant</p>
                    <p className="text-sm text-muted-foreground">100% Confidential</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
