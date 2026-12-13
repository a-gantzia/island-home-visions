import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, Plus, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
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

// Collage tiles: rectangles of varying size, arranged over a 6-column grid.
const collageTiles = [
  "col-span-6 row-span-2 md:col-span-4",
  "col-span-3 md:col-span-2",
  "col-span-3 md:col-span-2",
  "col-span-3 md:col-span-2 md:row-span-2",
  "col-span-3 md:col-span-4",
];

const EMAIL = "office@katoikia.com.gr";
const PHONE_DISPLAY = "+30 22470 25570";
const PHONE_TEL = "+302247025570";
const MAP_URL = "https://maps.app.goo.gl/mLjfRJeqDZSeVwCL9";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Katoikia — Civil Engineering & Traditional Houses on Leros" },
      { name: "description", content: "Katoikia is a family civil engineering office on Leros, Greece: restoration of traditional Leros houses, new residences, structural studies and building permits." },
      { property: "og:title", content: "Katoikia — Civil Engineering & Traditional Houses on Leros" },
      { property: "og:description", content: "Family civil engineering office on the island of Leros, restoring traditional Aegean houses for more than thirty years." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Language = "el" | "en";

const copy = {
  en: {
    nav: ["Projects", "Office", "Family", "Services", "Contact"],
    eyebrow: "Civil engineering · Leros, Greece",
    hero: "Houses shaped by island light.",
    scroll: "Discover",
    intro: "We study, restore and build houses that belong to Leros — grounded in local craft, sound engineering, and open to the Aegean.",
    projects: "Selected houses",
    projectNames: ["House above Pandeli", "The White Courtyard", "Alinda Terrace"],
    projectTypes: ["Restoration · 2025", "Renovation · 2024", "New residence · 2026"],
    viewGallery: "View photos",
    galleryHint: "All photographs of this house — click any photo to enlarge",
    meaningLabel: "The word",
    meaningTitle: "What is a katoikia?",
    meaningBody: "A katoikia (κατοικιά) is the small traditional dwelling of Leros: thick whitewashed walls, a single vaulted room grown over generations, a courtyard for shade and water, and openings placed for the wind rather than the view. Modest in size and precise in logic, it is the house our work takes its name and its measure from.",
    officeLabel: "The office",
    officeTitle: "Engineering with a feeling for the place.",
    officeBody: "Katoikia is a civil engineering office on Leros. We prepare the studies, the permits and the site work behind the careful restoration of traditional houses and the construction of new residences with an old soul. We work with lime, stone, timber, concrete where it belongs, and the wind — the materials and forces that have always been here.",
    familyLabel: "The family",
    familyTitle: "A family office, more than thirty years on Leros.",
    familyBody: "Three decades of building on the island, passed from one generation to the next. The same hands, the same care, the same respect for how a house should sit in the landscape.",
    familyYears: "30+ years of experience",
    team: [
      { name: "Dionysis Gantzias", role: "Civil Engineer" },
      { name: "Spyros Gantzias", role: "Civil Engineer · studying Architecture" },
    ],
    teamSoon: "Joining soon",
    servicesLabel: "What we do",
    services: [
      { title: "Restoration", items: ["Survey and condition assessment of traditional houses", "Structural strengthening of stone and vaulted walls", "Lime mortars, renders and traditional finishes", "Damp, drainage and roof repair"] },
      { title: "New residences", items: ["Siting and volume studies for island plots", "Structural design and static studies", "Construction supervision", "Energy and thermal detailing"] },
      { title: "Studies & permits", items: ["Building permits and legalisations", "Topographic and land surveys", "Archaeological and municipal approvals", "Cost estimates and tender documents"] },
      { title: "Site management", items: ["Contractor selection and coordination", "Programme and budget control", "Quality checks at every stage", "Handover documentation"] },
    ],
    closing: "Your house on Leros begins with a conversation.",
    contact: "Start a project",
    location: "Leros · Dodecanese · Greece",
    emailLabel: "Email",
    phoneLabel: "Phone",
    findUsLabel: "Find the office",
    openMap: "Open in Google Maps",
  },
  el: {
    nav: ["Έργα", "Γραφείο", "Οικογένεια", "Υπηρεσίες", "Επικοινωνία"],
    eyebrow: "Πολιτικοί μηχανικοί · Λέρος",
    hero: "Κατοικίες πλασμένες από το φως του νησιού.",
    scroll: "Ανακαλύψτε",
    intro: "Μελετάμε, αποκαθιστούμε και χτίζουμε κατοικίες που ανήκουν στη Λέρο — με τοπική τέχνη, σωστή μηχανική και ανοιχτές στο Αιγαίο.",
    projects: "Επιλεγμένες κατοικίες",
    projectNames: ["Κατοικία στο Παντέλι", "Η Λευκή Αυλή", "Βεράντα στην Άλιντα"],
    projectTypes: ["Αποκατάσταση · 2025", "Ανακαίνιση · 2024", "Νέα κατοικία · 2026"],
    viewGallery: "Δείτε φωτογραφίες",
    galleryHint: "Όλες οι φωτογραφίες του έργου — πατήστε μία για μεγέθυνση",
    meaningLabel: "Η λέξη",
    meaningTitle: "Τι είναι η κατοικιά;",
    meaningBody: "Η κατοικιά είναι το μικρό παραδοσιακό σπίτι της Λέρου: χοντροί ασβεστωμένοι τοίχοι, ένας καμαρωτός χώρος που μεγάλωσε από γενιά σε γενιά, αυλή για σκιά και νερό, ανοίγματα βαλμένα για τον αέρα και όχι για τη θέα. Μικρή σε μέγεθος και ακριβής στη λογική της — από αυτήν παίρνει το όνομα και το μέτρο της η δουλειά μας.",
    officeLabel: "Το γραφείο",
    officeTitle: "Μηχανική με αίσθηση του τόπου.",
    officeBody: "Το Katoikia είναι γραφείο πολιτικών μηχανικών στη Λέρο. Αναλαμβάνουμε τις μελέτες, τις άδειες και την επίβλεψη πίσω από την προσεκτική αποκατάσταση παραδοσιακών σπιτιών και την κατασκευή νέων κατοικιών με παλιά ψυχή. Δουλεύουμε με ασβέστη, πέτρα, ξύλο, σκυρόδεμα εκεί που πρέπει, και τον άνεμο — υλικά και δυνάμεις που ανήκαν πάντα εδώ.",
    familyLabel: "Η οικογένεια",
    familyTitle: "Οικογενειακό γραφείο, πάνω από τριάντα χρόνια στη Λέρο.",
    familyBody: "Τρεις δεκαετίες δουλειάς στο νησί, από τη μια γενιά στην επόμενη. Τα ίδια χέρια, η ίδια φροντίδα, ο ίδιος σεβασμός στο πώς κάθεται ένα σπίτι στο τοπίο.",
    familyYears: "30+ χρόνια εμπειρίας",
    team: [
      { name: "Διονύσης Γαντζίας", role: "Πολιτικός Μηχανικός" },
      { name: "Σπύρος Γαντζίας", role: "Πολιτικός Μηχανικός · σπουδές Αρχιτεκτονικής" },
    ],
    teamSoon: "Σύντομα",
    servicesLabel: "Υπηρεσίες",
    services: [
      { title: "Αποκατάσταση", items: ["Αποτύπωση και έλεγχος παραδοσιακών κατοικιών", "Στατική ενίσχυση πέτρινων και καμαρωτών τοίχων", "Ασβεστοκονιάματα και παραδοσιακά επιχρίσματα", "Υγρασία, αποστράγγιση, επισκευή στέγης"] },
      { title: "Νέες κατοικίες", items: ["Μελέτη τοποθέτησης και όγκων στο οικόπεδο", "Στατική μελέτη και σχεδιασμός φέροντος", "Επίβλεψη κατασκευής", "Ενεργειακή μελέτη και θερμομόνωση"] },
      { title: "Μελέτες & άδειες", items: ["Οικοδομικές άδειες και τακτοποιήσεις", "Τοπογραφικά και αποτυπώσεις", "Εγκρίσεις αρχαιολογίας και δήμου", "Προϋπολογισμοί και τεύχη δημοπράτησης"] },
      { title: "Διαχείριση έργου", items: ["Επιλογή και συντονισμός συνεργείων", "Έλεγχος χρονοδιαγράμματος και κόστους", "Ποιοτικός έλεγχος σε κάθε στάδιο", "Φάκελος παράδοσης έργου"] },
    ],
    closing: "Το σπίτι σας στη Λέρο ξεκινά με μια συζήτηση.",
    contact: "Ξεκινήστε ένα έργο",
    location: "Λέρος · Δωδεκάνησα · Ελλάδα",
    emailLabel: "Email",
    phoneLabel: "Τηλέφωνο",
    findUsLabel: "Το γραφείο",
    openMap: "Άνοιγμα στους Χάρτες Google",
  },
} as const;

function Index() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState<string | null>(null);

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
          <a href="#top" className="font-display text-xl font-semibold tracking-[0.2em] text-hero-foreground">KATOIKIA</a>
          <nav className="hidden items-center gap-8 md:flex">
            {["projects", "office", "family", "services", "contact"].map((id, index) => (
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
        {menuOpen && <nav className="border-t border-hero-foreground/20 bg-primary px-5 py-6 md:hidden">{["projects", "office", "family", "services", "contact"].map((id, index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block py-3 text-sm uppercase text-primary-foreground">{t.nav[index]}</a>)}</nav>}
      </header>

      <section id="top" className="hero-scene relative flex min-h-[96svh] items-end overflow-hidden">
        <img src={hero.url} alt="Whitewashed traditional Leros house overlooking the Aegean Sea" width={1920} height={1280} className="hero-image absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-shade" />
        <div aria-hidden="true" className="hero-outline-word absolute inset-x-0 top-[24%] z-10 text-center font-display font-light">KATOIKIA</div>
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-32 md:px-10 md:pb-12">
          <p className="mb-6 text-xs font-medium uppercase text-hero-foreground/80">{t.eyebrow}</p>
          <h1 className="hero-title max-w-[13ch] font-display font-light leading-[0.85] text-hero-foreground">{t.hero}</h1>
          <div className="mt-12 flex items-end justify-end border-t border-hero-foreground/40 pt-5">
            <a href="#introduction" className="flex items-center gap-2 text-xs uppercase text-hero-foreground"><ArrowDown size={16} /> {t.scroll}</a>
          </div>
        </div>
      </section>

      <section id="introduction" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <p data-reveal className="reveal-text max-w-5xl font-display text-4xl font-light leading-tight md:text-7xl">{t.intro}</p>
      </section>

      <section id="meaning" className="border-y border-border bg-muted/40">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <p className="text-xs uppercase text-muted-foreground md:col-span-3">{t.meaningLabel}</p>
          <div className="md:col-span-8 md:col-start-5">
            <h2 className="font-display text-3xl font-light leading-tight md:text-5xl">{t.meaningTitle}</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{t.meaningBody}</p>
          </div>
        </div>
      </section>

      <section id="projects" className="py-28 md:py-44">
        <div className="mx-auto mb-12 flex max-w-[1600px] items-end justify-between px-5 md:px-10">
          <h2 className="font-display text-4xl font-light md:text-6xl">{t.projects}</h2><span className="text-xs text-muted-foreground">01—03</span>
        </div>
        <div className="project-grid mx-auto grid max-w-[1600px] gap-6 px-5 md:grid-cols-12 md:px-10">
          <Project image={courtyard.url} alt="Restored white Leros courtyard" title={t.projectNames[0]} meta={t.projectTypes[0]} cta={t.viewGallery} onOpen={() => setOpenProject(0)} className="md:col-span-7" width={1280} height={1600} />
          <Project image={door.url} alt="Blue arched door in a traditional house" title={t.projectNames[1]} meta={t.projectTypes[1]} cta={t.viewGallery} onOpen={() => setOpenProject(1)} className="md:col-span-5 md:pt-32" width={1280} height={1600} />
          <Project image={terrace.url} alt="Aegean terrace with blue shutters" title={t.projectNames[2]} meta={t.projectTypes[2]} cta={t.viewGallery} onOpen={() => setOpenProject(2)} className="md:col-span-9 md:col-start-3 md:pt-24" width={1600} height={1200} landscape />
        </div>
      </section>

      <section id="office" className="bg-primary py-24 text-primary-foreground md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:px-10">
          <p className="text-xs uppercase text-primary-foreground/60 md:col-span-3">02 / {t.officeLabel}</p>
          <div className="md:col-span-8 md:col-start-5">
            <h2 data-reveal className="reveal-text font-display text-4xl font-light leading-tight md:text-7xl">{t.officeTitle}</h2>
            <p className="mt-10 max-w-2xl text-base leading-8 text-primary-foreground/70 md:text-lg">{t.officeBody}</p>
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
            <ol className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {t.team.map((member) => (
                <li key={member.name} className="border border-border p-6">
                  <div className="flex aspect-[4/5] items-center justify-center bg-muted text-muted-foreground" aria-hidden="true">
                    <UserRound size={44} strokeWidth={1} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-light md:text-2xl">{member.name}</h3>
                  <p className="mt-2 text-xs uppercase text-muted-foreground">{member.role}</p>
                </li>
              ))}
              {[0, 1, 2, 3].map((slot) => (
                <li key={`slot-${slot}`} className="border border-dashed border-border p-6">
                  <div className="flex aspect-[4/5] items-center justify-center bg-muted/50 text-muted-foreground/60" aria-hidden="true">
                    <UserRound size={44} strokeWidth={1} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-light text-muted-foreground/70 md:text-2xl">—</h3>
                  <p className="mt-2 text-xs uppercase text-muted-foreground/60">{t.teamSoon}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="text-xs uppercase text-muted-foreground md:col-span-4">04 / {t.servicesLabel}</p>
          <Accordion type="single" collapsible className="border-y border-border md:col-span-8">
            {t.services.map((service, index) => (
              <AccordionItem key={service.title} value={service.title} className="border-b border-border last:border-b-0">
                <AccordionTrigger className="py-7 text-left hover:no-underline md:py-9">
                  <span className="flex w-full items-baseline justify-between gap-6 pr-3">
                    <span className="font-display text-2xl font-light md:text-4xl">{service.title}</span>
                    <span className="text-xs text-primary">0{index + 1}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="mb-6 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {service.items.map((item) => (
                      <li key={item} className="flex gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-primary" />{item}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="contact" className="relative min-h-[80svh] overflow-hidden">
        <img src={terrace.url} alt="Terrace overlooking the Leros coastline" width={1600} height={1200} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-shade" />
        <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-between px-5 py-16 text-hero-foreground md:px-10 md:py-20">
          <p className="text-xs uppercase text-hero-foreground/70">05 / {t.nav[4]}</p>
          <div>
            <h2 data-reveal className="reveal-text max-w-5xl font-display text-5xl font-light leading-[0.95] md:text-8xl">{t.closing}</h2>
            <a href={`mailto:${EMAIL}`} className="mt-10 inline-flex items-center gap-3 border-b border-hero-foreground pb-2 text-sm uppercase">{t.contact} <ArrowUpRight size={17} /></a>
            <dl className="mt-12 grid max-w-4xl gap-8 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase text-hero-foreground/60">{t.phoneLabel}</dt>
                <dd className="mt-2"><a href={`tel:${PHONE_TEL}`} className="border-b border-hero-foreground/40 pb-1 hover:border-hero-foreground">{PHONE_DISPLAY}</a></dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-hero-foreground/60">{t.emailLabel}</dt>
                <dd className="mt-2"><a href={`mailto:${EMAIL}`} className="border-b border-hero-foreground/40 pb-1 hover:border-hero-foreground">{EMAIL}</a></dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-hero-foreground/60">{t.findUsLabel}</dt>
                <dd className="mt-2"><a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-hero-foreground/40 pb-1 hover:border-hero-foreground">{t.openMap} <ArrowUpRight size={14} /></a></dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col justify-between gap-3 border-t border-hero-foreground/30 pt-5 text-xs text-hero-foreground/70 md:flex-row"><span>{t.location}</span><span>{EMAIL}</span><span>© 2026 Katoikia</span></div>
        </div>
      </section>

      <Dialog open={openProject !== null} onOpenChange={(open) => { if (!open) { setOpenProject(null); setZoomed(null); } }}>
        <DialogContent className="max-h-[92vh] max-w-[95vw] overflow-y-auto border-border bg-background p-6 md:max-w-6xl md:p-10">
          <DialogTitle className="font-display text-2xl font-light md:text-3xl">
            {openProject !== null ? t.projectNames[openProject] : ""}
          </DialogTitle>
          <DialogDescription className="text-xs uppercase text-muted-foreground">
            {openProject !== null ? `${t.projectTypes[openProject]} · ${t.galleryHint}` : ""}
          </DialogDescription>
          {openProject !== null && (
            <div className="mt-4 grid auto-rows-[110px] grid-cols-6 gap-3 md:auto-rows-[150px] md:gap-4">
              {(galleries[openProject] ?? []).map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setZoomed(src)}
                  className={`group relative overflow-hidden bg-muted ${collageTiles[index % collageTiles.length]}`}
                >
                  <img
                    src={src}
                    alt={`${t.projectNames[openProject]} — ${index + 1}`}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                    <Plus size={14} />
                  </span>
                </button>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={zoomed !== null} onOpenChange={(open) => !open && setZoomed(null)}>
        <DialogContent className="max-w-[96vw] border-none bg-background/95 p-2 md:max-w-6xl md:p-4">
          <DialogTitle className="sr-only">{openProject !== null ? t.projectNames[openProject] : ""}</DialogTitle>
          <DialogDescription className="sr-only">{t.galleryHint}</DialogDescription>
          {zoomed && <img src={zoomed} alt={openProject !== null ? t.projectNames[openProject] : ""} className="max-h-[86vh] w-full object-contain" />}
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
