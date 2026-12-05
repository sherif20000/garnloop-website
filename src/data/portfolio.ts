export interface PortfolioCompany {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  url: string;
  status: "Active" | "In Development" | "Acquired";
  year: number;
}

export const companies: PortfolioCompany[] = [
  {
    slug: "trendcite",
    name: "TrendCite",
    tagline: "Retail price intelligence for consumer brands",
    description:
      "A B2B platform for brand managers. TrendCite reads retailer shelves every day and shows a brand's prices, offers and stock next to its rivals across stores, with a daily list of what changed. First market: Saudi pharmacy and retail chains. Runs on Cloudflare Workers.",
    category: "SaaS · Data",
    url: "https://trendcite.com",
    status: "Active",
    year: 2026,
  },
  {
    slug: "rssdrop",
    name: "RssDrop",
    tagline: "Turn any website into a feed",
    description:
      "Turns any website into an RSS feed, with filters, bundles, embeddable widgets and auto-posting to Discord, Slack and Telegram. No RSS link needed.",
    category: "SaaS",
    url: "https://rssdrop.com",
    status: "Active",
    year: 2026,
  },
  {
    slug: "sleepyhero",
    name: "SleepyHero",
    tagline: "Better sleep starts here",
    description:
      "A sleep publication with product reviews, sleep science articles and practical advice to help people sleep better.",
    category: "Content",
    url: "https://sleepyhero.com",
    status: "Active",
    year: 2026,
  },
  {
    slug: "peakgearguide",
    name: "PeakGearGuide",
    tagline: "Outdoor gear reviews you can trust",
    description:
      "An outdoor gear review publication helping hikers and campers choose the right equipment, with in-depth reviews across hiking, camping and outdoor categories.",
    category: "Content",
    url: "https://peakgearguide.com",
    status: "Active",
    year: 2026,
  },
];
