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
  csv: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR0Ppht-OrWHES9CxxO536yUnjK6gxXaNa0B5mR0Ul_Ve3-aYttQaadDDmUPGQb5SBwwi57liucd0_x/pub?gid=148645122&single=true&output=csv",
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
