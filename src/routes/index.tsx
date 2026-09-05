import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

import courtyard from "../assets/katoikia-courtyard.jpg.asset.json";
import courtyard1 from "../assets/courtyard-1.jpg.asset.json";
import courtyard2 from "../assets/courtyard-2.jpg.asset.json";
import courtyard3 from "../assets/courtyard-3.jpg.asset.json";
import courtyard4 from "../assets/courtyard-4.jpg.asset.json";
import door from "../assets/katoikia-door.jpg.asset.json";
import hero from "../assets/katoikia-hero.jpg.asset.json";
import pandeli1 from "../assets/pandeli-1.jpg.asset.json";
import pandeli2 from "../assets/pandeli-2.jpg.asset.json";
import pandeli3 from "../assets/pandeli-3.jpg.asset.json";
import pandeli4 from "../assets/pandeli-4.jpg.asset.json";
import terrace from "../assets/katoikia-terrace.jpg.asset.json";
import terrace1 from "../assets/terrace-1.jpg.asset.json";
import terrace2 from "../assets/terrace-2.jpg.asset.json";
import terrace3 from "../assets/terrace-3.jpg.asset.json";
import terrace4 from "../assets/terrace-4.jpg.asset.json";

const galleries = [
  [courtyard.url, pandeli1.url, pandeli2.url, pandeli3.url, pandeli4.url],
  [door.url, courtyard1.url, courtyard2.url, courtyard3.url, courtyard4.url],
  [terrace.url, terrace1.url, terrace2.url, terrace3.url, terrace4.url],
];


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Katoikia Leros — Traditional Island Architecture" },
      { name: "description", content: "Architecture and restoration of traditional houses on Leros, shaped by island light, local stone and the Aegean." },
      { property: "og:title", content: "Katoikia Leros — Traditional Island Architecture" },
      { property: "og:description", content: "Traditional houses, restored and reimagined on the island of Leros." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Language = "el" | "en";

const copy = {
  en: {
    nav: ["Projects", "Studio", "Family", "Services", "Contact"],
    eyebrow: "Architecture · Leros, Greece",
    hero: "Houses shaped by island light.",
    scroll: "Discover",
    intro: "We restore and design houses that belong to Leros — grounded in local craft, attentive to climate, and open to the Aegean.",
    projects: "Selected houses",
    projectNames: ["House above Pandeli", "The White Courtyard", "Alinda Terrace"],
    projectTypes: ["Restoration · 2025", "Renovation · 2024", "New residence · 2026"],
    viewGallery: "View photos",
    galleryHint: "5 photographs of this house",

    studioLabel: "The studio",
    studioTitle: "A quiet architecture, rooted in place.",
    studioBody: "Katoikia Leros is an island architecture practice devoted to the thoughtful restoration of traditional homes and the design of new residences with an old soul. We work with lime, stone, timber, shadow and wind — materials that have always belonged here.",
    familyLabel: "The family",
    familyTitle: "A family practice, more than thirty years on Leros.",
    familyBody: "Three decades of building on the island, passed from one generation to the next. The same hands, the same care, the same respect for how a house should sit in the landscape.",
    familyYears: "30+ years of experience",
    team: [
      { name: "Dionysis Gantzias", role: "Civil Engineer" },
      { name: "Spyros Gantzias", role: "Civil Engineer · studying Architecture" },
    ],
    servicesLabel: "What we do",
    services: ["Restoration", "New residences", "Planning & permits", "Interior architecture"],
    closing: "Your house on Leros begins with a conversation.",
    contact: "Start a project",
    location: "Leros · Dodecanese · Greece",
  },
  el: {
    nav: ["Έργα", "Γραφείο", "Οικογένεια", "Υπηρεσίες", "Επικοινωνία"],
    eyebrow: "Αρχιτεκτονική · Λέρος",
    hero: "Κατοικίες πλασμένες από το φως του νησιού.",
    scroll: "Ανακαλύψτε",
    intro: "Αποκαθιστούμε και σχεδιάζουμε κατοικίες που ανήκουν στη Λέρο — με σεβασμό στην τοπική τέχνη, το κλίμα και το Αιγαίο.",
    projects: "Επιλεγμένες κατοικίες",
    projectNames: ["Κατοικία στο Παντέλι", "Η Λευκή Αυλή", "Βεράντα στην Άλιντα"],
    projectTypes: ["Αποκατάσταση · 2025", "Ανακαίνιση · 2024", "Νέα κατοικία · 2026"],
    viewGallery: "Δείτε φωτογραφίες",
    galleryHint: "5 φωτογραφίες της κατοικίας",

    studioLabel: "Το γραφείο",
    studioTitle: "Ήσυχη αρχιτεκτονική, ριζωμένη στον τόπο.",
    studioBody: "Το Katoikia Leros είναι ένα αρχιτεκτονικό γραφείο αφιερωμένο στην προσεκτική αποκατάσταση παραδοσιακών σπιτιών και στον σχεδιασμό νέων κατοικιών με παλιά ψυχή. Δουλεύουμε με ασβέστη, πέτρα, ξύλο, σκιά και άνεμο — υλικά που ανήκαν πάντα εδώ.",
    familyLabel: "Η οικογένεια",
    familyTitle: "Οικογενειακό γραφείο, πάνω από τριάντα χρόνια στη Λέρο.",
    familyBody: "Τρεις δεκαετίες δουλειάς στο νησί, από τη μια γενιά στην επόμενη. Τα ίδια χέρια, η ίδια φροντίδα, ο ίδιος σεβασμός στο πώς κάθεται ένα σπίτι στο τοπίο.",
    familyYears: "30+ χρόνια εμπειρίας",
    team: [
      { name: "Διονύσης Γκαντζιάς", role: "Πολιτικός Μηχανικός" },
      { name: "Σπύρος Γκαντζιάς", role: "Πολιτικός Μηχανικός · σπουδές Αρχιτεκτονικής" },
    ],
    servicesLabel: "Υπηρεσίες",
    services: ["Αποκατάσταση", "Νέες κατοικίες", "Μελέτη & άδειες", "Εσωτερική αρχιτεκτονική"],
    closing: "Το σπίτι σας στη Λέρο ξεκινά με μια συζήτηση.",
    contact: "Ξεκινήστε ένα έργο",
    location: "Λέρος · Δωδεκάνησα · Ελλάδα",
  },
} as const;

function Index() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState<number | null>(null);

  const t = copy[language];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.14 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const setLang = (next: Language) => {
    setLanguage(next);
    document.documentElement.lang = next;
  };

  return (
    <main className="overflow-clip bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-hero-foreground/20 bg-hero-overlay backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="font-display text-xl font-semibold text-hero-foreground">KATOIKIA <span className="font-light">LEROS</span></a>
          <nav className="hidden items-center gap-8 md:flex">
            {["projects", "studio", "family", "services", "contact"].map((id, index) => (
              <a key={id} href={`#${id}`} className="text-xs font-medium uppercase text-hero-foreground/80 transition-colors hover:text-hero-foreground">{t.nav[index]}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex items-center text-[11px] font-semibold text-hero-foreground">
              <button aria-pressed={language === "el"} onClick={() => setLang("el")} className={`px-2 py-1 ${language === "el" ? "opacity-100" : "opacity-50"}`}>ΕΛ</button>
              <span className="opacity-40">/</span>
              <button aria-pressed={language === "en"} onClick={() => setLang("en")} className={`px-2 py-1 ${language === "en" ? "opacity-100" : "opacity-50"}`}>EN</button>
            </div>
            <button aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)} className="text-hero-foreground md:hidden">{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && <nav className="border-t border-hero-foreground/20 bg-primary px-5 py-6 md:hidden">{["projects", "studio", "family", "services", "contact"].map((id, index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block py-3 text-sm uppercase text-primary-foreground">{t.nav[index]}</a>)}</nav>}
      </header>

      <section id="top" className="hero-scene relative flex min-h-[96svh] items-end overflow-hidden">
        <img src={hero.url} alt="Whitewashed island house overlooking the Aegean Sea" width={1920} height={1280} className="hero-image absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-shade" />
        <div aria-hidden="true" className="hero-outline-word absolute inset-x-0 top-[24%] z-10 text-center font-display font-light">KATOIKIA</div>
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-32 md:px-10 md:pb-12">
          <p className="mb-6 text-xs font-medium uppercase text-hero-foreground/80">{t.eyebrow}</p>
          <h1 className="hero-title max-w-[13ch] font-display font-light leading-[0.85] text-hero-foreground">{t.hero}</h1>
          <div className="mt-12 flex items-end justify-between border-t border-hero-foreground/40 pt-5">
            <span className="max-w-sm text-sm leading-relaxed text-hero-foreground/80">Katoikia.gr.com</span>
            <a href="#introduction" className="flex items-center gap-2 text-xs uppercase text-hero-foreground"><ArrowDown size={16} /> {t.scroll}</a>
          </div>
        </div>
      </section>

      <section id="introduction" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <p data-reveal className="reveal-text max-w-5xl font-display text-4xl font-light leading-tight md:text-7xl">{t.intro}</p>
      </section>

      <section id="projects" className="pb-28 md:pb-44">
        <div className="mx-auto mb-12 flex max-w-[1600px] items-end justify-between px-5 md:px-10">
          <h2 className="font-display text-4xl font-light md:text-6xl">{t.projects}</h2><span className="text-xs text-muted-foreground">01—03</span>
        </div>
        <div className="project-grid mx-auto grid max-w-[1600px] gap-6 px-5 md:grid-cols-12 md:px-10">
          <Project image={courtyard.url} alt="Restored white Leros courtyard" title={t.projectNames[0]} meta={t.projectTypes[0]} cta={t.viewGallery} onOpen={() => setOpenProject(0)} className="md:col-span-7" width={1280} height={1600} />
          <Project image={door.url} alt="Blue arched door in a traditional house" title={t.projectNames[1]} meta={t.projectTypes[1]} cta={t.viewGallery} onOpen={() => setOpenProject(1)} className="md:col-span-5 md:pt-32" width={1280} height={1600} />
          <Project image={terrace.url} alt="Aegean terrace with blue shutters" title={t.projectNames[2]} meta={t.projectTypes[2]} cta={t.viewGallery} onOpen={() => setOpenProject(2)} className="md:col-span-9 md:col-start-3 md:pt-24" width={1600} height={1200} landscape />

        </div>
      </section>

      <section id="studio" className="bg-primary py-24 text-primary-foreground md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:px-10">
          <p className="text-xs uppercase text-primary-foreground/60 md:col-span-3">02 / {t.studioLabel}</p>
          <div className="md:col-span-8 md:col-start-5">
            <h2 data-reveal className="reveal-text font-display text-4xl font-light leading-tight md:text-7xl">{t.studioTitle}</h2>
            <p className="mt-10 max-w-2xl text-base leading-8 text-primary-foreground/70 md:text-lg">{t.studioBody}</p>
          </div>
        </div>
      </section>

      <section id="family" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="text-xs uppercase text-muted-foreground">03 / {t.familyLabel}</p>
            <p className="mt-6 font-display text-2xl font-light text-primary md:text-3xl">{t.familyYears}</p>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <h2 data-reveal className="reveal-text font-display text-4xl font-light leading-tight md:text-6xl">{t.familyTitle}</h2>
            <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{t.familyBody}</p>
            <ol className="mt-12 grid gap-6 md:grid-cols-2">
              {t.team.map((member) => (
                <li key={member.name} className="border border-border p-8 md:p-10">
                  <div className="flex aspect-[4/5] items-center justify-center bg-muted text-muted-foreground" aria-hidden="true">
                    <UserRound size={48} strokeWidth={1} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-light md:text-3xl">{member.name}</h3>
                  <p className="mt-2 text-xs uppercase text-muted-foreground">{member.role}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="text-xs uppercase text-muted-foreground md:col-span-4">04 / {t.servicesLabel}</p>
          <ol className="divide-y divide-border border-y border-border md:col-span-8">
            {t.services.map((service, index) => <li key={service} className="flex items-center justify-between py-7 md:py-9"><span className="font-display text-2xl font-light md:text-4xl">{service}</span><span className="text-xs text-primary">0{index + 1}</span></li>)}
          </ol>
        </div>
      </section>

      <section id="contact" className="relative min-h-[80svh] overflow-hidden">
        <img src={terrace.url} alt="Terrace overlooking the Leros coastline" width={1600} height={1200} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-shade" />
        <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-between px-5 py-16 text-hero-foreground md:px-10 md:py-20">
          <p className="text-xs uppercase text-hero-foreground/70">05 / Contact</p>
          <div>
            <h2 data-reveal className="reveal-text max-w-5xl font-display text-5xl font-light leading-[0.95] md:text-8xl">{t.closing}</h2>
            <a href="mailto:studio@katoikia.gr.com" className="mt-10 inline-flex items-center gap-3 border-b border-hero-foreground pb-2 text-sm uppercase">{t.contact} <ArrowUpRight size={17} /></a>
          </div>
          <div className="flex flex-col justify-between gap-3 border-t border-hero-foreground/30 pt-5 text-xs text-hero-foreground/70 md:flex-row"><span>{t.location}</span><span>studio@katoikia.gr.com</span><span>© 2026 Katoikia Leros</span></div>
        </div>
      </section>

      <Dialog open={openProject !== null} onOpenChange={(open) => !open && setOpenProject(null)}>
        <DialogContent className="max-w-[95vw] border-border bg-background p-6 md:max-w-5xl md:p-10">
          <DialogTitle className="font-display text-2xl font-light md:text-3xl">
            {openProject !== null ? t.projectNames[openProject] : ""}
          </DialogTitle>
          <DialogDescription className="text-xs uppercase text-muted-foreground">
            {openProject !== null ? `${t.projectTypes[openProject]} · ${t.galleryHint}` : ""}
          </DialogDescription>
          {openProject !== null && (
            <Carousel className="mt-4">
              <CarouselContent>
                {(galleries[openProject] ?? []).map((src, index) => (
                  <CarouselItem key={src}>
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={src}
                        alt={`${t.projectNames[openProject]} — ${index + 1}`}
                        width={1600}
                        height={1200}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-3" />
              <CarouselNext className="right-3" />
            </Carousel>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

function Project({ image, alt, title, meta, cta, onOpen, className, width, height, landscape = false }: { image: string; alt: string; title: string; meta: string; cta: string; onOpen: () => void; className: string; width: number; height: number; landscape?: boolean }) {
  return (
    <article data-reveal className={`project-card ${className}`}>
      <button type="button" onClick={onOpen} className="group block w-full text-left">
        <div className={`image-reveal overflow-hidden ${landscape ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/5]"}`}>
          <img src={image} alt={alt} width={width} height={height} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-light md:text-3xl">{title}</h3>
            <span className="mt-2 inline-flex items-center gap-2 text-[11px] uppercase text-primary opacity-70 transition-opacity group-hover:opacity-100">{cta} <ArrowUpRight size={14} /></span>
          </div>
          <p className="pt-2 text-right text-[10px] uppercase text-muted-foreground">{meta}</p>
        </div>
      </button>
    </article>
  );
}

