"use client";

import { useRef } from "react";
import { Phone, Calendar, FileText, Heart } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Button } from "@/components/ui/Button";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { cn } from "@/lib/utils";

const steps = [
    {
        icon: Phone,
        number: "01",
        title: "Free Consultation",
        description: "Start with a 15-minute phone call to discuss your needs and see if we're a good fit. No pressure, just conversation.",
    },
    {
        icon: Calendar,
        number: "02",
        title: "First Session",
        description: "We'll get to know each other and explore what brings you to therapy. This is your space to share openly.",
    },
    {
        icon: FileText,
        number: "03",
        title: "Create Your Plan",
        description: "Together, we'll develop a personalized treatment approach tailored to your goals and pace.",
    },
    {
        icon: Heart,
        number: "04",
        title: "Regular Sessions",
        description: "Weekly or bi-weekly sessions to support your healing journey. You're in control every step of the way.",
    },
];

export function HowItWorks() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });
    const { scrollToSection } = useSmoothScroll();

    return (
        <section
            id="how-it-works"
            ref={sectionRef}
            className="bg-secondary py-20 lg:py-32"
            aria-labelledby="how-it-works-heading"
        >
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <h2
                        id="how-it-works-heading"
                        className="mb-4 font-serif text-4xl font-medium text-foreground md:text-5xl"
                    >
                        How it works
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Starting therapy is simple. Here's what to expect when you work with me.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className={cn(
                                "relative transition-all duration-500",
                                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                            )}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Connecting Line (Desktop Only) */}
                            {index < steps.length - 1 && (
                                <div
                                    className="absolute left-full top-16 hidden h-0.5 w-full bg-gradient-to-r from-primary/30 to-transparent lg:block"
                                    aria-hidden="true"
                                />
                            )}

                            {/* Card */}
                            <div className="relative rounded-3xl bg-card p-8 shadow-sm transition-shadow hover:shadow-md">
                                {/* Number Badge */}
                                <div className="absolute -right-2 -top-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <span className="font-serif text-sm font-semibold">{step.number}</span>
                                </div>

                                {/* Icon */}
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                                    <step.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                                </div>

                                {/* Content */}
                                <h3 className="mb-3 font-serif text-xl font-medium text-foreground">
                                    {step.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-16 text-center">
                    <Button
                        size="lg"
                        onClick={() => scrollToSection("contact")}
                    >
                        Start Your Journey Today
                    </Button>
                </div>
            </div>
        </section>
    );
}
