// Site-wide constants and content for Dr. Maya Reynolds

export const SITE_CONFIG = {
    name: "Dr. Maya Reynolds Therapy",
    title: "Dr. Maya Reynolds, PsyD | Santa Monica Therapist - Anxiety, Trauma & Burnout",
    description: "Licensed psychologist in Santa Monica, CA specializing in anxiety therapy, trauma-informed counseling (EMDR), and burnout support. In-person and telehealth sessions available throughout California.",
    url: "https://drmayareynolds.com",
    ogImage: "/images/og-image.jpg",
} as const;

export const THERAPIST_INFO = {
    name: "Dr. Maya Reynolds",
    credentials: "PsyD",
    title: "Licensed Clinical Psychologist",
    licenseState: "California",
    yearsExperience: "10+",

    // Contact Information
    contact: {
        phone: "(310) 555-0199",
        email: "contact@drmayareynolds.com",
        address: {
            street: "123th Street 45 W, Suite 300",
            city: "Santa Monica",
            state: "CA",
            zip: "90401",
            full: "123th Street 45 W, Suite 300, Santa Monica, CA 90401",
        },
        hours: {
            weekdays: "Monday - Thursday: 9am - 7pm",
            friday: "Friday: 9am - 3pm",
            weekend: "Saturday - Sunday: Closed",
        },
    },

    // Bio & Description
    bio: {
        short: "Licensed psychologist in Santa Monica specializing in anxiety, trauma, and burnout therapy for adults.",
        long: [
            "Hi, I'm Dr. Maya Reynolds. As a licensed psychologist based in Santa Monica, I specialize in helping adults navigate anxiety, trauma, burnout, and perfectionism. My approach is grounded in evidence-based methods while honoring your unique story.",

            "I integrate Cognitive Behavioral Therapy (CBT), EMDR, mindfulness practices, and body-based techniques to create a personalized path toward healing. I believe therapy works best when it feels like a true partnership—one where you feel safe, seen, and supported every step of the way.",

            "Whether you're struggling with overwhelming worry, processing difficult experiences, or simply feeling exhausted by the pressure to be perfect, I'm here to help you find relief and build a life that feels more aligned with who you truly are.",
        ],
    },
} as const;

export const SERVICES = [
    {
        id: "anxiety-therapy",
        icon: "Brain",
        title: "Anxiety Therapy",
        subtitle: "Santa Monica Anxiety Therapist",
        description: "Struggling with constant worry, racing thoughts, or panic? Together, we'll uncover the roots of your anxiety and build practical tools to help you feel calm, confident, and in control of your life again.",
        keywords: ["anxiety therapy", "panic disorder", "generalized anxiety", "social anxiety", "worry management"],
    },
    {
        id: "trauma-counseling",
        icon: "Heart",
        title: "Trauma-Informed Counseling",
        subtitle: "EMDR Therapy in Santa Monica",
        description: "Past experiences don't have to define your future. Using EMDR and body-based approaches, I'll help you process difficult memories and reclaim a sense of safety, wholeness, and peace.",
        keywords: ["EMDR therapy", "trauma counseling", "PTSD treatment", "trauma recovery", "healing trauma"],
    },
    {
        id: "burnout-support",
        icon: "Flame",
        title: "Burnout & Perfectionism Support",
        subtitle: "Therapy for High Achievers",
        description: "Feeling exhausted, overwhelmed, or never quite good enough? I specialize in helping high-achievers break free from perfectionism, set healthy boundaries, and rediscover joy and balance.",
        keywords: ["burnout therapy", "perfectionism treatment", "work-life balance", "stress management", "high achiever support"],
    },
] as const;

export const THERAPEUTIC_APPROACHES = [
    {
        title: "Cognitive Behavioral Therapy (CBT)",
        description: "Identify and transform negative thought patterns that fuel anxiety, depression, and self-doubt.",
    },
    {
        title: "EMDR Therapy",
        description: "Process traumatic memories and reduce their emotional charge so you can move forward with peace.",
    },
    {
        title: "Mindfulness-Based Approaches",
        description: "Develop present-moment awareness to calm your nervous system and reduce reactivity to stress.",
    },
    {
        title: "Body-Based Techniques",
        description: "Reconnect with your body's wisdom to release stored tension and build greater resilience.",
    },
] as const;

export const OFFICE_INFO = {
    title: "Our Office",
    subtitle: "A Calm Space for Healing",
    description: [
        "My Santa Monica office is designed to feel like a sanctuary—a quiet, private space where you can truly relax and be yourself. With natural light, comfortable seating, and a warm, uncluttered environment, the space itself helps create a sense of calm the moment you arrive.",

        "Located in the heart of Santa Monica, the office is easily accessible with parking available nearby. I offer both in-person sessions for local clients and secure telehealth sessions for anyone located throughout California.",
    ],
    features: [
        "Private, comfortable therapy room",
        "Natural light and calming decor",
        "Convenient Santa Monica location",
        "In-person and telehealth options",
        "HIPAA-compliant video sessions",
    ],
    images: [
        {
            src: "/images/office-1.jpg",
            alt: "Dr. Maya Reynolds' therapy office in Santa Monica - warm and inviting space",
        },
        {
            src: "/images/office-2.jpg",
            alt: "Comfortable seating area in therapy office",
        },
        {
            src: "/images/therapy-room.jpg",
            alt: "Private therapy room with natural lighting",
        },
    ],
} as const;

export const TESTIMONIALS = [
    {
        id: 1,
        name: "Sarah M.",
        role: "Marketing Professional",
        content: "Dr. Reynolds helped me break free from years of anxiety and perfectionism. Her approach is warm, evidence-based, and incredibly effective. I finally feel like myself again.",
        rating: 5,
    },
    {
        id: 2,
        name: "James L.",
        role: "Entrepreneur",
        content: "After burning out completely, Maya helped me rebuild my life from the ground up. The EMDR work we did was transformative. I can't recommend her enough.",
        rating: 5,
    },
    {
        id: 3,
        name: "Emily R.",
        role: "Creative Professional",
        content: "I was skeptical about therapy, but Maya made me feel safe from day one. She truly listens and tailors the approach to what I need. Best decision I've made for my mental health.",
        rating: 5,
    },
] as const;

export const FAQ_ITEMS = [
    {
        question: "Do you accept insurance?",
        answer: "I'm an out-of-network provider, but I can provide you with a superbill to submit to your insurance for potential reimbursement. Many clients find that their PPO plans cover a significant portion of out-of-network therapy.",
    },
    {
        question: "How long are therapy sessions?",
        answer: "Standard sessions are 50 minutes. I also offer 80-minute sessions for EMDR or deeper trauma work when appropriate.",
    },
    {
        question: "Do you offer telehealth sessions?",
        answer: "Yes! I offer secure, HIPAA-compliant video sessions for clients located anywhere in California. Many clients find telehealth convenient and just as effective as in-person therapy.",
    },
    {
        question: "How do I know if we're a good fit?",
        answer: "I offer a free 15-minute phone consultation so we can chat about what brings you to therapy and see if my approach feels right for you. There's no pressure—just a chance to ask questions and get a sense of how I work.",
    },
] as const;

export const SEO_KEYWORDS = [
    "therapist Santa Monica",
    "psychologist Santa Monica CA",
    "anxiety therapist near me",
    "trauma therapy Santa Monica",
    "EMDR therapy California",
    "burnout counseling",
    "perfectionism therapy",
    "telehealth therapy California",
    "licensed psychologist",
    "mental health Santa Monica",
] as const;

export const NAVIGATION_ITEMS = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "My Approach", href: "#approach" },
    { label: "Our Office", href: "#office" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
] as const;


export const SOCIAL_LINKS = {
    // Add social media links if needed
    linkedin: "",
    psychologyToday: "",
    therapyDen: "",
} as const;

export const THEME_COLORS = {
    footer: {
        background: '#3D6668', // Dark teal matching primary-hover
        text: '#FAFAF8',
    },
} as const;
