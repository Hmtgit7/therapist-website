"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { NAVIGATION_ITEMS, THERAPIST_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollToSection } = useSmoothScroll();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        const sectionId = href.replace("#", "");
        scrollToSection(sectionId);
        setIsMenuOpen(false);
    };

    return (
        <>
            <header
                className={cn(
                    "fixed left-0 right-0 z-50 transition-all duration-300",
                    isScrolled ? "top-4" : "top-0"
                )}
            >
                <div className={cn(
                    "mx-auto transition-all duration-300",
                    isScrolled ? "max-w-6xl px-4" : "max-w-7xl px-6 py-5"
                )}>
                    <nav
                        className={cn(
                            "flex items-center justify-between transition-all duration-300",
                            isScrolled
                                ? "rounded-full bg-card/95 px-5 py-2.5 shadow-lg backdrop-blur-xl border border-border/50"
                                : "bg-transparent"
                        )}
                        aria-label="Main navigation"
                    >
                        {/* Logo */}
                        <Link
                            href="/"
                            className={cn(
                                "font-serif font-medium text-foreground transition-all hover:text-primary",
                                isScrolled ? "text-base md:text-lg" : "text-xl md:text-2xl"
                            )}
                            aria-label={`${THERAPIST_INFO.name} - Home`}
                        >
                            {THERAPIST_INFO.name}
                        </Link>

                        {/* Desktop Navigation */}
                        <div className={cn(
                            "hidden items-center md:flex",
                            isScrolled ? "gap-4 lg:gap-6" : "gap-8"
                        )}>
                            {NAVIGATION_ITEMS.map((item) => (
                                <button
                                    key={item.href}
                                    onClick={() => handleNavClick(item.href)}
                                    className={cn(
                                        "font-medium text-muted-foreground transition-colors hover:text-foreground",
                                        isScrolled ? "text-xs lg:text-sm" : "text-sm"
                                    )}
                                    type="button"
                                >
                                    {item.label}
                                </button>
                            ))}
                            <Button
                                onClick={() => handleNavClick("#contact")}
                                size={isScrolled ? "sm" : "default"}
                                className={cn(isScrolled && "text-xs")}
                            >
                                Book Consultation
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-foreground md:hidden"
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMenuOpen}
                            type="button"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </nav>

                    {/* Mobile Navigation */}
                    {isMenuOpen && (
                        <nav
                            className="mt-4 rounded-2xl bg-card p-4 shadow-xl md:hidden"
                            aria-label="Mobile navigation"
                        >
                            <div className="flex flex-col gap-3">
                                {NAVIGATION_ITEMS.map((item) => (
                                    <button
                                        key={item.href}
                                        onClick={() => handleNavClick(item.href)}
                                        className="rounded-lg px-4 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                                        type="button"
                                    >
                                        {item.label}
                                    </button>
                                ))}
                                <Button
                                    onClick={() => handleNavClick("#contact")}
                                    className="mt-2"
                                >
                                    Book Consultation
                                </Button>
                            </div>
                        </nav>
                    )}
                </div>
            </header>

            <div className="h-20 md:h-24" />
        </>
    );
}
