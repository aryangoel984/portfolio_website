export interface Achievement {
  rank: string;
  title: string;
  detail: string;
  date: string;
  url?: string;
}

export const achievements: Achievement[] = [
  {
    rank: "1st",
    title: "DebugOn: ONDC × BECon'25 Hackathon",
    detail: "Built an ONDC-compliant catalog registry for buyer–seller integration",
    date: "Feb 2025",
    url: "https://github.com/aryangoel984/Global-Catalog-Registry-for-ONDC",
  },
  {
    rank: "2nd",
    title: "Execute 4.0 Hackathon: SabPaisa × E-Cell DTU",
    detail: "Built a fraud detection platform for SabPaisa",
    date: "Mar 2025",
    url: "https://github.com/aryangoel984/fraudguard",
  },
  {
    rank: "Top 12",
    title: "National Fraud Prevention Challenge: RBIH × IIT Delhi",
    detail: "Mule detection model on 400M+ transactions",
    date: "Apr 2026",
    url: "https://github.com/aryangoel984/AML_Mule-Detection-System",
  },
  {
    rank: "Top 100",
    title: "Google Solution Challenge",
    detail: "Out of 60,000+ participants",
    date: "Jun 2025",
    url: "https://github.com/aryangoel984/google_solution_challenge",
  },
  {
    rank: "98.5%ile",
    title: "JEE Mains 2023",
    detail: "AIR 16,943 among 11.6+ lakh candidates",
    date: "2023",
  },
];
