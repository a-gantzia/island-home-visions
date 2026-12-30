import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  House,
  MapPin,
  Menu,
  Plus,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { startMotion } from "../lib/motion";
import { pageMeta, SITE } from "../lib/seo";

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
import hero from "../assets/katoikia-hero.jpg";
import designBlueFront from "../assets/design-blue-front-800.webp";
import designBlueSide from "../assets/design-blue-side-800.webp";
import designPoolHouse from "../assets/design-pool-house-800.webp";
import stoneGarden from "../assets/house-stone-garden-800.webp";
import katoikiaBougainvilleaSmall from "../assets/katoikia-bougainvillea-small.webp";
import katoikiaBougainvillea from "../assets/katoikia-bougainvillea.webp";
import katoikiaOldHouseSmall from "../assets/katoikia-old-house-small.webp";
import katoikiaOldHouse from "../assets/katoikia-old-house.webp";
import katoikiaVineSmall from "../assets/katoikia-vine-small.webp";
import katoikiaVine from "../assets/katoikia-vine.webp";
import castleViewSmall from "../assets/leros-castle-view-small.webp";
import castleView from "../assets/leros-castle-view.webp";
import archesSmall from "../assets/house-arches-800.webp";
import arches from "../assets/house-arches.webp";
import bougainvilleaHouseSmall from "../assets/house-bougainvillea-800.webp";
import bougainvilleaHouse from "../assets/house-bougainvillea.webp";
import pairSmall from "../assets/houses-pair-800.webp";
import pair from "../assets/houses-pair.webp";
import alindaSmall from "../assets/house-alinda-800.webp";
import alinda from "../assets/house-alinda.webp";
import blueShuttersSmall from "../assets/house-blue-shutters-800.webp";
import blueShutters from "../assets/house-blue-shutters.webp";
import pergolaSmall from "../assets/house-pergola-800.webp";
import pergola from "../assets/house-pergola.webp";
import temeniaSmall from "../assets/house-temenia-800.webp";
import temenia from "../assets/house-temenia.webp";
import harbourSmall from "../assets/leros-harbour-600.webp";
import harbour from "../assets/leros-harbour.webp";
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
const stoneGardenPhoto = { src: stoneGarden, small: stoneGarden };
const archesPhoto = { src: arches, small: archesSmall };
const pairPhoto = { src: pair, small: pairSmall };
const bougainvilleaHousePhoto = { src: bougainvilleaHouse, small: bougainvilleaHouseSmall };
const builtWork: Photo[] = [
  temeniaPhoto,
  alindaPhoto,
  stoneHousePhoto,
  archesPhoto,
  pairPhoto,
  bougainvilleaHousePhoto,
  stoneGardenPhoto,
  pergolaPhoto,
  blueShuttersPhoto,
];
const startWith = (first: Photo) => [first, ...builtWork.filter((photo) => photo !== first)];
const galleries: Photo[][] = [
  startWith(temeniaPhoto),
  startWith(alindaPhoto),
  [
    ...designs,
    { src: designBlueFront, small: designBlueFront },
    { src: designBlueSide, small: designBlueSide },
    { src: designPoolHouse, small: designPoolHouse },
  ],
  [
    { src: castleView, small: castleViewSmall },
    { src: harbour, small: harbourSmall },
  ],
  [
    { src: katoikiaOldHouse, small: katoikiaOldHouseSmall },
    { src: katoikiaVine, small: katoikiaVineSmall },
    { src: katoikiaBougainvillea, small: katoikiaBougainvilleaSmall },
  ],
  startWith(stoneHousePhoto),
  startWith(archesPhoto),
  startWith(pairPhoto),
];
// The six cards under Our work, each with the gallery it opens.
const workCards = [
  { photo: temeniaPhoto, gallery: 0 },
  { photo: alindaPhoto, gallery: 1 },
  { photo: stoneHousePhoto, gallery: 5 },
  { photo: archesPhoto, gallery: 6 },
  { photo: pairPhoto, gallery: 7 },
  { photo: { src: designGarden, small: designGardenSmall }, gallery: 2 },
];

// Collage tiles: rectangles of varying size, arranged over a 6-column grid.
const collageTiles = [
  "col-span-6 row-span-2 md:col-span-4",
  "col-span-3 md:col-span-2",
  "col-span-3 md:col-span-2",
  "col-span-3 md:col-span-2 md:row-span-2",
  "col-span-3 md:col-span-4",
];

const navIds = ["introduction", "projects", "office", "services", "leros", "contact"];

const EMAIL = "office@katoikia.com.gr";
const PHONES = [
  { key: "office", display: "+30 22470 28118", tel: "+302247028118" },
  { key: "mobile", display: "+30 698 413 0417", tel: "+306984130417" },
] as const;
const MAP_URL = "https://maps.app.goo.gl/mLjfRJeqDZSeVwCL9";

// Business details in the form search engines read (schema.org).
const businessData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Katoikia",
  alternateName: "Κατοικιά",
  description: pageMeta.el.description,
  url: `${SITE}/`,
  logo: `${SITE}/apple-touch-icon.png`,
  image: `${SITE}/og-cover.jpg`,
  email: EMAIL,
  telephone: PHONES.map((phone) => phone.tel),
  founder: { "@type": "Person", name: "Dionysis Gantzias", alternateName: "Διονύσης Γαντζίας" },
  foundingDate: "1995",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lakki, Leros",
    addressRegion: "Dodecanese",
    addressCountry: "GR",
  },
  hasMap: MAP_URL,
  areaServed: ["Leros", "Lipsi", "Patmos"].map((name) => ({ "@type": "Place", name })),
  knowsLanguage: ["el", "en"],
};

export type { Language } from "../lib/seo";
import type { Language } from "../lib/seo";

// Greek words lose their accent marks when written in capitals.
const caps = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\u0301/g, "")
    .normalize("NFC");

const copy = {
  en: {
    nav: ["About", "Work", "Office", "Services", "Leros", "Contact"],
    eyebrow: "Katoikia · Leros, Greece",
    hero: "Civil engineers and architects on Leros",
    scroll: "About us",
    intro: "Two generations, working on homes, businesses and public buildings since 1995.",
    projects: "Our work",
    projectNames: [
      "Two-storey house",
      "Family home",
      "Stone house",
      "Hillside house",
      "Two houses",
      "3D designs",
    ],
    galleryTitles: [
      "Houses we have built",
      "Houses we have built",
      "3D designs",
      "Leros",
      "Katoikies of Leros",
      "Houses we have built",
      "Houses we have built",
      "Houses we have built",
    ],
    galleryHint: "Tap a photo to see it larger.",
    meaningTitle: "What is a katoikia?",
    meaningBody:
      "On Leros, a katoikia (κατοικιά) is the small traditional house: thick whitewashed walls, usually a single vaulted room, and a courtyard beside it for shade and water. Each generation added a little to it. Its windows were placed to catch the breeze, not the view. Our office takes its name from it.",
    figures: [
      { label: "Years", value: "30+" },
      { label: "Projects", value: "1,000+" },
      { label: "Returning clients", value: "75%" },
      { label: "Islands", value: "3" },
    ],
    officeTitle: "Our office in Lakki",
    officeBody:
      "The office belongs to Dionysis Gantzias, a civil engineer and graduate of the Aristotle University of Thessaloniki. He has worked on Leros since 1995, mainly on building projects, and is also a public works contractor, an energy inspector and a property valuer. In recent years the office has added architectural design. Reliable, careful work is what has kept clients coming back all these years.",
    familyBody: "Today two generations of the family work here, together with our team.",
    familyYears: "A family office",
    team: [
      { name: "Dionysis Gantzias", role: "Civil Engineer, AUTh" },
      { name: "Spyros Gantzias", role: "Architect & Civil Engineer, UTH" },
      { name: "Giorgos Nikiforos", role: "Urban & Regional Planning Engineer, UTH" },
      { name: "Giannis Ilias", role: "Designer" },
      { name: "Christos Gkamplias", role: "Designer" },
    ],
    servicesTitle: "What we do",
    servicesIntro:
      "As civil engineers and architects on Leros, we know every building has to suit its plot, and most plots here are on a slope. Get the design wrong, and the result can be ugly or cost far more than it should.",
    services: [
      {
        title: "Design, supervision & construction",
        body: "We handle the design, building permit, supervision and construction of houses, shops and larger developments on Leros. Before construction starts, you see the building in photorealistic 3D.",
        items: [
          "Architectural design and interior layout",
          "Energy design: orientation, window placement and choice of materials",
          "Structural design under the Greek seismic code",
          "The full permit application, through to the building permit",
          "Supervision of all the work on site",
          "Construction of the whole building or in stages, under a written agreement on size, materials and budget",
          "Operating licences for shops, cafés and restaurants, including fire safety certificates",
        ],
      },
      {
        title: "Renovations, restorations & outdoor spaces",
        body: "We restore old buildings, renovate and extend homes, and take care of the work around the house: retaining walls, paths, parking and courtyards.",
        items: [
          "Restoration of old and traditional stone houses",
          "Renovations and extensions of existing homes",
          "New interior layouts",
          "Building permit revisions",
          "Earthworks and retaining walls in stone or concrete",
          "Paths, parking, pergolas, gazebos and gardens",
        ],
      },
      {
        title: "Legalisations & engineer's certificates",
        body: "Every property sale or transfer needs an engineer's certificate, and we issue them. We have also legalised many buildings on Leros with unauthorised additions.",
        items: [
          "Engineer's certificates for sales and transfers",
          "Legalising unauthorised construction (τακτοποίηση αυθαιρέτων)",
          "Electronic building ID (ηλεκτρονική ταυτότητα κτιρίου)",
        ],
      },
      {
        title: "Energy certificates",
        body: "We issue the energy performance certificates needed to sell or rent a property, with suggested upgrades and what each one costs. We have inspected buildings on Leros, Lipsi and Patmos.",
        items: [
          "Energy inspection and certificate for a sale or rental",
          "Advice on improvements: roof insulation, new windows, wall insulation, solar water heaters, heat pumps and photovoltaics",
          "What you will usually need: floor plans, a topographic plan, the building permit or legalisation, and the boiler service record",
        ],
      },
      {
        title: "Structural checks & surveys",
        body: "We check whether existing buildings are structurally sound and carry out topographic surveys.",
        items: [
          "Structural checks of existing buildings",
          "Studies for adding a floor or an extension",
          "Topographic surveys and plot boundaries",
          "Measured drawings of existing buildings",
          "Surveys for Land Registry (Κτηματολόγιο) corrections",
        ],
      },
      {
        title: "Valuations & costings",
        body: "We value houses, plots, business premises and hotels at current market prices. With a detailed budget and quantity survey, you know what a project will cost before it starts.",
        items: [
          "Valuations for your own information, court cases or investment decisions",
          "Detailed budgets and quantity surveys, before or after construction",
          "Technical advice on special cases, and expert reports",
        ],
      },
      {
        title: "Property sales",
        body: "We also handle the sale of houses and plots on Leros. We check the title deeds and, if you wish, obtain a buildability certificate from the Leros planning office.",
        items: [
          "Houses by the sea or elsewhere on the island",
          "Plots by the sea or elsewhere on the island",
          "Title deed checks and buildability certificates",
        ],
      },
    ],
    partnersTitle: "One point of contact",
    partnersBody:
      "For the legal side we work with local lawyers and notaries, and on site with the best crews on the island. We buy materials mostly from local suppliers to support the island's economy, unless you prefer something from elsewhere. You deal with us alone.",
    lerosTitle: "Our island",
    photosLabel: "Photos",
    compareLabels: ["Day", "Evening"],
    compareHint: "Drag the handle to compare day and evening",
    lerosBody:
      "We have lived and worked on Leros since 1995. We love its quiet, and the sea you can see from almost anywhere on the island. Everything we build stays here, next to our own homes, so we build it as if it were ours.",
    closing: "Whatever you need, ask us",
    contact: "Send us an email",
    location: "Lakki, Leros, Dodecanese, Greece",
    emailLabel: "Email",
    phoneLabel: "Phone",
    phoneKinds: { office: "Office", mobile: "Mobile" },
    findUsLabel: "Find the office",
    openMap: "Open in Google Maps",
  },
  el: {
    nav: ["Σχετικά", "Έργα", "Γραφείο", "Υπηρεσίες", "Λέρος", "Επικοινωνία"],
    eyebrow: "Katoikia · Λέρος",
    hero: "Πολιτικοί μηχανικοί και αρχιτέκτονες στη Λέρο",
    scroll: "Σχετικά με εμάς",
    intro:
      "Δύο γενιές που δουλεύουν σε κατοικίες, επαγγελματικούς χώρους και δημόσια κτίρια από το 1995.",
    projects: "Τα έργα μας",
    projectNames: [
      "Διώροφη κατοικία",
      "Οικογενειακή κατοικία",
      "Πέτρινη κατοικία",
      "Κατοικία σε πλαγιά",
      "Δύο κατοικίες",
      "Τρισδιάστατες μελέτες",
    ],
    galleryTitles: [
      "Σπίτια που έχουμε χτίσει",
      "Σπίτια που έχουμε χτίσει",
      "Τρισδιάστατες μελέτες",
      "Λέρος",
      "Κατοικιές της Λέρου",
      "Σπίτια που έχουμε χτίσει",
      "Σπίτια που έχουμε χτίσει",
      "Σπίτια που έχουμε χτίσει",
    ],
    galleryHint: "Πατήστε μια φωτογραφία για να τη δείτε μεγαλύτερη.",
    meaningTitle: "Τι είναι η κατοικιά;",
    meaningBody:
      "Κατοικιά λένε στη Λέρο το μικρό παραδοσιακό σπίτι: χοντροί ασβεστωμένοι τοίχοι, συνήθως ένα καμαρωτό δωμάτιο και δίπλα μια αυλή για σκιά και νερό. Κάθε γενιά το μεγάλωνε λίγο. Τα παράθυρα έμπαιναν εκεί που έπιαναν τον αέρα, όχι τη θέα. Από αυτό πήρε το όνομά του το γραφείο μας.",
    figures: [
      { label: "Χρόνια", value: "30+" },
      { label: "Έργα", value: "1.000+" },
      { label: "Πελάτες που επιστρέφουν", value: "75%" },
      { label: "Νησιά", value: "3" },
    ],
    officeTitle: "Το γραφείο μας στο Λακκί",
    officeBody:
      "Το γραφείο ανήκει στον Διονύση Γαντζία, διπλωματούχο πολιτικό μηχανικό του Α.Π.Θ. Δραστηριοποιείται στη Λέρο από το 1995, κυρίως σε οικοδομικά έργα, και είναι επίσης εργολήπτης δημοσίων έργων, ενεργειακός επιθεωρητής και εκτιμητής ακινήτων. Τα τελευταία χρόνια το γραφείο αναλαμβάνει και αρχιτεκτονικές μελέτες. Η συνέπεια και η ποιότητα της δουλειάς μας είναι αυτά που μας ανέδειξαν όλα αυτά τα χρόνια.",
    familyBody: "Σήμερα στο γραφείο δουλεύουν δύο γενιές της οικογένειας, μαζί με την ομάδα μας.",
    familyYears: "Οικογενειακό γραφείο",
    team: [
      { name: "Διονύσης Γαντζίας", role: "Πολιτικός Μηχανικός, Α.Π.Θ." },
      { name: "Σπύρος Γαντζίας", role: "Αρχιτέκτων & Πολιτικός Μηχανικός, Π.Θ." },
      { name: "Γιώργος Νικηφόρος", role: "Χωροτάκτης - Πολεοδόμος Μηχανικός, Π.Θ." },
      { name: "Γιάννης Ηλίας", role: "Σχεδιαστής" },
      { name: "Χρήστος Γκαμπλιάς", role: "Σχεδιαστής" },
    ],
    servicesTitle: "Τι αναλαμβάνουμε",
    servicesIntro:
      "Ως πολιτικοί μηχανικοί και αρχιτέκτονες στη Λέρο, ξέρουμε ότι κάθε οικοδομή πρέπει να προσαρμόζεται στο οικόπεδό της, και τα περισσότερα οικόπεδα στο νησί είναι επικλινή. Ένας λάθος σχεδιασμός μπορεί να οδηγήσει σε αντιαισθητικές ή ασύμφορες λύσεις.",
    services: [
      {
        title: "Μελέτη, επίβλεψη & κατασκευή",
        body: "Αναλαμβάνουμε τη μελέτη, την άδεια δόμησης, την επίβλεψη και την κατασκευή κατοικιών, καταστημάτων και κτιριακών συγκροτημάτων στη Λέρο. Πριν ξεκινήσει η κατασκευή, σας παρουσιάζουμε την οικοδομή σε τρισδιάστατη φωτορεαλιστική απεικόνιση.",
        items: [
          "Αρχιτεκτονική μελέτη και διαρρύθμιση των εσωτερικών χώρων",
          "Ενεργειακός σχεδιασμός: προσανατολισμός, θέση των ανοιγμάτων, επιλογή υλικών",
          "Στατική μελέτη σύμφωνα με τον Αντισεισμικό Κανονισμό",
          "Σύνταξη φακέλου και διεκπεραίωση μέχρι την έκδοση της άδειας δόμησης",
          "Επίβλεψη όλων των εργασιών",
          "Εργολαβική κατασκευή, ολόκληρη ή τμηματικά, με ιδιωτικό συμφωνητικό για επιφάνεια, υλικά και προϋπολογισμό",
          "Άδειες λειτουργίας καταστημάτων και χώρων συνάθροισης κοινού, με πιστοποιητικό πυρασφάλειας",
        ],
      },
      {
        title: "Ανακαινίσεις, αναπαλαιώσεις & εξωτερικοί χώροι",
        body: "Αναλαμβάνουμε αναπαλαιώσεις παλιών κτιρίων, ανακαινίσεις και επεκτάσεις κατοικιών, αλλά και τις εργασίες γύρω από το σπίτι: τοίχους αντιστήριξης, διαδρόμους, χώρους στάθμευσης και αυλές.",
        items: [
          "Αναπαλαιώσεις παλιών και παραδοσιακών πέτρινων σπιτιών",
          "Ανακαινίσεις και επεκτάσεις κατοικιών",
          "Διαρρυθμίσεις εσωτερικών χώρων",
          "Αναθεωρήσεις οικοδομικών αδειών",
          "Χωματουργικά και τοίχοι αντιστήριξης, πέτρινοι ή από μπετόν",
          "Διάδρομοι, χώροι στάθμευσης, πέργκολες, κιόσκια και διαμόρφωση αυλών",
        ],
      },
      {
        title: "Τακτοποιήσεις αυθαιρέτων & βεβαιώσεις μηχανικού",
        body: "Κάθε μεταβίβαση ακινήτου χρειάζεται βεβαίωση μηχανικού, την οποία εκδίδουμε. Έχουμε επίσης τακτοποιήσει πολλές οικοδομές με αυθαίρετα τμήματα στη Λέρο.",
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
        body: "Εκτιμούμε κατοικίες, οικόπεδα, επαγγελματικούς χώρους και ξενοδοχεία με βάση τις τρέχουσες αγοραίες αξίες. Με αναλυτικό προϋπολογισμό και επιμέτρηση, ξέρετε από την αρχή το τελικό κόστος του έργου.",
        items: [
          "Εκτιμήσεις για ενημέρωση, δικαστικές διαφορές και επενδύσεις",
          "Προϋπολογισμοί και επιμετρήσεις, πριν ή μετά την κατασκευή",
          "Τεχνικές συμβουλές σε ειδικά θέματα και πραγματογνωμοσύνες",
        ],
      },
      {
        title: "Αγοραπωλησίες ακινήτων",
        body: "Αναλαμβάνουμε επίσης αγοραπωλησίες κατοικιών και οικοπέδων στη Λέρο. Ελέγχουμε τους τίτλους ιδιοκτησίας και, αν θέλετε, φροντίζουμε για τη βεβαίωση οικοδομησιμότητας από την Υπηρεσία Δόμησης.",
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
    lerosTitle: "Το νησί μας",
    photosLabel: "Φωτογραφίες",
    compareLabels: ["Μέρα", "Βράδυ"],
    compareHint: "Σύρετε τη λαβή για να συγκρίνετε μέρα και βράδυ",
    lerosBody:
      "Ζούμε και δουλεύουμε στη Λέρο από το 1995. Αγαπάμε την ησυχία της και τη θάλασσα, που φαίνεται σχεδόν από παντού. Κάθε έργο που κάνουμε μένει εδώ, δίπλα στα δικά μας σπίτια, γι' αυτό το φτιάχνουμε σαν να ήταν δικό μας.",
    closing: "Για κάθε περίπτωση, συμβουλευτείτε μας",
    contact: "Στείλτε μας email",
    location: "Λακκί, Λέρος, Δωδεκάνησα",
    emailLabel: "Email",
    phoneLabel: "Τηλέφωνο",
    phoneKinds: { office: "Γραφείο", mobile: "Κινητό" },
    findUsLabel: "Πού θα μας βρείτε",
    openMap: "Άνοιγμα στους Χάρτες Google",
  },
} as const;

export function SitePage({ language }: { language: Language }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => startMotion(), []);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState<string | null>(null);

  const t = copy[language];

  return (
    <main lang={language} className="overflow-clip bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />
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
            {navIds.map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-xs font-medium uppercase text-hero-foreground/80 transition-colors hover:text-hero-foreground"
              >
                {caps(t.nav[index] ?? "")}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex items-center text-[11px] font-semibold text-hero-foreground">
              <a
                href={import.meta.env.BASE_URL}
                hrefLang="el"
                lang="el"
                data-lang-link="el"
                aria-current={language === "el" ? "page" : undefined}
                className={`px-2 py-1 ${language === "el" ? "opacity-100" : "opacity-50"}`}
              >
                ΕΛ
              </a>
              <span className="opacity-40">/</span>
              <a
                href={`${import.meta.env.BASE_URL}en/`}
                hrefLang="en"
                lang="en"
                data-lang-link="en"
                aria-current={language === "en" ? "page" : undefined}
                className={`px-2 py-1 ${language === "en" ? "opacity-100" : "opacity-50"}`}
              >
                EN
              </a>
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
            {navIds.map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm uppercase text-primary-foreground"
              >
                {caps(t.nav[index] ?? "")}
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
          src={hero}
          alt="Whitewashed traditional Leros house overlooking the Aegean Sea"
          width={1920}
          height={1280}
          className="hero-image absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-shade" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-32 md:px-10 md:pb-12">
          <h1 className="hero-title max-w-[16ch] font-display leading-[1.02] text-hero-foreground">
            {t.hero}
          </h1>
          <div className="mt-12 flex items-end justify-between gap-6 border-t border-hero-foreground/40 pt-5">
            <p className="text-xs font-medium uppercase text-hero-foreground/85">
              {caps(t.eyebrow)}
            </p>
            <a
              href="#introduction"
              className="flex shrink-0 items-center gap-2 text-xs uppercase text-hero-foreground"
            >
              <ArrowDown size={16} /> {caps(t.scroll)}
            </a>
          </div>
        </div>
      </section>

      <section
        id="introduction"
        className="relative mx-auto max-w-[1600px] overflow-hidden px-5 py-24 md:px-10 md:py-36"
      >
        <div className="relative grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p
              data-words
              className="max-w-4xl font-display text-3xl leading-[1.18] md:text-5xl lg:text-6xl"
            >
              {t.intro.split(" ").map((word, index) => (
                <span key={`${language}-${index}`} className="reveal-w">
                  {word}{" "}
                </span>
              ))}
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-y-10 md:mt-16 md:grid-cols-4">
              {t.figures.map((figure, index) => {
                const Icon = [Building2, House, Users, MapPin][index] ?? Building2;
                return (
                  <div key={figure.label} className="flex flex-col items-center px-2 text-center">
                    <Icon size={22} strokeWidth={1.5} className="text-primary" aria-hidden="true" />
                    <dt className="mt-3 text-[11px] uppercase text-muted-foreground md:text-xs">
                      {caps(figure.label)}
                    </dt>
                    <dd
                      key={`${language}-${figure.value}`}
                      data-count={figure.value}
                      className="mt-1 font-display text-3xl text-primary md:text-5xl"
                    >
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

      <section id="projects" className="py-24 md:py-36">
        <div className="mx-auto mb-12 flex max-w-[1600px] items-end justify-between px-5 md:px-10">
          <h2 className="font-display text-4xl md:text-6xl">{t.projects}</h2>
        </div>
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-4 gap-y-10 px-5 md:grid-cols-3 md:gap-x-8 md:gap-y-16 md:px-10">
          {workCards.map((card, index) =>
            card.gallery === 2 ? (
              <CompareCard
                key="compare"
                before={card.photo}
                after={{ src: designDusk, small: designDuskSmall }}
                labels={t.compareLabels}
                hint={t.compareHint}
                title={t.projectNames[index] ?? ""}
                onOpen={() => setOpenProject(card.gallery)}
              />
            ) : (
              <Project
                key={card.photo.src}
                image={card.photo.src}
                small={card.photo.small}
                title={t.projectNames[index] ?? ""}
                onOpen={() => setOpenProject(card.gallery)}
              />
            ),
          )}
        </div>
      </section>

      <section id="office" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="font-display text-2xl text-primary md:text-3xl">{t.familyYears}</p>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <h2 className="max-w-[20ch] font-display text-4xl leading-[1.08] md:text-5xl">
              {t.officeTitle}
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {t.officeBody}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {t.familyBody}
            </p>
            <ul className="mt-14 border-t border-border">
              {t.team.map((member) => (
                <li
                  key={member.name}
                  className="group flex flex-col gap-2 border-b border-border py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <h3 className="font-display text-2xl transition-transform duration-300 group-hover:translate-x-2 group-active:translate-x-2 motion-reduce:transform-none md:text-3xl">
                    {member.name}
                  </h3>
                  {member.role && (
                    <p className="text-xs uppercase text-muted-foreground">{caps(member.role)}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <h2 className="font-display text-4xl leading-[1.05] md:text-6xl">{t.servicesTitle}</h2>
        <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          {t.servicesIntro}
        </p>
        <div className="mt-12 md:mt-16">
          {t.services.map((service) => (
            <details
              key={service.title}
              className="group border-t border-border py-5 last:border-b md:py-6"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-2xl md:text-4xl">{service.title}</h3>
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-current text-xl leading-none transition duration-300 group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-base leading-relaxed">{service.body}</p>
              <ul className="mt-4 mb-2 max-w-3xl space-y-3 text-base leading-relaxed text-muted-foreground">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-3 h-px w-4 shrink-0 bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="mt-20 grid gap-4 md:mt-28 md:grid-cols-12 md:gap-12">
          <h3 className="font-display text-2xl md:col-span-5 md:text-3xl">{t.partnersTitle}</h3>
          <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground md:col-span-7 md:text-lg">
            {t.partnersBody}
          </p>
        </div>
      </section>

      <section
        id="leros"
        className="relative mx-3 h-[82svh] min-h-[520px] overflow-hidden rounded-[22px] text-white md:mx-4 md:h-[86svh]"
      >
        <img
          src={castleViewSmall}
          srcSet={`${castleViewSmall} 800w, ${castleView} 1600w`}
          sizes="100vw"
          alt={t.lerosTitle}
          loading="lazy"
          data-zoom
          className="absolute inset-0 h-full w-full scale-110 object-cover motion-reduce:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-[oklch(0.15_0.04_255/0.78)]" />
        <button
          type="button"
          onClick={() => setOpenProject(3)}
          className="absolute top-4 right-4 z-10 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/90 px-4 text-sm text-foreground md:top-6 md:right-6"
        >
          {t.photosLabel} <ArrowUpRight size={15} />
        </button>
        <div className="absolute right-6 bottom-7 left-6 z-10 max-w-[640px] md:bottom-12 md:left-12">
          <h2 className="font-display text-5xl leading-[1.02] md:text-7xl">{t.lerosTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">{t.lerosBody}</p>
        </div>
      </section>

      <section id="meaning">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-8 md:col-start-5">
            <h2 className="font-display text-3xl leading-tight md:text-5xl">{t.meaningTitle}</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {t.meaningBody}
            </p>
            <div className="mt-12 grid grid-cols-3 gap-3">
              {(galleries[4] ?? []).map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setOpenProject(4)}
                  className="group aspect-[4/3] overflow-hidden"
                >
                  <img
                    src={photo.small}
                    srcSet={`${photo.small} 600w, ${photo.src} 1200w`}
                    sizes="(min-width: 768px) 22vw, 33vw"
                    alt={`${t.galleryTitles[4]} (${index + 1})`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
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
          <div className="mt-auto">
            <h2 className="max-w-[16ch] font-display text-4xl leading-[1.02] md:text-7xl">
              {t.closing}
            </h2>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-10 inline-flex items-center gap-3 border-b border-hero-foreground pb-2 text-sm uppercase"
            >
              {caps(t.contact)} <ArrowUpRight size={17} />
            </a>
            <dl className="mt-12 grid max-w-4xl gap-8 text-base sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase text-hero-foreground/60">{caps(t.phoneLabel)}</dt>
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
                <dt className="text-xs uppercase text-hero-foreground/60">{caps(t.emailLabel)}</dt>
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
                <dt className="text-xs uppercase text-hero-foreground/60">{caps(t.findUsLabel)}</dt>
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
            {openProject !== null ? t.galleryTitles[openProject] : ""}
          </DialogTitle>
          <DialogDescription className="text-xs uppercase text-muted-foreground">
            {caps(t.galleryHint)}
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
                    alt={`${t.galleryTitles[openProject]} (${index + 1})`}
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
            {openProject !== null ? t.galleryTitles[openProject] : ""}
          </DialogTitle>
          <DialogDescription className="sr-only">{t.galleryHint}</DialogDescription>
          {zoomed && (
            <img
              src={zoomed}
              alt={openProject !== null ? t.galleryTitles[openProject] : ""}
              className="max-h-[86vh] w-full object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

// A photo pair with a handle: drag the handle (or use the arrow keys) to wipe between the two.
// Only the handle captures the pointer, so the page scrolls normally everywhere else.
function CompareCard({
  before,
  after,
  labels,
  hint,
  title,
  onOpen,
}: {
  before: Photo;
  after: Photo;
  labels: readonly string[];
  hint: string;
  title: string;
  onOpen: () => void;
}) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const moveTo = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };
  return (
    <article>
      <div
        ref={box}
        data-compare
        className="relative aspect-[4/3] overflow-hidden bg-muted select-none"
      >
        <img
          src={after.small}
          srcSet={`${after.small} 800w, ${after.src} 1600w`}
          sizes="(min-width: 768px) 33vw, 50vw"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          data-top
          src={before.small}
          srcSet={`${before.small} 800w, ${before.src} 1600w`}
          sizes="(min-width: 768px) 33vw, 50vw"
          alt={title}
          loading="lazy"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-foreground md:top-3 md:left-3 md:text-xs">
          {labels[0]}
        </span>
        <span className="absolute top-2 right-2 rounded-full bg-black/55 px-2.5 py-1 text-[11px] text-white md:top-3 md:right-3 md:text-xs">
          {labels[1]}
        </span>
        <span
          data-line
          className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
          style={{ left: `${pos}%` }}
        />
        <button
          type="button"
          role="slider"
          aria-label={hint}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          style={{ left: `${pos}%` }}
          className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none place-items-center rounded-full bg-white text-foreground shadow-[0_4px_14px_-4px_rgb(0_0_0/0.35)]"
          onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event.clientX);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
            if (event.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
          }}
        >
          <span aria-hidden="true" className="text-sm tracking-tight">
            &#8249;&#8250;
          </span>
        </button>
      </div>
      <button type="button" onClick={onOpen} className="mt-3 block text-left md:mt-4">
        <h3 className="font-display text-base md:text-xl">{title}</h3>
      </button>
    </article>
  );
}

function Project({
  image,
  small,
  title,
  onOpen,
}: {
  image: string;
  small: string;
  title: string;
  onOpen: () => void;
}) {
  return (
    <article>
      <button type="button" onClick={onOpen} className="group block w-full text-left">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={image}
            srcSet={`${small} 800w, ${image} 1600w`}
            sizes="(min-width: 768px) 33vw, 50vw"
            alt={title}
            width={1600}
            height={1200}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <h3 className="mt-3 font-display text-base md:mt-4 md:text-xl">{title}</h3>
      </button>
    </article>
  );
}
