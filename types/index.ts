export interface Service {
    id: string;
    icon: string;
    title: string;
    subtitle: string;
    description: string;
    keywords: readonly string[];
}

export interface TherapeuticApproach {
    title: string;
    description: string;
}

export interface Testimonial {
    id: number;
    name: string;
    role: string;
    content: string;
    rating: number;
}

export interface FAQItem {
    question: string;
    answer: string;
}

export interface ContactFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    message: string;
}

export interface OfficeImage {
    src: string;
    alt: string;
}
