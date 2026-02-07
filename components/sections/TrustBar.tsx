"use client";

import { Shield, Award, CheckCircle2, Star } from "lucide-react";

const credentials = [
    {
        icon: Award,
        text: "Licensed Psychologist",
    },
    {
        icon: Shield,
        text: "HIPAA Compliant",
    },
    {
        icon: CheckCircle2,
        text: "10+ Years Experience",
    },
    {
        icon: Star,
        text: "150+ Clients Helped",
    },
];

export function TrustBar() {
    return (
        <section className="border-y border-border bg-secondary/50 py-8" aria-label="Credentials">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                    {credentials.map((credential, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 text-foreground"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                                <credential.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                            </div>
                            <span className="text-sm font-medium">{credential.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
