// The Google Form and published Sheet behind the comment pins on /sxolia/.
// Form answers land in the linked Sheet; the page reads them back as CSV.
export const FEEDBACK = {
  formAction:
    "https://docs.google.com/forms/d/e/1FAIpQLScte68BCjrhG9yrFSqnFCzUvV__idCW3lb-4YncOBwICWfRNw/formResponse",
  fields: {
    label: "entry.1375064351",
    comment: "entry.534097207",
    name: "entry.1252959485",
    place: "entry.62194019",
  },
  csv: "",
};

export const FEEDBACK_SECTIONS: Record<string, string> = {
  top: "Εξώφυλλο",
  introduction: "Εισαγωγή",
  projects: "Τα έργα μας",
  office: "Το γραφείο",
  services: "Τι αναλαμβάνουμε",
  leros: "Το νησί μας",
  meaning: "Τι είναι η κατοικιά",
  contact: "Επικοινωνία",
};
