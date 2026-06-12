"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck2,
  ChevronDown,
  Instagram,
  MessageCircle,
  Moon,
  Phone,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Lang = "en";

const heroImages = [
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=2200&q=80",
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2200&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2200&q=80",
];

const galleryImages = [
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1400&q=80",
];

const instagramImages = [
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=900&q=80",
];

const instagramAccounts = [
  {
    label: "Prashali Skin Sciences",
    handle: "prashali_skin_sciences",
  },
];

const copy = {
  en: {
    nav: ["Home", "Services", "About", "Testimonials", "Contact"],
    heroTitle: "Take Best Quality Treatment for Skin. Hair. Aesthetics.",
    heroText:
      "Expertise in dermatology. Personalized care. Delivering science-backed skin, hair, and aesthetic treatments with compassion and precision.",
    bookNow: "Book Appointment",
    explore: "About Us",
    floating: [
      "Clinical Dermatology",
      "Dermatosurgery",
      "Laser & Aesthetics",
      "Hair & Scalp Care",
      "Anti-Aging Solutions",
      "Medical & Cosmetic Dermatology",
    ],
    aboutTitle: "About the Clinic",
    aboutText:
      "At Prashali Skin Sciences, our foremost objective is to comprehensively assess your skin and hair concerns, recommend the most appropriate treatment options, and formulate a personalized care plan tailored to achieve optimal clinical and aesthetic outcomes. All our dermatological procedures are performed using FDA-approved technologies and are firmly rooted in evidence-based medical guidelines, ensuring the highest standards of safety, efficacy, and patient satisfaction.",
    counters: ["Advanced Procedures", "Client Retention", "Years Experience"],
    pathwayTitle: "Why Choose Us",
    pathway: [
      "Advanced Technology. Trusted Protocols.",
      "Comprehensive Assessment & Personalized Plan",
      "FDA-Approved Technologies & Evidence-Based Care",
      "Compassionate, Patient-First Approach",
    ],
    servicesTitle: "Our Dermatology Services",
    doctorTitle: "Meet Our Specialist",
    beforeAfterTitle: "Before & After Results",
    testimonialsTitle: "What Our Patients Say",
    bookingTitle: "Book Your Appointment Today",
    bookingSubtitle: "Your personalized skin and hair treatment plan starts with one click. Schedule your consultation now and take the first step toward your transformation.",
    blogTitle: "Skincare Insights",
    aiTitle: "AI Skin Analysis",
    aiText:
      "Upload a photo and receive a preliminary skin analysis score, hydration indicators, and recommended treatment direction before your visit.",
    faqTitle: "Frequently Asked Questions",
    instagramTitle: "Follow Us on Instagram",
    footerTag:
      "Transform Your Skin with Expert Dermatological Care in Nelamangala, Bangalore.",
    offerTitle: "Exclusive Offer",
    offerText: "Get in touch for ongoing offers and packages.",
    close: "Close",
    online: "Online Consultation",
    callNow: "Call Now",
    whatsapp: "WhatsApp",
    submit: "Confirm Appointment",
  },
};

const serviceCategories = [
  {
    title: "Clinical Dermatology",
    desc: "Diagnosis, personalized treatment, advanced dermatological care, and solutions for overall skin and hair health.",
    items: [
      "Acne and Acne Scars", "Psoriasis", "Vitiligo", "Eczema",
      "Atopic Dermatitis", "Hair loss, Hair thinning, Alopecia areata",
      "Pigmentation", "Infections - Bacterial, Fungal", "Urticaria",
      "Keloids", "Ulcers", "Skin Tags", "Rosacea", "Skin Cancer",
    ],
  },
  {
    title: "Dermatosurgery",
    desc: "Specialized surgical treatments with expert hands and advanced technology — making minor skin surgeries safe and effective.",
    items: [
      "Vitiligo Surgery", "Nail Surgery", "Acne Scar Surgery",
      "Ear Lobe Repair", "Mole Removal", "Cysts & Lipoma",
      "Radiofrequency Surgeries", "Hair Transplantation", "Fat Transfer",
    ],
  },
  {
    title: "Laser & Aesthetics",
    desc: "Advanced skin and hair treatments including chemical peels, laser therapies, microneedling, PRP, Botox, fillers, and anti-aging procedures.",
    items: [
      "Chemical Peels", "PRP & GFC", "Mesotherapy", "Medifacials - Hydrafacial",
      "Laser Hair Removal", "Laser Resurfacing", "Microneedling",
      "Thread Lift", "Skin Rejuvenation", "Botox & Fillers",
      "Anti-Aging Procedures", "Skin Boosters", "Vampire Facial", "Stretch Marks",
    ],
  },
];

const doctors = [
  {
    name: "Dr. Varsha R. Koti",
    roleEn: "MBBS, MD(DVL), DNB, FRGUHS - Dermatosurgery",
    bioEn: "Dr. Varsha R Koti is a board certified Consultant Dermatologist with over 5+ years of experience specializing in Clinical Dermatology, Dermatosurgery, Lasers and Aesthetic Dermatology. She is committed to providing advanced, personalized skincare solutions — combining clinical precision with a compassionate approach to help patients achieve healthy, radiant skin.",
    highlightsEn: [
      "Board Certified Consultant Dermatologist",
      "5+ Years Clinical Experience",
      "Expertise in Dermatosurgery, Lasers & Aesthetics",
    ],
    image: "/doctorimage1.jpg",
  },
];

const faqs = [
  {
    q: "Do you offer consultations in English, Kannada, and Hindi?",
    a: "Yes. Dr. Varsha and our team provide consultations in English, Kannada, and Hindi for the comfort of all patients.",
  },
  {
    q: "Where is the clinic located?",
    a: "We are located at 1st Floor, M M ARCADE, 6th Cross, Subash Nagar, Nelamangala, Bengaluru - 562 123.",
  },
  {
    q: "What are your clinic hours?",
    a: "We are open Monday to Saturday from 10:00 AM to 8:00 PM, and Sunday from 10:00 AM to 2:00 PM.",
  },
  {
    q: "How soon can I get an appointment?",
    a: "Most consultations are available within 24-48 hours depending on the doctor's schedule.",
  },
  {
    q: "Are your treatments safe and approved?",
    a: "All our procedures are performed using FDA-approved technologies and are firmly rooted in evidence-based medical guidelines, ensuring the highest standards of safety and efficacy.",
  },
  {
    q: "Can I book an online consultation first?",
    a: "Yes. Online consultation is available for initial evaluation and treatment planning.",
  },
];

const navAnchors = ["home", "services", "about", "testimonials", "contact"];
const clinicLocation = "1st Floor, M M ARCADE, 6th Cross, Subash Nagar, Nelamangala, Bengaluru, Karnataka - 562 123";
const clinicCoordinates = "13.1023,77.3933";
const mapsDirectionsUrl = "https://maps.app.goo.gl/1bZup8cJXSnK5hdg7";
const bookingUrl = "https://hplix.in/HPL191347";

export default function Home() {
  const [lang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isLoading, setIsLoading] = useState(true);
  const [beforeAfter, setBeforeAfter] = useState(52);
  const [heroIndex, setHeroIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothCursorX = useSpring(cursorX, { stiffness: 380, damping: 34, mass: 0.25 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 380, damping: 34, mass: 0.25 });

  const heroX = useMotionValue(0);
  const heroY = useMotionValue(0);
  const heroParallaxX = useSpring(heroX, { stiffness: 140, damping: 24 });
  const heroParallaxY = useSpring(heroY, { stiffness: 140, damping: 24 });
  const panelParallaxX = useTransform(heroParallaxX, (v) => -v * 0.55);
  const panelParallaxY = useTransform(heroParallaxY, (v) => -v * 0.55);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.24 });

  const t = copy[lang];
  const currentYear = new Date().getFullYear();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(clinicCoordinates)}&z=17&output=embed`;

  const clinicSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      name: "Prashali Skin Sciences",
      medicalSpecialty: "Dermatology",
      telephone: "+919606042223",
      areaServed: "Nelamangala, Bangalore",
      availableLanguage: ["English", "Kannada", "Hindi"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "1st Floor, M M ARCADE, 6th Cross, Subash Nagar",
        addressLocality: "Nelamangala",
        addressRegion: "Karnataka",
        postalCode: "562123",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.1023,
        longitude: 77.3933,
      },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "20:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "14:00" },
      ],
    }),
    []
  );

  const faqSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    }),
    []
  );

  const testimonials = useMemo(
    () => [
      {
        name: "Aarti Mehta",
        text: "I had been struggling with pigmentation for years. After just a few sessions here, my skin looks visibly brighter and healthier. So grateful for the care and expertise!",
      },
      {
        name: "Vikram Raj",
        text: "Hair thinning had taken a toll on my confidence. The customized treatment plan not only helped me regain hair but also my self-esteem. Thank you, doctor!",
      },
      {
        name: "Riya Nambiar",
        text: "Teenage acne had left scars and dullness. The results after my treatment have been amazing — clear skin and a glow I never thought I'd have again!",
      },
      {
        name: "Sneha Patil",
        text: "I visited just before my wedding and opted for the glow treatment. My skin was radiant, and I received so many compliments on my big day!",
      },
      {
        name: "Anirudh Shetty",
        text: "Persistent dandruff and itching were making daily life uncomfortable. The doctor identified the root cause and solved it within weeks.",
      },
      {
        name: "Meenal Verma",
        text: "An old burn scar on my face had always made me conscious. The laser sessions made a noticeable difference. I'm finally at peace with my skin.",
      },
      {
        name: "Ramesh Kumar",
        text: "From the consultation to follow-ups, everything was smooth and professional. I appreciated how well the doctor explained each step of the process.",
      },
    ],
    []
  );

  useEffect(() => {
    const root = document.documentElement;
    root.lang = "en";
    root.dir = "ltr";
    root.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const introTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1400);

    return () => {
      window.clearTimeout(introTimer);
    };
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !window.matchMedia("(pointer:fine)").matches) {
      return;
    }

    const onPointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX - 24);
      cursorY.set(event.clientY - 24);
      setCursorVisible(true);
    };

    const onLeave = () => {
      setCursorVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("mouseout", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, [cursorX, cursorY, shouldReduceMotion]);

  useEffect(() => {
    const heroTimer = shouldReduceMotion
      ? null
      : window.setInterval(() => {
          setHeroIndex((prev) => (prev + 1) % heroImages.length);
        }, 3800);

    const reviewTimer = shouldReduceMotion
      ? null
      : window.setInterval(() => {
          setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
        }, 4300);

    return () => {
      if (heroTimer) {
        window.clearInterval(heroTimer);
      }
      if (reviewTimer) {
        window.clearInterval(reviewTimer);
      }
    };
  }, [testimonials.length, shouldReduceMotion]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <motion.div
        className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#f2dcae] via-[#d6b275] to-[#9f7642]"
        style={{ scaleX: progressScale }}
      />

      <AnimatePresence>
        {isLoading ? (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-[#111113]"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-center text-[#efddbc]"
            >
              <Image
                src="/logo-mark.svg"
                alt="Brand mark"
                width={72}
                height={72}
                className="mx-auto rounded-2xl border border-white/20"
                priority
              />
              <p className="mt-4 text-[0.72rem] uppercase tracking-[0.3em]">Prashali Skin Sciences</p>
              <div className="mt-5 h-[2px] w-52 overflow-hidden rounded bg-white/15">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#e8d2a3] via-[#c9a468] to-[#e8d2a3]"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.15, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[85] hidden h-12 w-12 rounded-full border border-[#dec18d]/65 bg-[#f0d9a7]/15 md:block ${cursorVisible && !shouldReduceMotion ? "opacity-100" : "opacity-0"}`}
        style={{ x: smoothCursorX, y: smoothCursorY }}
      />

      <div className="spotlight spotlight-a" />
      <div className="spotlight spotlight-b" />

      <nav className="fixed top-0 z-50 w-full">
        <div className="mx-auto mt-4 flex w-[94%] max-w-7xl items-center justify-between rounded-2xl border border-white/20 bg-black/25 px-4 py-3 text-white backdrop-blur-xl md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-white/30 bg-black/30">
              <Image src="/logo-mark.svg" alt="Prashali Skin Sciences" width={38} height={38} className="rounded-lg" priority />
            </div>
            <div className="flex flex-col justify-center leading-tight">
              <p className="font-medium text-[0.95rem] tracking-wide">Prashali Skin Sciences</p>
              <p className="mt-[2px] text-[0.7rem] uppercase tracking-[0.16em] text-white/75">Dermatology &amp; Aesthetic Medicine</p>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm text-white/85 lg:flex">
            {t.nav.map((item, idx) => (
              <a key={item} href={`#${navAnchors[idx]}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
              className="rounded-xl border border-white/25 bg-white/10 p-2 text-white"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>

          </div>
        </div>
      </nav>

      <header
        className="relative min-h-screen overflow-hidden pt-30"
        id="home"
        onMouseMove={(event) => {
          if (shouldReduceMotion) {
            return;
          }
          const bounds = event.currentTarget.getBoundingClientRect();
          const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
          const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
          heroX.set(nx * 24);
          heroY.set(ny * 24);
        }}
        onMouseLeave={() => {
          heroX.set(0);
          heroY.set(0);
        }}
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={heroImages[heroIndex]}
        >
          <source src="https://cdn.coverr.co/videos/coverr-woman-in-a-spa-6126/1080p.mp4" type="video/mp4" />
        </video>
        <AnimatePresence mode="wait">
          <motion.div
            key={heroImages[heroIndex]}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <Image src={heroImages[heroIndex]} alt="Dermatology luxury clinic" fill className="object-cover" priority />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/45 to-[#2f1f10]/45" />
        <div className="mesh-overlay" />

        <div className="relative mx-auto grid min-h-screen w-[92%] max-w-7xl items-center gap-8 py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 text-white"
            style={{ x: heroParallaxX, y: heroParallaxY }}
          >
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[0.72rem] uppercase tracking-[0.2em]">Expert Dermatological Care</p>
            <h1 className="cinematic-title max-w-4xl text-5xl font-semibold sm:text-6xl lg:text-7xl">{t.heroTitle}</h1>
            <p className="max-w-2xl text-base text-white/85 sm:text-lg">{t.heroText}</p>
            <div className="flex flex-wrap gap-3">
              <a href={bookingUrl} target="_blank" rel="noreferrer" className="gold-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition">
                {t.bookNow}
                <ArrowUpRight size={16} />
              </a>
              <a href="#about" className="outline-btn inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
                {t.explore}
              </a>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`glass rounded-3xl p-5 ${
              theme === "light"
                ? "border border-[rgba(20,20,20,0.18)] bg-[rgba(255,255,255,0.9)] text-[var(--text)]"
                : "border border-white/20 bg-white/10 text-white"
            }`}
            style={{ x: panelParallaxX, y: panelParallaxY }}
          >
            <h2 className="mb-4 text-2xl">Signature Focus Areas</h2>
            <div className="space-y-3">
              {t.floating.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`rounded-2xl px-4 py-3 ${
                    theme === "light"
                      ? "border border-[rgba(20,20,20,0.12)] bg-[rgba(255,255,255,0.78)] text-[var(--text)]"
                      : "border border-white/20 bg-white/10 text-white"
                  }`}
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.aside>
        </div>

        <div className="floating-particle left-[8%] top-[22%]" />
        <div className="floating-particle left-[88%] top-[28%]" style={{ animationDelay: "1s" }} />
        <div className="floating-particle left-[74%] top-[82%]" style={{ animationDelay: "2.1s" }} />
      </header>

      <main id="main-content" className="mx-auto w-[92%] max-w-7xl flex-1 space-y-10 py-12 md:py-16">
        <section className="grid gap-6 lg:grid-cols-2 lg:items-center" id="about">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">About Clinic</p>
            <h2 className="text-4xl text-[var(--text)] md:text-5xl">
              Advanced Technology. Trusted Protocols.
            </h2>
            <p className="max-w-xl text-[var(--muted)]">{t.aboutText}</p>
            <div className="grid grid-cols-3 gap-3">
              {["500+", "98%", "5+"].map((value, idx) => (
                <motion.div key={value} whileHover={{ y: -3 }} className="glass rounded-2xl p-3 text-center">
                  <p className="text-2xl font-semibold text-[var(--gold)]">{value}</p>
                  <p className="text-xs text-[var(--muted)]">{t.counters[idx]}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="grid h-[420px] grid-cols-2 gap-3 sm:h-[500px] lg:h-[540px]" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="relative overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1300&q=80"
                alt="Luxury clinic interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 28vw"
              />
            </div>
            <div className="grid grid-rows-2 gap-3">
              <div className="relative overflow-hidden rounded-3xl">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80"
                  alt="Doctor certification"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 24vw, 14vw"
                />
              </div>
              <div className="relative overflow-hidden rounded-3xl">
                <Image
                  src="https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=900&q=80"
                  alt="Clinic environment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 24vw, 14vw"
                />
              </div>
            </div>
          </motion.div>
        </section>

        <section className="glass section-gradient rounded-3xl p-6" id="pathway">
          <h3 className="mb-5 text-3xl">{t.pathwayTitle}</h3>
          <div className="grid gap-3 md:grid-cols-4">
            {t.pathway.map((step, i) => (
              <motion.article key={step} whileHover={{ rotateX: 2, rotateY: -2, y: -4 }} className="luxury-border rounded-2xl p-4">
                <p className="mb-2 text-sm text-[var(--gold)]">0{i + 1}</p>
                <p className="text-sm leading-6">{step}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="services">
          <h2 className="mb-6 text-4xl">{t.servicesTitle}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {serviceCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5"
              >
                <Sparkles className="mb-3 text-[var(--gold)]" size={22} />
                <h3 className="text-xl font-semibold">{cat.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{cat.desc}</p>
                <ul className="mt-4 space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="doctors">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">{t.doctorTitle}</p>
            <h2 className="mt-2 text-4xl">Our Specialist</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {doctors.map((doctor) => (
              <motion.article key={doctor.name} whileHover={{ y: -4 }} className="glass luxury-border overflow-hidden rounded-3xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f3eadc]">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-5 text-[var(--text)]">
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--gold)]">{doctor.roleEn}</p>
                  <h3 className="mt-2 text-2xl">{doctor.name}</h3>
                  <p className="mt-3 text-sm text-[var(--muted)]">{doctor.bioEn}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                    {doctor.highlightsEn.map((point, idx) => (
                      <li key={point} className="flex items-center gap-2">
                        {idx === 0 ? <ShieldCheck size={16} /> : idx === 1 ? <Sparkles size={16} /> : <CalendarCheck2 size={16} />}
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
            <aside className="glass luxury-border flex flex-col justify-between rounded-3xl p-6 text-[var(--text)]">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">Clinic Focus</p>
                <h3 className="mt-2 text-3xl">
                  Expert dermatology care, tailored just for you.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  At Prashali Skin Sciences, Dr. Varsha R Koti provides comprehensive dermatology services — from medical dermatology to advanced aesthetic treatments. Every treatment plan is personalized to your unique skin needs.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-[var(--muted)]">
                  {[
                    "Medical & clinical dermatology",
                    "Advanced laser and aesthetic treatments",
                    "Personalized skin care plans",
                    "Compassionate, patient-first approach",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--gold)]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 rounded-2xl border border-[var(--line)] bg-white/25 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--gold)]">Our Promise</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Your skin health is our priority. We build personalized plans that balance safety, efficacy, and long-term results.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section id="gallery" className="glass rounded-3xl p-6">
          <h2 className="mb-5 text-4xl">{t.beforeAfterTitle}</h2>
          <div className="relative overflow-hidden rounded-2xl">
            <Image src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1800&q=80" alt="Before treatment" width={1800} height={900} className="h-[420px] w-full object-cover" />
            <div className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${beforeAfter}%` }}>
              <Image src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1800&q=80" alt="After treatment" width={1800} height={900} className="h-[420px] w-full object-cover" />
            </div>
            <div className="pointer-events-none absolute inset-y-0" style={{ left: `calc(${beforeAfter}% - 1px)` }}>
              <div className="h-full w-[2px] bg-white/90" />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={beforeAfter}
              onChange={(e) => setBeforeAfter(Number(e.target.value))}
              className="absolute bottom-4 left-1/2 w-[70%] -translate-x-1/2"
              aria-label="Before after slider"
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-5">
            {galleryImages.map((image) => (
              <Image key={image} src={image} alt="Aesthetic result" width={320} height={220} className="h-24 w-full rounded-xl object-cover" />
            ))}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-2" id="testimonials">
          <div className="glass rounded-3xl p-6">
            <h2 className="text-4xl">{t.testimonialsTitle}</h2>
            <AnimatePresence mode="wait">
              <motion.article
                key={testimonials[testimonialIndex].name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mt-4 rounded-2xl border border-[var(--line)] bg-white/30 p-4"
              >
                <p className="text-[var(--muted)]">{testimonials[testimonialIndex].text}</p>
                <p className="mt-3 font-semibold">{testimonials[testimonialIndex].name}</p>
                <p className="text-sm text-[var(--gold)]">Google Verified Review</p>
              </motion.article>
            </AnimatePresence>
          </div>
          <div className="glass rounded-3xl p-6">
            <h3 className="text-2xl">Video Testimonials</h3>
            <video controls className="mt-4 h-[230px] w-full rounded-2xl object-cover" poster={galleryImages[0]}>
              <source src="https://cdn.coverr.co/videos/coverr-a-woman-smiles-while-getting-a-facial-treatment-1646/1080p.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1fr_0.95fr]" id="booking">
          <div className="glass rounded-3xl p-6">
            <h2 className="text-4xl">{t.bookingTitle}</h2>
            <p className="mt-2 text-[var(--muted)]">{t.bookingSubtitle}</p>
            <form className="mt-5 grid gap-3 sm:grid-cols-2">
              <input className="rounded-xl border border-[var(--line)] bg-white/50 p-3" placeholder="Full Name" />
              <input className="rounded-xl border border-[var(--line)] bg-white/50 p-3" placeholder="Phone Number" />
              <input type="date" className="rounded-xl border border-[var(--line)] bg-white/50 p-3" />
              <select className="rounded-xl border border-[var(--line)] bg-white/50 p-3">
                <option>Preferred Time</option>
                <option>10:00 AM</option>
                <option>12:30 PM</option>
                <option>6:00 PM</option>
              </select>
              <textarea className="rounded-xl border border-[var(--line)] bg-white/50 p-3 sm:col-span-2" rows={4} placeholder="Share your concern" />
              <button className="gold-btn rounded-xl px-4 py-3 text-sm font-semibold sm:col-span-2">{t.submit}</button>
            </form>
          </div>

          <div className="space-y-3">
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="glass flex items-center justify-between rounded-2xl p-4">
              <span className="flex items-center gap-2"><CalendarCheck2 size={18} /> {t.bookNow}</span>
              <ArrowUpRight size={16} />
            </a>
            <a href="https://wa.me/919606042223" className="glass flex items-center justify-between rounded-2xl p-4">
              <span className="flex items-center gap-2"><MessageCircle size={18} /> {t.whatsapp}</span>
              <ArrowUpRight size={16} />
            </a>
            <a href="tel:+919606042223" className="glass flex items-center justify-between rounded-2xl p-4">
              <span className="flex items-center gap-2"><Phone size={18} /> {t.callNow}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-2" id="ai">
          <div className="glass rounded-3xl p-6">
            <div className="mb-3 inline-flex rounded-full bg-black/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--gold)]">AI</div>
            <h2 className="text-4xl">{t.aiTitle}</h2>
            <p className="mt-3 text-[var(--muted)]">{t.aiText}</p>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/35 p-3">
              <ScanFace className="text-[var(--gold)]" />
              <div>
                <p className="font-semibold">Skin Hydration Index: 78%</p>
                <p className="text-sm text-[var(--muted)]">Suggested: HydraFacial + Pigmentation Protocol</p>
              </div>
            </div>
          </div>
          <Image src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1500&q=80" alt="AI skin analysis" width={1200} height={760} className="h-full rounded-3xl object-cover" />
        </section>

        <section id="blog">
          <h2 className="mb-5 text-4xl">{t.blogTitle}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Understanding Acne: Causes, Treatments, and Prevention",
              "The Complete Guide to Laser Hair Removal",
              "PRP Therapy: What It Is and How It Helps Hair & Skin",
            ].map((title, idx) => (
              <article key={title} className="glass rounded-2xl overflow-hidden">
                <Image src={galleryImages[idx]} alt={title} width={600} height={360} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">Expert insights for informed skincare decisions.</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="glass rounded-3xl p-6">
          <h2 className="mb-4 text-4xl">{t.faqTitle}</h2>
          <div className="space-y-2">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="rounded-xl border border-[var(--line)] bg-white/30 px-4 py-3">
                  <button className="flex w-full items-center justify-between text-left" onClick={() => setOpenFaq(isOpen ? null : idx)}>
                    <span className="font-medium">{item.q}</span>
                    <ChevronDown className={`transition ${isOpen ? "rotate-180" : ""}`} size={18} />
                  </button>
                  <AnimatePresence>
                    {isOpen ? (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pt-3 text-sm text-[var(--muted)]"
                      >
                        {item.a}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        <section id="instagram">
          <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/45 text-[var(--text)] shadow-sm">
                  <Instagram size={20} />
                </span>
                <h2 className="text-4xl">{t.instagramTitle}</h2>
              </div>
              <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
                Follow Prashali Skin Sciences on Instagram for updates, behind-the-scenes content, and treatment highlights.
              </p>
              <div className="mt-4 inline-flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-white/45 px-4 py-3 text-sm text-[var(--muted)] shadow-sm">
                <MessageCircle className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} />
                <div>
                  <p className="font-medium text-[var(--text)]">A personal note from our team</p>
                  <p className="mt-1 leading-6">
                    Dr. Varsha R Koti welcomes you to follow along, send a DM, or reach out with your skin goals. We love turning questions into a clear care plan.
                  </p>
                  <p className="mt-3 font-serif text-base italic text-[var(--text)]">
                    Your skin health is our priority.
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[var(--gold)]">
                    Dr. Varsha R Koti
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {instagramAccounts.map((account) => (
                <a
                  key={account.handle}
                  href={`https://instagram.com/${account.handle}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[var(--line)] bg-white/40 px-4 py-2 text-sm font-medium text-[var(--text)] transition hover:bg-white/70"
                >
                  <span className="inline-flex items-center gap-2">
                    <Instagram size={15} />
                    @{account.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {instagramImages.map((image) => (
              <Image key={image} src={image} alt="Instagram skincare post" width={420} height={420} className="h-56 w-full rounded-2xl object-cover" />
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="mt-8 bg-[#0f0f13] py-10 text-[#eee5db]">
        <div className="mx-auto grid w-[92%] max-w-7xl gap-5 md:grid-cols-4">
          <div>
            <h3 className="text-2xl">Prashali Skin Sciences</h3>
            <p className="mt-2 text-sm text-[#cbbba9]">{t.footerTag}</p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-[#ccb183]">Contact</h4>
            <p className="mt-2 text-sm">+91 96060 42223</p>
            <p className="mt-2 text-sm text-[#cbbba9]">{clinicLocation}</p>
            <a href={mapsDirectionsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-sm text-[#e6c996] underline underline-offset-4">
              Get Directions
            </a>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-[#ccb183]">Hours</h4>
            <p className="mt-2 text-sm">Mon - Sat: 10:00 AM - 8:00 PM</p>
            <p className="text-sm">Sunday: 10:00 AM - 2:00 PM</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Clinic location map"
              src={mapSrc}
              loading="lazy"
              className="h-40 w-full"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="mx-auto mt-8 w-[92%] max-w-7xl border-t border-white/10 pt-4 text-xs text-[#cbbba9]">
          <p>© {currentYear} Prashali Skin Sciences. All rights reserved.</p>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        <a
          href="https://wa.me/919606042223"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-2xl"
        >
          <MessageCircle size={18} />
          {t.whatsapp}
        </a>
      </div>

    </div>
  );
}
