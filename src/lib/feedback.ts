// The Google Form and published Sheet behind the comment pins on /sxolia/.
// Form answers land in the linked Sheet; the page reads them back as CSV.
export const FEEDBACK = {
  formAction: "",
  fields: { label: "", comment: "", name: "", place: "" },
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
