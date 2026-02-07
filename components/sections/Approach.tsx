"use client";

import { useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { THERAPEUTIC_APPROACHES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Approach() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

    return (
        <section
            id="approach"
            ref={sectionRef}
            className="bg-backgroud py-20 lg:py-32"
            aria-labelledby="approach-heading"
        >
            <div className="mx-auto max-w-7xl px-6">
                <div
                    className={cn(
                        "grid items-center gap-12 lg:grid-cols-2 lg:gap-20",
                        "transition-all duration-1000",
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    )}
                >
                    {/* Left Column - Image */}
                    <div className="relative mx-auto w-full max-w-md">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[60px]">
                            <Image
                                src="/images/approach.jpg"
                                alt="Peaceful therapy space at Dr. Maya Reynolds' office"
                                fill
                                className="object-cover"
                                loading="lazy"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    </div>

                    {/* Right Column - Content */}
                    <div className="space-y-8">
                        <div>
                            <h2
                                id="approach-heading"
                                className="mb-4 font-serif text-4xl font-medium text-foreground md:text-5xl"
                            >
                                Evidence-based methods, personalized care
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                I draw from multiple therapeutic modalities to create a customized
                                approach that honors your unique experiences and goals.
                            </p>
                        </div>

                        {/* Approaches List */}
                        <ul className="space-y-4">
                            {THERAPEUTIC_APPROACHES.map((approach, index) => (
                                <li
                                    key={index}
                                    className="flex gap-4 rounded-2xl bg-background p-6"
                                >
                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary">
                                        <Check className="h-4 w-4 text-primary-foreground" />
                                    </div>
                                    <div>
                                        <h3 className="mb-1 font-semibold text-foreground">
                                            {approach.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            {approach.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
