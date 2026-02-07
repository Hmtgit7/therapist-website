"use client";

import { useRef, useState, FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle2 } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { THERAPIST_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
    });

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
        }, 5000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="bg-background py-20 lg:py-32"
            aria-labelledby="contact-heading"
        >
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <h2
                        id="contact-heading"
                        className="mb-4 font-serif text-4xl font-medium text-foreground md:text-5xl"
                    >
                        Ready to take the first step?
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        I offer a free 15-minute consultation to see if we're a good fit.
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
                    {/* Contact Form */}
                    <div className="lg:col-span-2" suppressHydrationWarning>
                        {submitted ? (
                            <div className="flex min-h-[500px] flex-col items-center justify-center rounded-3xl bg-secondary p-8">
                                <CheckCircle2 className="mb-4 h-16 w-16 text-primary" />
                                <h3 className="mb-2 font-serif text-2xl font-semibold text-foreground">
                                    Message Sent!
                                </h3>
                                <p className="text-muted-foreground">
                                    I'll get back to you within 24-48 hours.
                                </p>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit} suppressHydrationWarning>
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-foreground">
                                            First Name <span className="text-destructive">*</span>
                                        </label>
                                        <Input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your first name"
                                            autoComplete="given-name"
                                            suppressHydrationWarning
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-foreground">
                                            Last Name <span className="text-destructive">*</span>
                                        </label>
                                        <Input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your last name"
                                            autoComplete="family-name"
                                            suppressHydrationWarning
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Email <span className="text-destructive">*</span>
                                    </label>
                                    <Input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your@email.com"
                                        autoComplete="email"
                                        suppressHydrationWarning
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Phone (Optional)
                                    </label>
                                    <Input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="(310) 555-0123"
                                        autoComplete="tel"
                                        suppressHydrationWarning
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        How can I help? <span className="text-destructive">*</span>
                                    </label>
                                    <Textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        required
                                        placeholder="Tell me a little about what brings you here..."
                                        suppressHydrationWarning
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    size="lg"
                                    className="w-full"
                                    suppressHydrationWarning
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                        "Send Message"
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>

                    {/* Contact Info Sidebar */}
                    <aside className="space-y-6">
                        <div className="rounded-2xl bg-secondary p-8">
                            <h3 className="mb-6 font-serif text-xl font-semibold text-foreground">
                                Contact Information
                            </h3>

                            <address className="space-y-6 not-italic">
                                <div className="flex items-start gap-4">
                                    <MapPin className="h-5 w-5 shrink-0 text-primary" />
                                    <div>
                                        <p className="mb-1 font-medium text-foreground">Office</p>
                                        <p className="text-sm text-muted-foreground">
                                            {THERAPIST_INFO.contact.address.street}<br />
                                            {THERAPIST_INFO.contact.address.city}, {THERAPIST_INFO.contact.address.state}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Phone className="h-5 w-5 shrink-0 text-primary" />
                                    <div>
                                        <p className="mb-1 font-medium text-foreground">Phone</p>
                                        <a
                                            href={`tel:${THERAPIST_INFO.contact.phone.replace(/\D/g, "")}`}
                                            className="text-sm text-muted-foreground hover:text-primary"
                                        >
                                            {THERAPIST_INFO.contact.phone}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Mail className="h-5 w-5 shrink-0 text-primary" />
                                    <div>
                                        <p className="mb-1 font-medium text-foreground">Email</p>
                                        <a
                                            href={`mailto:${THERAPIST_INFO.contact.email}`}
                                            className="text-sm text-muted-foreground hover:text-primary"
                                        >
                                            {THERAPIST_INFO.contact.email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Clock className="h-5 w-5 shrink-0 text-primary" />
                                    <div>
                                        <p className="mb-1 font-medium text-foreground">Hours</p>
                                        <p className="text-sm text-muted-foreground">
                                            Mon-Thu: 9am - 7pm<br />
                                            Fri: 9am - 3pm
                                        </p>
                                    </div>
                                </div>
                            </address>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}
