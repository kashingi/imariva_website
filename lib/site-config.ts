export const SITE_CONFIG = {
  name: "IMARIVA Human Capital & Business Advisory",
  shortName: "IMARIVA",
  tagline: "Building People. Growing Businesses.",
  motto: "People, Process and Performance",
  subTagline: "Strategic People Solutions | Sustainable Growth",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.imariva.co.ke").replace(/\/+$/, ""),
  locale: "en_KE",
  language: "en",
  description:
    "IMARIVA delivers HR consulting, outsourced HR, recruitment, performance systems, CV revamp & business advisory in Nairobi, Kenya for startups and SMEs.",
  location: {
    city: "Nairobi",
    country: "Kenya",
    countryCode: "KE",
    areaServed: ["Nairobi", "Kenya", "East Africa"],
  },
  contact: {
    email: "imarivaofficial@gmail.com",
    phones: [
      { label: "+254 791 052 314", raw: "+254791052314", wa: null, note: "Call only" },
      { label: "+254 714 861 084", raw: "+254714861084", wa: "254714861084", note: "Call & WhatsApp" },
      { label: "+254 704 672 777", raw: "+254704672777", wa: "254704672777", note: "Call & WhatsApp" },
    ],
    primaryWhatsApp: "254704672777",
    hours: [
      { days: "Monday to Friday", opens: "08:00", closes: "17:00", display: "Monday to Friday: 8:00 AM to 5:00 PM" },
      { days: "Saturday", opens: "08:00", closes: "13:00", display: "Saturday: 8:00 AM to 1:00 PM" },
    ],
  },
  socials: {
    tiktok: "https://www.tiktok.com/@imarivahumancapital",
    instagram: "https://www.instagram.com/imarivahrbusinessadvisory",
  },
  lastModified: "2026-12-10",
} as const
