"use client";

import { useRef } from "react";
import { Brain, Heart, Flame } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Card, CardContent } from "@/components/ui/Card";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap = {
    Brain: Brain,
    Heart: Heart,
    Flame: Flame,
};

export function Services() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

    return (
        <section
            id="services"
            ref={sectionRef}
            className="bg-background py-20 lg:py-32"
            aria-labelledby="services-heading"
        >
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <h2
                        id="services-heading"
                        className="mb-4 font-serif text-4xl font-medium text-foreground md:text-5xl"
                    >
                        Specialized therapy for your unique needs
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Evidence-based, compassionate care tailored to help you overcome
                        anxiety, heal from trauma, and break free from burnout.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid gap-8 md:grid-cols-3">
                    {SERVICES.map((service, index) => {
                        const IconComponent = iconMap[service.icon as keyof typeof iconMap];

                        return (
                            <Card
                                key={service.id}
                                className={cn(
                                    "group transition-all duration-500 hover:shadow-lg hover:-translate-y-1",
                                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                                )}
                                style={{ transitionDelay: `${index * 150}ms` }}
                            >
                                <CardContent className="p-8">
                                    {/* Icon */}
                                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                                        <IconComponent className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="mb-2 font-serif text-2xl font-medium text-foreground">
                                        {service.title}
                                    </h3>

                                    <p className="mb-4 text-sm font-medium text-primary">
                                        {service.subtitle}
                                    </p>

                                    {/* Description */}
                                    <p className="leading-relaxed text-muted-foreground">
                                        {service.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
