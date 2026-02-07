"use client";

import { useRef } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { THERAPIST_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

    return (
        <section
            id="about"
            ref={sectionRef}
            className="bg-secondary py-20 lg:py-32"
            aria-labelledby="about-heading"
        >
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Label */}
                <div className="mb-12 text-center">
                    <div className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                        <Heart className="h-4 w-4" />
                        <span>About Me</span>
                    </div>
                </div>

                <div
                    className={cn(
                        "grid items-center gap-12 lg:grid-cols-2 lg:gap-20",
                        "transition-all duration-1000",
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    )}
                >
                    {/* Left Column - Image */}
                    <div className="relative mx-auto w-full max-w-md">
                        <div className="relative aspect-square overflow-hidden rounded-[60px]">
                            <Image
                                src="/images/about.jpg"
                                alt={`${THERAPIST_INFO.name} in her Santa Monica therapy office`}
                                fill
                                className="object-cover"
                                loading="lazy"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>

                        {/* Decorative circle */}
                        <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full border-2 border-accent" aria-hidden="true" />
                        <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-accent/20" aria-hidden="true" />
                    </div>

                    {/* Right Column - Content */}
                    <div className="space-y-6">
                        <h2
                            id="about-heading"
                            className="font-serif text-4xl font-medium text-foreground md:text-5xl"
                        >
                            Warm, collaborative therapy that works
                        </h2>

                        <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                            {THERAPIST_INFO.bio.long.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Credentials - Simple */}
                        <div className="flex flex-wrap gap-8 border-t border-border pt-6">
                            <div>
                                <p className="font-serif text-2xl font-semibold text-foreground">PsyD</p>
                                <p className="text-sm text-muted-foreground">Doctor of Psychology</p>
                            </div>
                            <div>
                                <p className="font-serif text-2xl font-semibold text-foreground">CA Licensed</p>
                                <p className="text-sm text-muted-foreground">Psychologist</p>
                            </div>
                            <div>
                                <p className="font-serif text-2xl font-semibold text-foreground">10+</p>
                                <p className="text-sm text-muted-foreground">Years Experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
