"use client";

import { useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TESTIMONIALS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Testimonials() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });
    const [activeIndex, setActiveIndex] = useState(0);

    const nextTestimonial = () => {
        setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    };

    const prevTestimonial = () => {
        setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    };

    const activeTestimonial = TESTIMONIALS[activeIndex];

    return (
        <section
            id="testimonials"
            ref={sectionRef}
            className="bg-backgroud py-20 lg:py-32"
            aria-labelledby="testimonials-heading"
        >
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <h2
                        id="testimonials-heading"
                        className="mb-4 font-serif text-4xl font-medium text-foreground md:text-5xl"
                    >
                        What clients are saying
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Real experiences from people who have found healing through therapy
                    </p>
                </div>

                {/* Mobile Carousel */}
                <div className="mx-auto max-w-3xl lg:hidden">
                    <Card className="border-2">
                        <CardContent className="p-8">
                            <div className="mb-4 flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                                ))}
                            </div>
                            <blockquote className="mb-6 font-serif text-xl text-foreground">
                                "{activeTestimonial.content}"
                            </blockquote>
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-serif text-lg font-semibold text-primary-foreground">
                                    {activeTestimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">{activeTestimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{activeTestimonial.role}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="mt-6 flex items-center justify-center gap-4">
                        <Button variant="outline" size="icon" onClick={prevTestimonial}>
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <div className="flex gap-2">
                            {TESTIMONIALS.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={cn(
                                        "h-2 w-2 rounded-full transition-all",
                                        index === activeIndex ? "w-8 bg-primary" : "bg-border"
                                    )}
                                />
                            ))}
                        </div>
                        <Button variant="outline" size="icon" onClick={nextTestimonial}>
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Desktop Grid */}
                <div className="hidden grid-cols-3 gap-8 lg:grid">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <Card
                            key={testimonial.id}
                            className={cn(
                                "transition-all duration-500 hover:shadow-lg",
                                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                            )}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <CardContent className="p-8">
                                <div className="mb-4 flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                                    ))}
                                </div>
                                <blockquote className="mb-6 font-serif text-lg text-foreground">
                                    "{testimonial.content}"
                                </blockquote>
                                <div className="flex items-center gap-3 border-t border-border pt-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif font-semibold text-primary-foreground">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
