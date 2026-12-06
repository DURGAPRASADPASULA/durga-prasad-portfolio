export type ProjectCategory = "all" | "live" | "typescript" | "experiments";

export interface ProjectItem {
  number: string;
  title: string;
  repoName: string;
  meta: string;
  summary: string;
  bullets: string[];
  stack: string[];
  categories: ProjectCategory[];
  liveUrl?: string;
  codeUrl: string;
  year: string;
}

export interface TrackRecordItem {
  title: string;
  subtitle: string;
  badge: string;
}

export interface ContactLinkItem {
  label: string;
  value: string;
  href: string;
  kind:
    | "email"
    | "phone"
    | "github"
    | "instagram"
    | "leetcode"
    | "codechef"
    | "hackerrank";
  copyValue?: string;
}

export const PORTFOLIO_DATA = {
  monogram: "DP",
  greeting: "Hello, I'm",
  firstName: "PASULA",
  lastName: "DURGA PRASAD.",
  fullName: "Pasula Durga Prasad",
  role: "B.TECH CSE • 1ST YEAR @ MALLA REDDY UNIVERSITY",
  bio: "Born in Bhainsa, Nirmal (Telangana) and currently pursuing 1st-year B.Tech CSE at Malla Reddy University. Building AI-powered full-stack TypeScript apps on Vercel and practicing DSA on LeetCode, CodeChef, and HackerRank.",
  ctaText: "VIEW WORK",
  availability:
    "MALLA REDDY UNIVERSITY  •  BHAINSA, TELANGANA  •  OPEN TO INTERNSHIPS",
  backdropWord: "PORTFOLIO",
  portraitSrc: "/portrait.png",
  heroStats: [
    { value: "05", label: "FEATURED REPOS" },
    { value: "03", label: "LIVE ON VERCEL" },
    { value: "1ST", label: "YEAR B.TECH CSE" },
  ],
  workIntro:
    "Projects synced automatically from my GitHub—including live production deployments on Vercel like AgriVeda, Vanamala (japmal-web.in), and Trade-Biginerr.",
  workStats: [
    { value: "05.", label: "GitHub Projects" },
    { value: "03.", label: "Live on Vercel" },
    { value: "03.", label: "Coding Platforms" },
  ],
  projects: [
    {
      number: "01",
      title: "JAPMAL-WEB.IN (VANAMALA)",
      repoName: "japmal-web.in",
      meta: "E-COMMERCE STOREFRONT  |  VERCEL LIVE  |  2026",
      summary:
        "Vanamala — Authentic Karungali Malas & Sacred Japmalas storefront specializing in lab-certified Karungali ebony wood malas, 108-bead Japmalas, Nepali Rudraksha, and Pooja essentials.",
      bullets: [
        "Built with React 19, TypeScript, Vite, Tailwind CSS v4, and Firebase",
        "Enhanced with GSAP motion sequences and Lenis smooth scrolling",
        "Deployed live on Vercel at japmal-webin.vercel.app",
      ],
      stack: ["TypeScript", "React 19", "Firebase", "GSAP", "Tailwind CSS"],
      categories: ["all", "live", "typescript"],
      liveUrl: "https://japmal-webin.vercel.app",
      codeUrl: "https://github.com/DURGAPRASADPASULA/japmal-web.in",
      year: "2026",
    },
    {
      number: "02",
      title: "AGRIVEDA",
      repoName: "agirvedha",
      meta: "FULL-STACK AI PORTAL  |  VERCEL LIVE  |  NOV 2026",
      summary:
        "Indian Agriculture and Rural Development portal with daily weather updates, 4-month seasonal outlooks, smart crop planning, farmer marketplace, and AI Camera Crop Doctor.",
      bullets: [
        "Built with React 19, TypeScript, Vite, Tailwind CSS, Express, and Firebase",
        "Integrated Gemini API for intelligent crop diagnostics and planning workflows",
        "Includes live Mandi wholesale rates and direct farmer-to-customer marketplace",
      ],
      stack: ["TypeScript", "React 19", "Firebase", "Gemini API", "Tailwind CSS"],
      categories: ["all", "live", "typescript"],
      liveUrl: "https://agirvedha.vercel.app",
      codeUrl: "https://github.com/DURGAPRASADPASULA/agirvedha",
      year: "2026",
    },
    {
      number: "03",
      title: "TRADE-BIGINERR",
      repoName: "trade-biginerr-app",
      meta: "TRADING ACADEMY + SIMULATOR  |  VERCEL LIVE  |  DEC 2026",
      summary:
        "Interactive beginner trading academy featuring a ₹1,00,000 virtual paper-trading sandbox, SVG candlestick charts, position-size risk calculator, 6 modules, and a quiz.",
      bullets: [
        "Built with React 19, TypeScript, Vite, and Tailwind CSS",
        "Includes simulated live candlestick chart, Buy/Sell order ticket & P&L tracking",
        "Deployed live on Vercel at trade-biginerr.vercel.app",
      ],
      stack: ["TypeScript", "React 19", "Vite", "Tailwind CSS", "Vercel"],
      categories: ["all", "live", "typescript"],
      liveUrl: "https://trade-biginerr.vercel.app",
      codeUrl: "https://github.com/DURGAPRASADPASULA/trade-biginerr-app",
      year: "2026",
    },
    {
      number: "04",
      title: "-WEATHER-GPT",
      repoName: "-weather-gpt",
      meta: "AI + WEATHER  |  GITHUB  |  SEP 2026",
      summary:
        "Experimental weather intelligence repository exploring conversational AI assistance paired with weather queries.",
      bullets: [
        "Explores blending weather data workflows with GPT-style prompts",
        "Built during early B.Tech CSE experimentation phase",
        "Publicly accessible on GitHub",
      ],
      stack: ["AI", "Weather", "GitHub"],
      categories: ["all", "experiments"],
      codeUrl: "https://github.com/DURGAPRASADPASULA/-weather-gpt",
      year: "2026",
    },
    {
      number: "05",
      title: "SUNRISE COACHING CENTRE",
      repoName: "Sunrise-coching-centre-",
      meta: "ORGANIZATION WEBSITE  |  GITHUB  |  AUG 2026",
      summary:
        "Web repository built to craft a digital presence and informational site for Sunrise Coaching Centre.",
      bullets: [
        "Focused on accessible business & educational organization web design",
        "Versioned cleanly on GitHub from initial project setup",
        "Designed for student & coaching center outreach",
      ],
      stack: ["Web Design", "Organization", "GitHub"],
      categories: ["all", "experiments"],
      codeUrl: "https://github.com/DURGAPRASADPASULA/Sunrise-coching-centre-",
      year: "2026",
    },
  ] satisfies ProjectItem[],
  stackList: [
    "TypeScript",
    "React 19",
    "Next.js",
    "Vite",
    "Tailwind CSS",
    "Firebase",
    "Express",
    "Gemini API",
    "C",
    "C++",
    "Python",
    "LeetCode",
    "CodeChef",
    "HackerRank",
    "Vercel",
    "GitHub",
  ],
  trackRecord: {
    featuredMetric: "05.",
    featuredCaption:
      "Featured GitHub repositories—including AgriVeda and Vanamala (japmal-web.in) deployed live on Vercel during my 1st year at Malla Reddy University.",
    items: [
      {
        title: "Malla Reddy University — B.Tech CSE",
        subtitle: "1ST YEAR STUDENT  |  COMPUTER SCIENCE & ENGINEERING",
        badge: "NOW",
      },
      {
        title: "Origins & Background",
        subtitle: "BORN 18 FEB 2009  |  BHAINSA, NIRMAL, TELANGANA",
        badge: "'09",
      },
      {
        title: "Live Production Deployments",
        subtitle: "JAPMAL-WEB.IN & AGRIVEDA  |  LIVE ON VERCEL",
        badge: "LIVE",
      },
      {
        title: "Competitive Programming",
        subtitle: "LEETCODE (DURGAPRASADPASULA)  •  CODECHEF (ARMY_ANTS_58)  •  HACKERRANK",
        badge: "ACTIVE",
      },
      {
        title: "Open Source & GitHub",
        subtitle: "GITHUB.COM/DURGAPRASADPASULA  |  AUTO-SYNCED",
        badge: "2026",
      },
    ] satisfies TrackRecordItem[],
  },
  contact: {
    subtitle:
      "1st-year B.Tech CSE student at Malla Reddy University (from Bhainsa, Nirmal, Telangana). Open to hackathons, web builds, and early engineering internships.",
    email: "pasuladurgaprasad18022009@gmail.com",
    phone: "906315507",
    githubHandle: "DURGAPRASADPASULA",
    githubUrl: "https://github.com/DURGAPRASADPASULA",
    instagramUrl: "https://www.instagram.com/durga_prasad__patel__pasula/",
    links: [
      {
        label: "EMAIL",
        value: "pasuladurgaprasad18022009@gmail.com",
        href: "mailto:pasuladurgaprasad18022009@gmail.com",
        kind: "email",
        copyValue: "pasuladurgaprasad18022009@gmail.com",
      },
      {
        label: "MOBILE",
        value: "906315507",
        href: "tel:906315507",
        kind: "phone",
        copyValue: "906315507",
      },
      {
        label: "GITHUB",
        value: "github.com/DURGAPRASADPASULA",
        href: "https://github.com/DURGAPRASADPASULA",
        kind: "github",
      },
      {
        label: "INSTAGRAM",
        value: "@durga_prasad__patel__pasula",
        href: "https://www.instagram.com/durga_prasad__patel__pasula/",
        kind: "instagram",
      },
      {
        label: "LEETCODE",
        value: "leetcode.com/u/durgaprasadpasula",
        href: "https://leetcode.com/u/durgaprasadpasula/",
        kind: "leetcode",
      },
      {
        label: "CODECHEF",
        value: "codechef.com/users/army_ants_58",
        href: "https://www.codechef.com/users/army_ants_58",
        kind: "codechef",
      },
      {
        label: "HACKERRANK",
        value: "hackerrank.com/profile/gamingwithdurga7",
        href: "https://www.hackerrank.com/profile/gamingwithdurga7",
        kind: "hackerrank",
      },
    ] satisfies ContactLinkItem[],
  },
};
