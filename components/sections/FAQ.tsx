"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { cn } from "@/lib/utils";

const faqs = [
    {
        question: "Do you accept insurance?",
        answer: "I'm an out-of-network provider, but I can provide you with a superbill to submit to your insurance for potential reimbursement. Many clients find that their PPO plans cover a significant portion of out-of-network therapy. I'm happy to discuss this during our free consultation.",
    },
    {
        question: "How long are therapy sessions?",
        answer: "Standard sessions are 50 minutes. For EMDR or deeper trauma work, I also offer 80-minute sessions when appropriate. We'll determine the best session length based on your needs and goals.",
    },
    {
        question: "Do you offer telehealth sessions?",
        answer: "Yes! I offer secure, HIPAA-compliant video sessions for clients located anywhere in California. Many clients find telehealth convenient and just as effective as in-person therapy. You can choose between in-person and telehealth based on your preference.",
    },
    {
        question: "How do I know if we're a good fit?",
        answer: "I offer a free 15-minute phone consultation so we can chat about what brings you to therapy and see if my approach feels right for you. There's no pressure—just a chance to ask questions and get a sense of how I work. The therapeutic relationship is crucial, and I want you to feel comfortable.",
    },
    {
        question: "What can I expect in the first session?",
        answer: "The first session is all about getting to know each other. We'll discuss what brings you to therapy, your goals, and any concerns you have. I'll explain my approach and answer your questions. It's a collaborative conversation—no judgment, just understanding. By the end, we'll have a sense of how to move forward together.",
    },
    {
        question: "How often will we meet?",
        answer: "Most clients benefit from weekly sessions, especially at the beginning. As you progress, we might move to bi-weekly sessions. The frequency is flexible and based on your needs, goals, and schedule. We'll regularly check in to make sure the pace feels right for you.",
    },
];

export function FAQ() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section
            id="faq"
            ref={sectionRef}
            className="bg-secondary py-20 lg:py-32"
            aria-labelledby="faq-heading"
        >
            <div className="mx-auto max-w-4xl px-6">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <h2
                        id="faq-heading"
                        className="mb-4 font-serif text-4xl font-medium text-foreground md:text-5xl"
                    >
                        Frequently asked questions
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Have questions? I've answered the most common ones here.
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-4" suppressHydrationWarning>
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={cn(
                                "overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500",
                                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                            )}
                            style={{ transitionDelay: `${index * 50}ms` }}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-secondary/50"
                                aria-expanded={openIndex === index}
                                suppressHydrationWarning
                            >
                                <span className="font-semibold text-foreground">{faq.question}</span>
                                <ChevronDown
                                    className={cn(
                                        "h-5 w-5 shrink-0 text-primary transition-transform duration-300",
                                        openIndex === index && "rotate-180"
                                    )}
                                    aria-hidden="true"
                                />
                            </button>

                            <div
                                className={cn(
                                    "grid transition-all duration-300",
                                    openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                )}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-6 pb-6 leading-relaxed text-muted-foreground">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Still have questions CTA */}
                <div className="mt-12 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5 p-8 text-center">
                    <p className="mb-2 font-medium text-foreground">Still have questions?</p>
                    <p className="text-sm text-muted-foreground">
                        I'm here to help. Reach out anytime at{" "}
                        <a href="mailto:contact@drmayareynolds.com" className="font-medium text-primary hover:underline">
                            contact@drmayareynolds.com
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}
