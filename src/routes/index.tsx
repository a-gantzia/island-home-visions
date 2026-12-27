import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Building2, MapPin, Menu, Plus, Ruler, X } from "lucide-react";
import { useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { IslandHouse } from "@/components/brand/IslandHouse";
import { HouseMark, LogoLockup, Wordmark } from "@/components/brand/Logo";

import designDuskSmall from "../assets/design-dusk-800.webp";
import designDusk from "../assets/design-dusk.webp";
import designFacadeSmall from "../assets/design-facade-800.webp";
import designFacade from "../assets/design-facade.webp";
import designGardenSmall from "../assets/design-garden-800.webp";
import designGarden from "../assets/design-garden.webp";
import designHillsideSmall from "../assets/design-hillside-800.webp";
import designHillside from "../assets/design-hillside.webp";
import designPoolSmall from "../assets/design-pool-800.webp";
import designPool from "../assets/design-pool.webp";
import alindaSmall from "../assets/house-alinda-800.webp";
import alinda from "../assets/house-alinda.webp";
import blueShuttersSmall from "../assets/house-blue-shutters-800.webp";
import blueShutters from "../assets/house-blue-shutters.webp";
import pergolaSmall from "../assets/house-pergola-800.webp";
import pergola from "../assets/house-pergola.webp";
import temeniaSmall from "../assets/house-temenia-800.webp";
import temenia from "../assets/house-temenia.webp";
import castleSmall from "../assets/leros-castle-640.webp";
import castle from "../assets/leros-castle.webp";
import lane from "../assets/leros-lane.webp";
import stoneHouseSmall from "../assets/stone-house-tourkopigado-800.webp";
import stoneHouse from "../assets/stone-house-tourkopigado.webp";

// Each photo comes in a full size and an 800px copy for phones.
type Photo = { src: string; small: string };
const temeniaPhoto = { src: temenia, small: temeniaSmall };
const alindaPhoto = { src: alinda, small: alindaSmall };
const stoneHousePhoto = { src: stoneHouse, small: stoneHouseSmall };
const pergolaPhoto = { src: pergola, small: pergolaSmall };
const blueShuttersPhoto = { src: blueShutters, small: blueShuttersSmall };
const designs: Photo[] = [
  { src: designGarden, small: designGardenSmall },
  { src: designDusk, small: designDuskSmall },
  { src: designPool, small: designPoolSmall },
  { src: designHillside, small: designHillsideSmall },
  { src: designFacade, small: designFacadeSmall },
];
const galleries: Photo[][] = [
  [temeniaPhoto, pergolaPhoto, blueShuttersPhoto, alindaPhoto, stoneHousePhoto],
  [alindaPhoto, blueShuttersPhoto, pergolaPhoto, temeniaPhoto, stoneHousePhoto],
  designs,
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
const PHONES = [
  { key: "office", display: "+30 22470 28118", tel: "+302247028118" },
  { key: "mobile", display: "+30 698 413 0417", tel: "+306984130417" },
] as const;
const MAP_URL = "https://maps.app.goo.gl/mLjfRJeqDZSeVwCL9";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Katoikia | Civil Engineering & Architecture on Leros, Greece" },
      {
        name: "description",
        content:
          "Civil engineering and architecture office in Lakki, Leros, run by Dionysis Gantzias since 1995. Design, supervision and construction, renovations, legalisations, energy certificates and property valuations.",
      },
      {
        property: "og:title",
        content: "Katoikia | Civil Engineering & Architecture on Leros, Greece",
      },
      {
        property: "og:description",
        content:
          "Family office for civil engineering and architecture in Lakki, Leros, Greece, since 1995.",
      },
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
    eyebrow: "Katoikia · Leros, Greece",
    hero: "Engineering and architecture on Leros.",
    scroll: "About us",
    intro:
      "A family office in Lakki, Leros, doing both civil engineering and architecture since 1995.",
    projects: "Our work",
    projectNames: ["House in Temenia", "House in Alinda", "3D designs"],
    projectTypes: ["Two storeys · 144 m²", "Two storeys", "Before construction"],
    viewGallery: "More photos",
    galleryHint: "Tap a photo to see it larger.",
    meaningLabel: "The word",
    meaningTitle: "What is a katoikia?",
    meaningBody:
      "Katoikia (κατοικιά) is what people on Leros call the small traditional house. It has thick whitewashed walls and usually one vaulted room, which grew a little with each generation. Next to it is a courtyard for shade and water. The openings go where they catch the wind, not the view. The office is named after it.",
    figures: [
      { label: "Since", value: "1995" },
      { label: "Islands", value: "3" },
      { label: "Areas of work", value: "7" },
    ],
    officeLabel: "The office",
    officeTitle: "Our office in Lakki.",
    officeBody:
      "The office is in Lakki and belongs to Dionysis Gantzias, a civil engineer who graduated from the Aristotle University of Thessaloniki. He has worked on Leros since 1995, mostly on building projects. The office handles both the engineering and the architectural design. He is also a public works contractor, an energy inspector and a property valuer. Being reliable and doing good work is what has kept us going all these years.",
    familyLabel: "The family",
    familyTitle: "A family office, on Leros for more than 30 years.",
    familyBody:
      "The office has passed from one generation of the family to the next. These are the people who work here now.",
    familyYears: "30+ years of experience",
    team: [
      { name: "Dionysis Gantzias", role: "Civil Engineer, AUTh" },
      { name: "Spyros Gantzias", role: "Civil Engineer" },
      { name: "Giorgos Nikiforos", role: "" },
      { name: "Giannis Ilias", role: "" },
      { name: "Christos Gkamplias", role: "" },
    ],
    servicesLabel: "What we do",
    servicesTitle: "What we take on.",
    servicesIntro:
      "Every building has to fit its plot, and most plots on the island slope. A wrong design can end up ugly or far more expensive than it should be.",
    services: [
      {
        title: "Design, supervision & construction",
        body: "We design, supervise and build houses, shops and larger building groups. Before work starts, we show you the building in a 3D photorealistic image.",
        items: [
          "Architectural design and interior layout",
          "Energy design: orientation, the position of openings and the choice of materials",
          "Structural design under the Greek seismic code",
          "The permit file, handled until the building permit is issued",
          "Supervision of all the work on site",
          "Construction by contract, for the whole building or in stages, with a written agreement on size, materials and budget",
          "Operating licences for shops, cafés and restaurants, with the fire safety certificate",
        ],
      },
      {
        title: "Renovations, restorations & outdoor spaces",
        body: "Restoration of old buildings, renovations and extensions of existing homes, and the work around the house: retaining walls, paths, parking and courtyards.",
        items: [
          "Restoration of old and traditional stone houses",
          "Renovations and extensions of existing homes",
          "New interior layouts",
          "Revisions of building permits",
          "Earthworks and retaining walls in stone or concrete",
          "Paths, parking, pergolas, kiosks and garden courtyards",
        ],
      },
      {
        title: "Legalisations & engineer's certificates",
        body: "An engineer's certificate is needed for every property transfer. We issue them, and have already legalised a large number of buildings with unauthorised parts on Leros.",
        items: [
          "Engineer's certificates for sales and transfers",
          "Legalisation files for unauthorised constructions (τακτοποίηση αυθαιρέτων)",
          "Electronic building ID (ηλεκτρονική ταυτότητα κτιρίου)",
        ],
      },
      {
        title: "Energy certificates",
        body: "We issue the energy performance certificates needed to sell or rent, with recommendations for upgrading the building and the cost of each job. We have inspected buildings on Leros, Lipsi and Patmos.",
        items: [
          "Energy inspection and certificate for a sale or rental",
          "Advice on improvements: roof insulation, new windows, wall insulation, solar water heaters, heat pumps and photovoltaics",
          "Documents usually needed: floor plans, topographic plan, building permit or legalisation, boiler service sheet",
        ],
      },
      {
        title: "Structural checks & surveys",
        body: "We check whether existing buildings are structurally sound and carry out topographic surveys.",
        items: [
          "Structural adequacy checks of existing buildings",
          "Studies for adding a floor or an extension",
          "Topographic surveys and plot boundaries",
          "Measured drawings of existing buildings",
          "Surveys for Land Registry (Κτηματολόγιο) corrections",
        ],
      },
      {
        title: "Valuations & costings",
        body: "Valuations of houses, plots, business premises and hotels at current market prices. With a detailed budget and measurements, you know the final cost of a project from the start.",
        items: [
          "Valuations for information, court cases and investment decisions",
          "Detailed budgets and quantity measurements, before or after construction",
          "Technical advice on special cases and expert reports",
        ],
      },
      {
        title: "Property sales",
        body: "The office also handles the sale of houses and plots on Leros. We check the title deeds and, if you want, get a buildability certificate from the Leros building office.",
        items: [
          "Houses by the sea or elsewhere on the island",
          "Plots by the sea or elsewhere on the island",
          "Title deed checks and buildability certificates",
        ],
      },
    ],
    partnersTitle: "One point of contact",
    partnersBody:
      "We work with local lawyers and notaries on the legal side, and on site with the best crews on the island. We buy materials mainly from local suppliers, to support the island's economy, unless you want them from elsewhere. You only need to deal with us.",
    lerosLabel: "Leros",
    lerosTitle: "Our island.",
    lerosBody:
      "We have lived and worked on Leros since 1995. We love its quiet and the sea, which you can see from almost anywhere on the island. Every job we do stays here, next to our own homes, so we build each one as if it were our own.",
    lerosCastleAlt: "The castle above Platanos on Leros at dusk",
    lerosLaneAlt: "A whitewashed lane on Leros with yellow flower pots",
    photoCredits: "Castle photo:",
    closing: "Whatever your case, ask us.",
    contact: "Send us an email",
    location: "Lakki, Leros, Dodecanese, Greece",
    emailLabel: "Email",
    phoneLabel: "Phone",
    phoneKinds: { office: "Office", mobile: "Mobile" },
    findUsLabel: "Find the office",
    openMap: "Open in Google Maps",
  },
  el: {
    nav: ["Έργα", "Γραφείο", "Οικογένεια", "Υπηρεσίες", "Επικοινωνία"],
    eyebrow: "Katoikia · Λέρος",
    hero: "Μηχανική και αρχιτεκτονική στη Λέρο.",
    scroll: "Σχετικά με εμάς",
    intro:
      "Οικογενειακό γραφείο πολιτικής μηχανικής και αρχιτεκτονικής στο Λακκί της Λέρου, από το 1995.",
    projects: "Έργα μας",
    projectNames: ["Κατοικία στα Τεμένια", "Κατοικία στα Άλιντα", "Τρισδιάστατες μελέτες"],
    projectTypes: ["Διώροφη · 144 τ.μ.", "Διώροφη", "Πριν από την κατασκευή"],
    viewGallery: "Περισσότερες φωτογραφίες",
    galleryHint: "Πατήστε μια φωτογραφία για να τη δείτε μεγαλύτερη.",
    meaningLabel: "Η λέξη",
    meaningTitle: "Τι είναι η κατοικιά;",
    meaningBody:
      "Κατοικιά λένε στη Λέρο το μικρό παραδοσιακό σπίτι. Έχει χοντρούς ασβεστωμένους τοίχους και συνήθως ένα καμαρωτό δωμάτιο, που μεγάλωνε λίγο με κάθε γενιά. Δίπλα έχει αυλή για σκιά και νερό. Τα ανοίγματα μπαίνουν εκεί που πιάνουν τον αέρα, όχι τη θέα. Από αυτό το σπίτι πήρε το όνομά του το γραφείο.",
    figures: [
      { label: "Από το", value: "1995" },
      { label: "Νησιά", value: "3" },
      { label: "Τομείς εργασιών", value: "7" },
    ],
    officeLabel: "Το γραφείο",
    officeTitle: "Το γραφείο μας στο Λακκί.",
    officeBody:
      "Το γραφείο μας βρίσκεται στο Λακκί και ανήκει στον Διονύση Γαντζία, διπλωματούχο πολιτικό μηχανικό του Α.Π.Θ. Δραστηριοποιείται στη Λέρο από το 1995, με κύρια ενασχόληση τα οικοδομικά έργα. Το γραφείο αναλαμβάνει τόσο τη στατική όσο και την αρχιτεκτονική μελέτη. Είναι επίσης εργολήπτης δημοσίων έργων, ενεργειακός επιθεωρητής και εκτιμητής ακινήτων. Η συνέπεια και η ποιότητα της δουλειάς μας είναι αυτά που μας ανέδειξαν όλα τα χρόνια.",
    familyLabel: "Η οικογένεια",
    familyTitle: "Οικογενειακό γραφείο, στη Λέρο εδώ και πάνω από 30 χρόνια.",
    familyBody:
      "Το γραφείο πέρασε από τη μια γενιά της οικογένειας στην επόμενη. Αυτοί είναι οι άνθρωποι που δουλεύουν εδώ σήμερα.",
    familyYears: "30+ χρόνια εμπειρίας",
    team: [
      { name: "Διονύσης Γαντζίας", role: "Πολιτικός Μηχανικός Α.Π.Θ." },
      { name: "Σπύρος Γαντζίας", role: "Πολιτικός Μηχανικός" },
      { name: "Γιώργος Νικηφόρος", role: "" },
      { name: "Γιάννης Ηλίας", role: "" },
      { name: "Χρήστος Γκαμπλιάς", role: "" },
    ],
    servicesLabel: "Υπηρεσίες",
    servicesTitle: "Τι αναλαμβάνουμε.",
    servicesIntro:
      "Θυμηθείτε ότι κάθε οικοδομή πρέπει να προσαρμόζεται στο οικόπεδό της, και τα περισσότερα οικόπεδα στο νησί μας είναι επικλινή. Ένας λάθος σχεδιασμός μπορεί να οδηγήσει σε αντιαισθητικές ή ασύμφορες λύσεις.",
    services: [
      {
        title: "Μελέτη, επίβλεψη & κατασκευή",
        body: "Αναλαμβάνουμε τη μελέτη, την επίβλεψη και την κατασκευή κατοικιών, καταστημάτων και κτιριακών συγκροτημάτων. Πριν ξεκινήσει η κατασκευή, σας παρουσιάζουμε την οικοδομή σε τρισδιάστατη φωτορεαλιστική απεικόνιση.",
        items: [
          "Αρχιτεκτονική μορφή και διαρρύθμιση των εσωτερικών χώρων",
          "Ενεργειακός σχεδιασμός: προσανατολισμός, θέση των ανοιγμάτων, επιλογή υλικών",
          "Στατική μελέτη σύμφωνα με τον Αντισεισμικό Κανονισμό",
          "Σύνταξη φακέλου και διεκπεραίωση μέχρι την έκδοση της άδειας δόμησης",
          "Επίβλεψη όλων των εργασιών",
          "Κατασκευή εργολαβικά, ολόκληρη ή τμηματικά, με ιδιωτικό συμφωνητικό για επιφάνεια, υλικά και προϋπολογισμό",
          "Άδειες λειτουργίας καταστημάτων και χώρων συνάθροισης κοινού, με πιστοποιητικό πυρασφάλειας",
        ],
      },
      {
        title: "Ανακαινίσεις, αναπαλαιώσεις & εξωτερικοί χώροι",
        body: "Αναπαλαιώσεις παλιών κτιρίων, ανακαινίσεις και επεκτάσεις υπαρχόντων κατοικιών, και οι εργασίες γύρω από το σπίτι: τοίχοι αντιστήριξης, διάδρομοι, πάρκινγκ, αυλές.",
        items: [
          "Αναπαλαιώσεις παλιών και παραδοσιακών πέτρινων σπιτιών",
          "Ανακαινίσεις και επεκτάσεις κατοικιών",
          "Διαρρυθμίσεις εσωτερικών χώρων",
          "Αναθεωρήσεις οικοδομικών αδειών",
          "Χωματουργικά και τοίχοι αντιστήριξης, πέτρινοι ή από μπετόν",
          "Διάδρομοι, πάρκινγκ, πέργκολες, κιόσκια και διαμόρφωση αυλών",
        ],
      },
      {
        title: "Τακτοποιήσεις αυθαιρέτων & βεβαιώσεις μηχανικού",
        body: "Η βεβαίωση μηχανικού είναι απαραίτητη σε κάθε μεταβίβαση ακινήτου. Τις εκδίδουμε, και έχουμε ήδη τακτοποιήσει μεγάλο αριθμό οικοδομών με αυθαίρετα τμήματα στη Λέρο.",
        items: [
          "Βεβαιώσεις μηχανικού για μεταβιβάσεις",
          "Φάκελοι τακτοποίησης αυθαιρέτων",
          "Ηλεκτρονική ταυτότητα κτιρίου",
        ],
      },
      {
        title: "Ενεργειακά πιστοποιητικά",
        body: "Εκδίδουμε τα πιστοποιητικά ενεργειακής απόδοσης που χρειάζονται για πώληση ή ενοικίαση, με συστάσεις για την αναβάθμιση του κτιρίου και το κόστος κάθε εργασίας. Έχουμε επιθεωρήσει κτίρια σε Λέρο, Λειψούς και Πάτμο.",
        items: [
          "Ενεργειακή επιθεώρηση και ΠΕΑ για πώληση ή ενοικίαση",
          "Συστάσεις αναβάθμισης: μόνωση δώματος, νέα κουφώματα, θερμομόνωση τοίχων, ηλιακοί θερμοσίφωνες, αντλίες θερμότητας, φωτοβολταϊκά",
          "Δικαιολογητικά που συνήθως χρειάζονται: κατόψεις, τοπογραφικό, οικοδομική άδεια ή τακτοποίηση, φύλλο συντήρησης λέβητα",
        ],
      },
      {
        title: "Στατικός έλεγχος & τοπογραφικά",
        body: "Ελέγχουμε τη στατική επάρκεια υπαρχόντων κτισμάτων και κάνουμε τοπογραφικές μετρήσεις.",
        items: [
          "Έλεγχος στατικής επάρκειας κτισμάτων",
          "Μελέτες για προσθήκη ορόφου ή επέκταση",
          "Τοπογραφικά διαγράμματα και όρια οικοπέδων",
          "Αποτυπώσεις υφιστάμενων κτιρίων",
          "Τοπογραφικά για διορθώσεις στο Κτηματολόγιο",
        ],
      },
      {
        title: "Εκτιμήσεις & κοστολογήσεις",
        body: "Εκτιμήσεις κατοικιών, οικοπέδων, επαγγελματικών χώρων και ξενοδοχείων, με βάση τις τρέχουσες αγοραίες αξίες. Με την επιμέτρηση και τον αναλυτικό προϋπολογισμό ξέρετε από την αρχή το τελικό κόστος του έργου.",
        items: [
          "Εκτιμήσεις για ενημέρωση, δικαστικές διαφορές και επενδύσεις",
          "Προϋπολογισμοί και επιμετρήσεις, πριν ή μετά την κατασκευή",
          "Τεχνικές συμβουλές σε ειδικά θέματα και πραγματογνωμοσύνες",
        ],
      },
      {
        title: "Αγοραπωλησίες ακινήτων",
        body: "Το γραφείο μας δραστηριοποιείται και στις αγοραπωλησίες κατοικιών και οικοπέδων στη Λέρο. Ελέγχουμε τους τίτλους ιδιοκτησίας και, αν θέλετε, φροντίζουμε για τη βεβαίωση οικοδομησιμότητας από την Υπηρεσία Δόμησης.",
        items: [
          "Κατοικίες παραθαλάσσιες ή σε άλλες περιοχές του νησιού",
          "Οικόπεδα παραθαλάσσια ή σε άλλες περιοχές του νησιού",
          "Έλεγχος τίτλων ιδιοκτησίας και βεβαιώσεις οικοδομησιμότητας",
        ],
      },
    ],
    partnersTitle: "Ένας συνομιλητής για όλο το έργο",
    partnersBody:
      "Για τα νομικά συνεργαζόμαστε με τοπικούς δικηγόρους και συμβολαιογράφους, και στο εργοτάξιο με τα καλύτερα συνεργεία του νησιού μας. Τα υλικά τα προμηθευόμαστε κυρίως από την τοπική αγορά, για να στηρίζουμε την οικονομία της Λέρου, εκτός αν προτιμάτε κάτι από αλλού. Εσείς μιλάτε μόνο με εμάς.",
    lerosLabel: "Η Λέρος",
    lerosTitle: "Το νησί μας.",
    lerosBody:
      "Ζούμε και δουλεύουμε στη Λέρο από το 1995. Αγαπάμε την ησυχία της και τη θάλασσα, που τη βλέπεις σχεδόν από παντού. Κάθε έργο που κάνουμε μένει εδώ, δίπλα στα δικά μας σπίτια, γι' αυτό το φτιάχνουμε σαν να ήταν δικό μας.",
    lerosCastleAlt: "Το κάστρο πάνω από τον Πλάτανο της Λέρου το σούρουπο",
    lerosLaneAlt: "Ασβεστωμένο σοκάκι στη Λέρο με κίτρινες γλάστρες",
    photoCredits: "Φωτογραφία του κάστρου:",
    closing: "Για κάθε περίπτωση, συμβουλευτείτε μας.",
    contact: "Στείλτε μας email",
    location: "Λακκί, Λέρος, Δωδεκάνησα",
    emailLabel: "Email",
    phoneLabel: "Τηλέφωνο",
    phoneKinds: { office: "Γραφείο", mobile: "Κινητό" },
    findUsLabel: "Πού θα μας βρείτε",
    openMap: "Άνοιγμα στους Χάρτες Google",
  },
} as const;

function Index() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState<string | null>(null);

  const t = copy[language];

  const setLang = (next: Language) => {
    setLanguage(next);
    document.documentElement.lang = next;
  };

  return (
    <main className="overflow-clip bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-hero-foreground/20 bg-hero-overlay backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            aria-label="Katoikia"
            className="flex items-center gap-3 text-hero-foreground"
          >
            <HouseMark className="h-6 w-auto md:h-7" strokeWidth={20} />
            <Wordmark className="h-[18px] w-auto md:h-5" strokeWidth={8} />
          </a>
          <nav className="hidden items-center gap-6 md:flex lg:gap-8">
            {["projects", "office", "family", "services", "contact"].map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-xs font-medium uppercase tracking-[0.1em] text-hero-foreground/80 transition-colors hover:text-hero-foreground"
              >
                {t.nav[index]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex items-center text-[11px] font-semibold text-hero-foreground">
              <button
                aria-pressed={language === "el"}
                onClick={() => setLang("el")}
                className={`px-2 py-1 ${language === "el" ? "opacity-100" : "opacity-50"}`}
              >
                ΕΛ
              </button>
              <span className="opacity-40">/</span>
              <button
                aria-pressed={language === "en"}
                onClick={() => setLang("en")}
                className={`px-2 py-1 ${language === "en" ? "opacity-100" : "opacity-50"}`}
              >
                EN
              </button>
            </div>
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-hero-foreground md:hidden"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-hero-foreground/20 bg-primary px-5 py-6 md:hidden">
            {["projects", "office", "family", "services", "contact"].map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm uppercase text-primary-foreground"
              >
                {t.nav[index]}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section
        id="top"
        className="hero-scene relative flex min-h-[96svh] items-end overflow-hidden"
      >
        <img
          src={stoneHouse}
          srcSet={`${stoneHouseSmall} 800w, ${stoneHouse} 1600w`}
          sizes="100vw"
          alt="Stone house with a blue pergola in Tourkopigado, Leros"
          width={1600}
          height={1323}
          className="hero-image absolute inset-0 h-full w-full object-cover object-[60%_50%]"
        />
        <div className="absolute inset-0 bg-hero-shade" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-32 md:px-10 md:pb-12">
          <h1 className="hero-title max-w-[16ch] font-display leading-[1.02] text-hero-foreground">
            {t.hero}
          </h1>
          <div className="mt-12 flex items-end justify-between gap-6 border-t border-hero-foreground/40 pt-5">
            <p className="text-xs font-medium uppercase text-hero-foreground/85">{t.eyebrow}</p>
            <a
              href="#introduction"
              className="flex shrink-0 items-center gap-2 text-xs uppercase text-hero-foreground"
            >
              <ArrowDown size={16} /> {t.scroll}
            </a>
          </div>
        </div>
      </section>

      <section
        id="introduction"
        className="relative mx-auto max-w-[1600px] overflow-hidden px-5 py-24 md:px-10 md:py-40"
      >
        <div className="relative grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="max-w-4xl font-display text-3xl leading-[1.18] md:text-5xl lg:text-6xl">
              {t.intro}
            </p>
            <dl className="mt-12 grid grid-cols-3 divide-x divide-border border-y border-border py-8 md:mt-16">
              {t.figures.map((figure, index) => {
                const Icon = [Building2, MapPin, Ruler][index] ?? Building2;
                return (
                  <div key={figure.label} className="flex flex-col items-center px-2 text-center">
                    <Icon size={22} strokeWidth={1.5} className="text-primary" aria-hidden="true" />
                    <dt className="mt-3 text-[10px] uppercase tracking-wide text-muted-foreground md:text-xs">
                      {figure.label}
                    </dt>
                    <dd className="mt-1 font-display text-3xl text-primary md:text-5xl">
                      {figure.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
          <IslandHouse className="mx-auto w-full max-w-md md:col-span-5 md:max-w-none" />
        </div>
      </section>

      <section id="projects" className="py-28 md:py-44">
        <div className="mx-auto mb-12 flex max-w-[1600px] items-end justify-between px-5 md:px-10">
          <h2 className="font-display text-4xl md:text-6xl">{t.projects}</h2>
        </div>
        <div className="project-grid mx-auto grid max-w-[1600px] gap-6 px-5 md:grid-cols-12 md:px-10">
          <Project
            image={temenia}
            small={temeniaSmall}
            alt="Two-storey whitewashed house with a pergola in Temenia, Leros"
            title={t.projectNames[0]}
            meta={t.projectTypes[0]}
            cta={t.viewGallery}
            onOpen={() => setOpenProject(0)}
            className="md:col-span-7"
            width={1280}
            height={1600}
          />
          <Project
            image={alinda}
            small={alindaSmall}
            alt="Two-storey house with a stone arch in Alinda, Leros"
            title={t.projectNames[1]}
            meta={t.projectTypes[1]}
            cta={t.viewGallery}
            onOpen={() => setOpenProject(1)}
            className="md:col-span-5 md:pt-32"
            width={1280}
            height={1600}
          />
          <Project
            image={designGarden}
            small={designGardenSmall}
            alt="3D design of a house with a garden, made before construction"
            title={t.projectNames[2]}
            meta={t.projectTypes[2]}
            cta={t.viewGallery}
            onOpen={() => setOpenProject(2)}
            className="md:col-span-9 md:col-start-3 md:pt-24"
            width={1600}
            height={900}
            landscape
          />
        </div>
      </section>

      <section id="office" className="bg-primary py-24 text-primary-foreground md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:px-10">
          <p className="text-xs uppercase text-primary-foreground/60 md:col-span-3">
            {t.officeLabel}
          </p>
          <div className="md:col-span-8 md:col-start-5">
            <h2 className="max-w-[18ch] font-display text-4xl leading-[1.08] md:text-6xl">
              {t.officeTitle}
            </h2>
            <p className="mt-10 max-w-2xl text-base leading-8 text-primary-foreground/70 md:text-lg">
              {t.officeBody}
            </p>
          </div>
        </div>
      </section>

      <section id="family" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="text-xs uppercase text-muted-foreground">{t.familyLabel}</p>
            <p className="mt-6 font-display text-2xl text-primary md:text-3xl">{t.familyYears}</p>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <h2 className="max-w-[20ch] font-display text-4xl leading-[1.08] md:text-5xl">
              {t.familyTitle}
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {t.familyBody}
            </p>
            <ul className="mt-14 border-t border-border">
              {t.team.map((member) => (
                <li
                  key={member.name}
                  className="flex flex-col gap-2 border-b border-border py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <h3 className="font-display text-2xl md:text-3xl">{member.name}</h3>
                  {member.role && (
                    <p className="text-xs uppercase text-muted-foreground">{member.role}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="text-xs uppercase text-muted-foreground md:col-span-4">{t.servicesLabel}</p>
          <div className="md:col-span-8">
            <h2 className="max-w-[20ch] font-display text-4xl leading-[1.08] md:text-5xl">
              {t.servicesTitle}
            </h2>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              {t.servicesIntro}
            </p>
            <Accordion type="single" collapsible className="mt-12 border-y border-border md:mt-16">
              {t.services.map((service) => (
                <AccordionItem
                  key={service.title}
                  value={service.title}
                  className="border-b border-border last:border-b-0"
                >
                  <AccordionTrigger className="py-7 text-left hover:no-underline md:py-9">
                    <span className="font-display text-2xl md:text-4xl">{service.title}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="mb-5 max-w-3xl text-sm leading-relaxed md:text-base">
                      {service.body}
                    </p>
                    <ul className="mb-6 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {service.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-px w-4 shrink-0 bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-12 border-l-2 border-primary pl-6 md:mt-16">
              <h3 className="font-display text-2xl md:text-3xl">{t.partnersTitle}</h3>
              <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                {t.partnersBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="leros" className="bg-muted/40">
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-5">
            <p className="text-xs uppercase text-muted-foreground">{t.lerosLabel}</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.08] md:text-6xl">
              {t.lerosTitle}
            </h2>
            <p className="mt-6 max-w-[48ch] text-base leading-8 text-muted-foreground md:text-lg">
              {t.lerosBody}
            </p>
          </div>
          <div className="grid grid-cols-5 gap-3 md:col-span-7">
            <img
              src={castle}
              srcSet={`${castleSmall} 640w, ${castle} 1015w`}
              sizes="(min-width: 768px) 35vw, 60vw"
              alt={t.lerosCastleAlt}
              width={1015}
              height={675}
              loading="lazy"
              className="col-span-3 aspect-[3/4] h-full w-full object-cover"
            />
            <img
              src={lane}
              alt={t.lerosLaneAlt}
              width={459}
              height={601}
              loading="lazy"
              className="col-span-2 aspect-[3/4] h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="meaning" className="border-b border-border">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <p className="text-xs uppercase text-muted-foreground md:col-span-3">{t.meaningLabel}</p>
          <div className="md:col-span-8 md:col-start-5">
            <h2 className="font-display text-3xl leading-tight md:text-5xl">{t.meaningTitle}</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {t.meaningBody}
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="relative min-h-[80svh] overflow-hidden">
        <img
          src={pergola}
          srcSet={`${pergolaSmall} 800w, ${pergola} 1600w`}
          sizes="100vw"
          alt="Whitewashed house with a reed pergola on Leros"
          width={1600}
          height={1200}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-shade" />
        <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-between px-5 py-16 text-hero-foreground md:px-10 md:py-20">
          <p className="text-xs uppercase text-hero-foreground/70">{t.nav[4]}</p>
          <div>
            <h2 className="max-w-[16ch] font-display text-4xl leading-[1.02] md:text-7xl">
              {t.closing}
            </h2>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-10 inline-flex items-center gap-3 border-b border-hero-foreground pb-2 text-sm uppercase"
            >
              {t.contact} <ArrowUpRight size={17} />
            </a>
            <dl className="mt-12 grid max-w-4xl gap-8 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase text-hero-foreground/60">{t.phoneLabel}</dt>
                {PHONES.map((phone, index) => (
                  <dd key={phone.key} className={index === 0 ? "mt-2" : "mt-3"}>
                    <a
                      href={`tel:${phone.tel}`}
                      className="border-b border-hero-foreground/40 pb-1 hover:border-hero-foreground"
                    >
                      {phone.display}
                    </a>
                    <span className="ml-2 text-xs text-hero-foreground/60">
                      {t.phoneKinds[phone.key]}
                    </span>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="text-xs uppercase text-hero-foreground/60">{t.emailLabel}</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="border-b border-hero-foreground/40 pb-1 hover:border-hero-foreground"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-hero-foreground/60">{t.findUsLabel}</dt>
                <dd className="mt-2">
                  <a
                    href={MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-b border-hero-foreground/40 pb-1 hover:border-hero-foreground"
                  >
                    {t.openMap} <ArrowUpRight size={14} />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="mt-16 border-t border-hero-foreground/30 pt-10">
            <LogoLockup className="text-[13px] text-hero-foreground md:text-[15px]" />
            <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-hero-foreground/70 md:flex-row">
              <span>{t.location}</span>
              <span>{EMAIL}</span>
              <span>© 2026 Katoikia</span>
            </div>
            <p className="mt-4 text-[11px] text-hero-foreground/50">
              {t.photoCredits}{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:KastroPanteliouPlatanos-1.Leros.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Vassilis Terzopoulos
              </a>{" "}
              (Wikimedia Commons, CC BY-SA 4.0)
            </p>
          </div>
        </div>
      </section>

      <Dialog
        open={openProject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setOpenProject(null);
            setZoomed(null);
          }
        }}
      >
        <DialogContent className="max-h-[92vh] max-w-[95vw] overflow-y-auto border-border bg-background p-6 md:max-w-6xl md:p-10">
          <DialogTitle className="font-display text-2xl md:text-3xl">
            {openProject !== null ? t.projectNames[openProject] : ""}
          </DialogTitle>
          <DialogDescription className="text-xs uppercase text-muted-foreground">
            {openProject !== null ? `${t.projectTypes[openProject]} · ${t.galleryHint}` : ""}
          </DialogDescription>
          {openProject !== null && (
            <div className="mt-4 grid auto-rows-[110px] grid-cols-6 gap-3 md:auto-rows-[150px] md:gap-4">
              {(galleries[openProject] ?? []).map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setZoomed(photo.src)}
                  className={`group relative overflow-hidden bg-muted ${collageTiles[index % collageTiles.length]}`}
                >
                  <img
                    src={photo.small}
                    alt={`${t.projectNames[openProject]} (${index + 1})`}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span
                    className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  >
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
          <DialogTitle className="sr-only">
            {openProject !== null ? t.projectNames[openProject] : ""}
          </DialogTitle>
          <DialogDescription className="sr-only">{t.galleryHint}</DialogDescription>
          {zoomed && (
            <img
              src={zoomed}
              alt={openProject !== null ? t.projectNames[openProject] : ""}
              className="max-h-[86vh] w-full object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

function Project({
  image,
  small,
  alt,
  title,
  meta,
  cta,
  onOpen,
  className,
  width,
  height,
  landscape = false,
}: {
  image: string;
  small: string;
  alt: string;
  title: string;
  meta: string;
  cta: string;
  onOpen: () => void;
  className: string;
  width: number;
  height: number;
  landscape?: boolean;
}) {
  return (
    <article className={className}>
      <button type="button" onClick={onOpen} className="group block w-full text-left">
        <div
          className={`overflow-hidden ${landscape ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/5]"}`}
        >
          <img
            src={image}
            srcSet={`${small} 800w, ${image} 1600w`}
            sizes={landscape ? "(min-width: 768px) 75vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl md:text-3xl">{title}</h3>
            <span className="mt-2 inline-flex items-center gap-2 text-[11px] uppercase text-primary opacity-70 transition-opacity group-hover:opacity-100">
              {cta} <ArrowUpRight size={14} />
            </span>
          </div>
          <p className="pt-2 text-right text-[10px] uppercase text-muted-foreground">{meta}</p>
        </div>
      </button>
    </article>
  );
}
