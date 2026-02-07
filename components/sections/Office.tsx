"use client";

import { useRef } from "react";
import Image from "next/image";
import { MapPin, Calendar, Video } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Button } from "@/components/ui/Button";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { OFFICE_INFO, THERAPIST_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Office() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });
    const { scrollToSection } = useSmoothScroll();

    return (
        <section
            id="office"
            ref={sectionRef}
            className="bg-secondary py-20 lg:py-32"
            aria-labelledby="office-heading"
        >
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <div className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                        <MapPin className="h-4 w-4" />
                        <span>Visit Us</span>
                    </div>
                    <h2
                        id="office-heading"
                        className="mb-4 font-serif text-4xl font-medium text-foreground md:text-5xl"
                    >
                        {OFFICE_INFO.title}
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        {OFFICE_INFO.subtitle}
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                    {/* Left Column - Images */}
                    <div className="space-y-6">
                        {/* Main Image */}
                        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                            <Image
                                src="/images/office-1.jpg"
                                alt="Dr. Maya Reynolds' therapy office in Santa Monica"
                                fill
                                className="object-cover"
                                loading="lazy"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>

                        {/* Secondary Images */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="relative aspect-square overflow-hidden rounded-2xl">
                                <Image
                                    src="/images/office-2.jpg"
                                    alt="Comfortable seating area"
                                    fill
                                    className="object-cover"
                                    loading="lazy"
                                    sizes="25vw"
                                />
                            </div>
                            <div className="relative aspect-square overflow-hidden rounded-2xl">
                                <Image
                                    src="/images/office-3.jpg"
                                    alt="Private therapy room"
                                    fill
                                    className="object-cover"
                                    loading="lazy"
                                    sizes="25vw"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Details */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            {OFFICE_INFO.description.map((paragraph, index) => (
                                <p key={index} className="text-lg leading-relaxed text-muted-foreground">
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        {/* Session Options */}
                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="rounded-2xl bg-secondary p-6">
                                <Calendar className="mb-4 h-8 w-8 text-primary" />
                                <h3 className="mb-2 font-semibold text-foreground">In-Person Sessions</h3>
                                <p className="text-sm text-muted-foreground">
                                    Visit our Santa Monica office for face-to-face therapy.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-secondary p-6">
                                <Video className="mb-4 h-8 w-8 text-primary" />
                                <h3 className="mb-2 font-semibold text-foreground">Telehealth Sessions</h3>
                                <p className="text-sm text-muted-foreground">
                                    Secure video sessions throughout California.
                                </p>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="rounded-2xl border border-border bg-card p-6">
                            <p className="mb-4 font-semibold text-foreground">Office Location</p>
                            <p className="mb-4 text-sm text-muted-foreground">
                                {THERAPIST_INFO.contact.address.full}
                            </p>
                            <Button
                                onClick={() => scrollToSection("contact")}
                                className="w-full"
                            >
                                Schedule Your Visit
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
