import type { Project } from "../types/projects";
import {
  Bot,
  CircleFadingPlayIcon,
  CloudLightning,
  HardDriveIcon,
  KeyRound,
} from "lucide-react";

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "CloudShift",
    period: {
      start: "Nov 2025",
      end: "Jan 2026",
    },
    link: "https://github.com/iamsayedanowar/CloudShift",
    skills: [
      "Open Source",
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Appwrite",
      "ImageKit",
      "Vercel",
    ],
    image: "/project-ss/CloudShift.png",
    description: `A cloud drive built for images using Appwrite and ImageKit. Accounts get isolated storage, media previews, and URL-based AI edits without duplicating files.
- Isolates accounts via Appwrite with 100 MB quotas.
- Uploads entire directory trees concurrently while keeping every nested path intact.
- Applies background removal, drop shadows, retouching, and upscaling via URL.
- Moves or copies selected files across directories.
- Keeps deleted files and folders recoverable inside a bin for seven days.

[Visit site](https://cloud-shift.vercel.app)
`,
    icon: <HardDriveIcon />,
    isExpanded: true,
  },
  {
    id: "02",
    title: "MonoWeather",
    period: {
      start: "Oct 2026",
      end: "Dec 2026",
    },
    link: "https://github.com/iamsayedanowar/MonoWeather",
    skills: [
      "Open Source",
      "React",
      "Vite",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack",
      "OpenWeather",
      "MapLibre GL",
      "mapcn",
      "Cloudflare",
    ],
    image: "/project-ss/MonoWeather.png",
    description: `A monochrome React and TypeScript weather dashboard reading OpenWeatherMap directly in the browser. It combines atmospheric metrics, air quality, interactive maps, and charts.
- Includes Cmd+K city search, browser geolocation, saved favorites, and persistent unit settings.
- Calculates Beaufort wind ratings and daylight progress.
- Plots forecasts across seven metrics with toggleable area charts.
- Swaps MapLibre GL vector basemaps between light and dark themes.
- Rates air quality across eight measured atmospheric pollutants.

[Visit site](https://mono-weather.pages.dev)
`,
    icon: <CloudLightning />,
    isExpanded: false,
  },
  {
    id: "03",
    title: "EliteMentor",
    period: {
      start: "Jun 2025",
      end: "Sep 2025",
    },
    link: "https://github.com/iamsayedanowar/EliteMentor",
    skills: [
      "Open Source",
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "Tailwind CSS",
      "Neon",
      "Better Auth",
      "Stripe",
      "Tigris",
      "Arcjet",
    ],
    image: "/project-ss/EliteMentor.png",
    description: `A Next.js learning platform backed by PostgreSQL, Prisma, and Stripe. Instructors publish chaptered video courses with Tigris uploads, Tiptap notes, and Arcjet protection.
- Authenticates users via Better Auth Google OAuth.
- Activates course enrollments after verified Stripe Checkout webhook events.
- Uploads thumbnails and 1 GB videos directly to Tigris storage.
- Lets admins reorder chapters and lessons using dnd-kit inside Prisma database transactions.
- Guards auth and upload routes with Arcjet limits.

[Visit site](https://elitementorr.vercel.app)
`,
    icon: <CircleFadingPlayIcon />,
    isExpanded: false,
  },
  {
    id: "04",
    title: "LexaAI",
    period: {
      start: "Jan 2025",
      end: "Mar 2025",
    },
    link: "https://github.com/iamsayedanowar/LexaAI",
    skills: [
      "Open Source",
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Motion",
      "Appwrite",
      "OpenRouter",
      "Vercel",
    ],
    image: "/project-ss/LexaAI.png",
    description: `A self-hosted multimodal AI chat app built with React and Appwrite. It proxies 12 free OpenRouter models with automatic fallback and file attachments.
- Filters 12 free models with automatic 429 fallback.
- Accepts clipboard or file uploads up to 15 MB across images and code.
- Cancels active model completions midstream using AbortController.
- Renders Prism code blocks and Markdown tables with CSV exports.
- Exports chats to PDF, Word, or Markdown and reads replies aloud.

[Visit site](https://llexaai.vercel.app)
`,
    icon: <Bot />,
    isExpanded: false,
  },
  {
    id: "05",
    title: "PassPlex",
    period: {
      start: "Nov 2026",
      end: "Dec 2026",
    },
    link: "https://github.com/iamsayedanowar/PassPlex",
    skills: [
      "Open Source",
      "React",
      "Vite",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "CSPRNG",
      "Netlify",
    ],
    image: "/project-ss/PassPlex.png",
    description: `A browser-only credential studio using Web Crypto entropy and rejection sampling to prevent modulo bias. Secrets stay in memory with zero network calls.
- Generates 4 to 512 character passwords using six presets.
- Builds 2 to 16 word Diceware passphrases with case controls and custom separators.
- Exports batches as TXT, CSV, or JSON.
- Audits passwords via Shannon entropy, breach checks, and crack estimates.
- Copies secrets formatted as .env, JSON, shell, or SQL via keyboard shortcuts.

[Visit site](https://passplex.netlify.app)
`,
    icon: <KeyRound />,
    isExpanded: false,
  },
];
