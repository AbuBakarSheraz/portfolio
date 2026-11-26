// app/page.tsx
// Portfolio landing page: Next.js (App Router) + Tailwind CSS
// Photo: public/abubakar.jpg
// Search for "TODO" and replace the LinkedIn / GitHub / Medium URLs.

import Image from "next/image";
import { Syne, Instrument_Sans, JetBrains_Mono } from "next/font/google";

const display = Syne({ subsets: ["latin"] });
const body = Instrument_Sans({ subsets: ["latin"] });
const mono = JetBrains_Mono({ subsets: ["latin"] });

const links = {
  email: "sheraazdev@gmail.com",
  linkedin: "https://www.linkedin.com/in/TODO", // TODO
  github: "https://github.com/TODO", // TODO
  medium: "https://medium.com/@TODO", // TODO
};

// A few small custom styles (animations and the photo fade) that Tailwind can't do without config.
const css = `
  @keyframes dash { to { stroke-dashoffset: -16; } }
  .dash { stroke-dasharray: 4 4; animation: dash 1.4s linear infinite; }
  .photo-fade {
    -webkit-mask-image: radial-gradient(ellipse 72% 68% at 50% 40%, black 55%, transparent 100%);
    mask-image: radial-gradient(ellipse 72% 68% at 50% 40%, black 55%, transparent 100%);
  }
  .grid-bg {
    background-image:
      linear-gradient(rgba(148, 163, 184, 0.09) 1px, transparent 1px),
      linear-gradient(90deg, rgba(148, 163, 184, 0.09) 1px, transparent 1px);
    background-size: 48px 48px;
    -webkit-mask-image: linear-gradient(to bottom, black 55%, transparent 100%);
    mask-image: linear-gradient(to bottom, black 55%, transparent 100%);
  }
  @media (prefers-reduced-motion: reduce) { .dash { animation: none; } }
`;

// Portrait annotation: x and y are percentages inside the photo box.
const heroNodes = [
  { label: "appnanc.org", note: "Members, events, tickets", url: "https://appnanc.org", x: 24, y: 28 },
  { label: "fjmcaana.org", note: "Alumnae association site", url: "https://fjmcaana.org", x: 76, y: 60 },
  { label: "caryphysician.com", note: "Primary care practice", url: "https://caryphysician.com", x: 30, y: 86 },
];

const projects = [
  {
    name: "APPNA North Carolina",
    url: "https://appnanc.org",
    label: "appnanc.org",
    role: "Full-stack developer, remote contract",
    period: "Jan 2025 to Oct 2025",
    summary:
      "The membership and events platform for the North Carolina chapter of APPNA. Members join, pay, buy event tickets and manage their profiles, while chapter staff run everything from one admin panel.",
    built: [
      "Membership registration and member management",
      "Event management, ticketing and sponsorships",
      "Online payments with Square",
      "Admin panel and CI/CD to a VPS",
    ],
    stack: ["Next.js", "NestJS", "Prisma", "TypeScript", "Tailwind CSS"],
    panel: "bg-blue-700",
    soft: "bg-blue-600",
    mock: "ticket",
  },
  {
    name: "FJMCAANA",
    url: "https://fjmcaana.org",
    label: "fjmcaana.org",
    role: "Website development",
    period: "2025",
    summary:
      "The public website of the Fatima Jinnah Medical College Alumnae Association of North America, a network of women physicians. It had to feel professional, load fast and be easy to find on search engines.",
    built: [
      "Accessible, responsive interface from a reusable component set",
      "SEO-focused structure and metadata",
      "Performance-minded Next.js architecture",
      "Structured content that is easy to keep up to date",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    panel: "bg-rose-700",
    soft: "bg-rose-600",
    mock: "members",
  },
  {
    name: "Cary Physicians Primary Care",
    url: "https://caryphysician.com",
    label: "caryphysician.com",
    role: "Software engineer, remote",
    period: "Aug 2024 to Oct 2025",
    summary:
      "The website and web application for a primary care practice in North Carolina. I built it, host it, and work on getting patients to find it.",
    built: [
      "Web application with React.js, Node.js and MySQL",
      "Hosting and server management",
      "SEO work to improve search ranking",
      "Google Ads campaigns to promote the practice",
    ],
    stack: ["React.js", "Node.js", "MySQL", "SEO", "Google Ads"],
    panel: "bg-teal-700",
    soft: "bg-teal-600",
    mock: "clinic",
  },
];

const otherProjects = [
  {
    name: "DearOne",
    role: "Backend development and VPS deployment",
    text: "A memory management and sharing app for relatives. I built the backend with Node.js, Express and MySQL and deployed it to a VPS.",
  },
  {
    name: "WhiteSwan Capital",
    role: "Frontend engineer",
    text: "Built the React frontend, owned project setup and deployment on Replit, and added dynamic page titles to every view with React Helmet.",
  },
];

const experience = [
  {
    title: "Software Development Engineer",
    company: "Alachisoft",
    period: "Sep 2025 to present",
    points: [
      "Develop core components of NCache, a distributed caching platform: clustering, state transfer, serialization, and LDAP-based authentication and authorization.",
      "Designed and built an in-house Certificate Authority that generates, issues and manages digital certificates for secure communication.",
      "Implemented end-to-end TLS across NCache communication channels, supporting internally issued and externally provided certificates and the authentication scenarios around them.",
      "Built RESTful APIs in ASP.NET that expose PowerShell operations over HTTP, removing direct RPC dependencies and enabling a lightweight PowerShell client.",
      "Handle software packaging for NCache: Windows installers (.msi) built with Advanced Installer, Linux setup archives (tar.gz), and Docker.",
    ],
  },
  {
    title: "Full-Stack Web Developer, remote contract",
    company: "APPNA North Carolina Chapter",
    period: "Jan 2025 to Oct 2025",
    points: [
      "Built and deployed full-stack features with NestJS, Prisma and Next.js, with CI/CD on a VPS.",
      "Implemented the membership registration and member management modules.",
      "Implemented event management and ticket management.",
      "Developed and maintained admin panel features and workflows.",
    ],
  },
  {
    title: "Software Engineer, remote",
    company: "Cary Physicians Primary Care",
    period: "Aug 2024 to Oct 2025",
    points: [
      "Delivered web application solutions with React.js, Node.js and MySQL.",
      "Managed web hosting, improved search ranking through SEO and promoted the business with Google Ads.",
    ],
  },
  {
    title: "Frontend Web Development Intern",
    company: "Spark Solutionz",
    period: "Jul 2024 to Aug 2024",
    points: [
      "Learned responsive design principles and API integration from a mentor.",
      "Built a complete admin panel together with backend developers and UI designers.",
    ],
  },
];

// The stack drawn as layers of a system, top of the request to the bottom.
const layers = [
  {
    name: "Interface",
    text: "What people see and click",
    items: ["Next.js App Router", "React.js", "TypeScript", "Tailwind CSS", "SEO"],
    color: "bg-blue-900",
    indent: "md:ml-0",
  },
  {
    name: "Application",
    text: "Business logic and APIs",
    items: ["NestJS", "Node.js and Express", "ASP.NET", "REST APIs", "Square payments"],
    color: "bg-blue-800",
    indent: "md:ml-8",
  },
  {
    name: "Data",
    text: "Storage and caching",
    items: ["Prisma", "MySQL", "Distributed caching", "Serialization", "State transfer"],
    color: "bg-blue-700",
    indent: "md:ml-16",
  },
  {
    name: "Security and delivery",
    text: "Keeping it safe and shipping it",
    items: ["TLS", "Certificate Authority", "LDAP", "CI/CD", "VPS deployment", "Git and GitHub"],
    color: "bg-blue-600",
    indent: "md:ml-24",
  },
  {
    name: "Packaging",
    text: "Getting the product onto machines",
    items: ["Advanced Installer (.msi)", "Linux setup (tar.gz)", "Docker"],
    color: "bg-sky-700",
    indent: "md:ml-32",
  },
  {
    name: "Languages",
    text: "What I write it in",
    items: ["C#", "C++", "JavaScript", "TypeScript", "PowerShell"],
    color: "bg-cyan-700",
    indent: "md:ml-40",
  },
];

const recognition = [
  { big: "4 years", title: "Class Representative", text: "Recognized by the department as Best CR of All Time at the University of Sargodha." },
  { big: "5th", title: "FAST-SOFTEC'25, Query Master", text: "Also shortlisted from my department in Web Development." },
  { big: "Top 10", title: "Namal University CODEX 2.0", text: "My team ranked in the top 10 among more than 50 teams." },
  { big: "3.67", title: "CGPA, BS Computer Science", text: "University of Sargodha, 2021 to 2025. Student of the Term." },
];

const focusDark =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";
const focusLight =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

/* ---------- Small preview mock-ups used in the project panels ---------- */

function BrowserFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl overflow-hidden bg-white shadow-2xl">
      <div className="flex items-center gap-3 bg-slate-200 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
        </div>
        <span className={`${mono.className} flex-1 truncate rounded bg-white px-3 py-1 text-xs text-slate-600`}>
          {label}
        </span>
      </div>
      <div className="p-5 bg-slate-50">{children}</div>
    </div>
  );
}

function TicketMock() {
  const qr = "1110111101010111011100010001101011001101001011101".split("");
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="h-3 w-24 rounded bg-slate-300" />
        <div className="flex gap-2">
          <div className="h-3 w-10 rounded bg-slate-200" />
          <div className="h-3 w-10 rounded bg-slate-200" />
        </div>
      </div>
      <div className="flex rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex-1 p-4">
          <p className="text-xs text-slate-500">Event ticket</p>
          <p className={`${display.className} text-xl font-bold text-slate-900`}>Chapter event</p>
          <div className="mt-3 h-2 w-32 rounded bg-slate-200" />
          <div className="mt-2 h-2 w-24 rounded bg-slate-200" />
          <span className="inline-block mt-4 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Paid
          </span>
        </div>
        <div className="flex items-center justify-center border-l-2 border-dashed border-slate-300 p-4">
          <div className="grid grid-cols-7 gap-0.5">
            {qr.map((cell, i) => (
              <span key={i} className={`w-2.5 h-2.5 ${cell === "1" ? "bg-slate-900" : "bg-white"}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        <div className="h-10 flex-1 rounded-md bg-blue-700" />
        <div className="h-10 flex-1 rounded-md bg-slate-200" />
      </div>
    </div>
  );
}

function MembersMock() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="h-3 w-24 rounded bg-slate-300" />
        <div className="flex gap-2">
          <div className="h-3 w-10 rounded bg-slate-200" />
          <div className="h-3 w-10 rounded bg-slate-200" />
          <div className="h-3 w-10 rounded bg-slate-200" />
        </div>
      </div>
      <div className="h-9 w-full rounded-md border border-slate-200 bg-white mb-4" />
      <div className="grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
            <span className="w-10 h-10 rounded-full bg-rose-200 shrink-0" />
            <span className="flex-1">
              <span className="block h-2.5 w-full rounded bg-slate-300" />
              <span className="block mt-2 h-2 w-2/3 rounded bg-slate-200" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClinicMock() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="h-3 w-24 rounded bg-slate-300" />
        <div className="h-7 w-20 rounded-md bg-teal-700" />
      </div>
      <div className="rounded-lg bg-teal-100 p-5">
        <div className="h-3 w-3/4 rounded bg-teal-700" />
        <div className="mt-2 h-3 w-1/2 rounded bg-teal-700" />
        <div className="mt-4 h-2 w-4/5 rounded bg-teal-300" />
        <div className="mt-6 h-8 w-28 rounded-md bg-teal-700" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border border-slate-200 bg-white p-3">
            <span className="block w-7 h-7 rounded-full bg-teal-200" />
            <span className="block mt-3 h-2 w-full rounded bg-slate-300" />
            <span className="block mt-2 h-2 w-2/3 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Mock({ type, label }: { type: string; label: string }) {
  return (
    <BrowserFrame label={label}>
      {type === "ticket" && <TicketMock />}
      {type === "members" && <MembersMock />}
      {type === "clinic" && <ClinicMock />}
    </BrowserFrame>
  );
}

/* ---------- Page ---------- */

export default function Home() {
  return (
    <main className={`${body.className} bg-slate-100 text-slate-800 selection:bg-cyan-200`}>
      <style>{css}</style>

      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur border-b border-slate-800">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className={`${display.className} text-xl font-bold text-white ${focusDark}`}>
           AbuBakar Sheraz
          </a>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8 text-sm text-slate-300">
              <a href="#work" className={`hover:text-cyan-300 ${focusDark}`}>Work</a>
              <a href="#about" className={`hover:text-cyan-300 ${focusDark}`}>About</a>
              <a href="#experience" className={`hover:text-cyan-300 ${focusDark}`}>Experience</a>
              <a href="#stack" className={`hover:text-cyan-300 ${focusDark}`}>Stack</a>
            </div>
            <a
              href="#contact"
              className={`text-sm font-semibold bg-cyan-300 text-slate-950 px-4 py-2 rounded-md hover:bg-cyan-200 ${focusDark}`}
            >
              Contact me
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative bg-slate-950 text-white overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />

        <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-8 lg:items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
              <span className="relative flex w-2.5 h-2.5">
                <span className="motion-safe:animate-ping absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </span>
              Software Engineer at Alachisoft, working on enterprise product NCache
            </p>

            <h1
              className={`${display.className} mt-8 text-4xl sm:text-6xl xl:text-7xl font-bold leading-tight tracking-tight break-words`}
            >
              I build the platforms organizations run on.
            </h1>

            <p className="mt-8 text-lg text-slate-300 max-w-xl leading-relaxed">
              I&apos;m Muhammad AbuBakar Sheraz, a Software Engineer at Alachisoft working on NCache, an enterprise
              distributed caching framework. I&apos;m a .NET developer and a full-stack developer with React and
              Next.js, and I build membership portals, ticketing and websites for associations in the USA.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#work"
                className={`bg-cyan-300 hover:bg-cyan-200 text-slate-950 font-semibold px-6 py-3 rounded-md ${focusDark}`}
              >
                See the live sites
              </a>
              <a
                href={`mailto:${links.email}`}
                className={`border border-slate-600 hover:border-cyan-300 text-white font-semibold px-6 py-3 rounded-md ${focusDark}`}
              >
                Email me
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-3">
              {[".NET developer", "React and Next.js", "Full-stack developer", "NCache, distributed caching"].map(
                (role) => (
                  <li
                    key={role}
                    className={`${mono.className} rounded border border-slate-700 px-3 py-1.5 text-sm text-slate-300`}
                  >
                    {role}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Portrait drawn as a small cluster: me in the middle, the sites I run around me */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md" style={{ aspectRatio: "3 / 4" }}>
              <Image
                src="/abubakar.jpg"
                alt="Muhammad AbuBakar Sheraz"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="photo-fade object-cover object-top"
              />

              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {heroNodes.map((node) => (
                  <line
                    key={node.label}
                    x1="50"
                    y1="58"
                    x2={node.x}
                    y2={node.y}
                    stroke="#67e8f9"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    className="dash"
                  />
                ))}
              </svg>

              {/* Hub */}
              <span
                className="absolute flex w-3 h-3 -translate-x-1/2 -translate-y-1/2"
                style={{ left: "50%", top: "58%" }}
                aria-hidden="true"
              >
                <span className="motion-safe:animate-ping absolute inline-flex w-full h-full rounded-full bg-cyan-300 opacity-70" />
                <span className="relative inline-flex w-3 h-3 rounded-full bg-cyan-300" />
              </span>
              <span
                className={`${mono.className} absolute -translate-x-1/2 -translate-y-1/2 rounded bg-cyan-300 px-2 py-0.5 text-xs font-medium text-slate-950`}
                style={{ left: "50%", top: "66%" }}
              >
                primary
              </span>

              {/* The three sites */}
              {heroNodes.map((node) => (
                <a
                  key={node.label}
                  href={node.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-slate-600 bg-slate-900/90 backdrop-blur px-3 py-2 hover:border-cyan-300 ${focusDark}`}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  <span className={`${mono.className} block text-xs text-white whitespace-nowrap`}>{node.label}</span>
                  <span className="block text-xs text-slate-400 whitespace-nowrap">{node.note}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="bg-slate-900 border-y border-slate-800 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
          <div className="border-l-4 border-cyan-300 pl-5">
            <h2 className={`${display.className} text-2xl font-bold`}>Enterprise software engineer</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              I work on NCache at Alachisoft: clustering, security, and shipping the product on Windows, Linux and
              Docker.
            </p>
          </div>
          <div className="border-l-4 border-cyan-300 pl-5">
            <h2 className={`${display.className} text-2xl font-bold`}>.NET developer</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              C#, ASP.NET and PowerShell tooling for a distributed caching framework used by .NET applications.
            </p>
          </div>
          <div className="border-l-4 border-cyan-300 pl-5">
            <h2 className={`${display.className} text-2xl font-bold`}>Full-stack developer</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              React and Next.js frontends with NestJS or Node.js backends for membership, payment and event platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Work: panels stack on top of each other as you scroll (desktop) */}
      <section id="work" className="bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-6 pt-8 pb-24">
          <h2 className={`${display.className} text-3xl md:text-5xl font-bold max-w-3xl leading-tight`}>
            Three live websites, each built end to end.
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl">
            Medical and professional organizations rely on these every day. Open any of them.
          </p>

          <div className="mt-14">
            {projects.map((project, index) => (
              <article
                key={project.url}
                className={`${project.panel} md:sticky rounded-3xl p-6 md:p-10 mb-10 grid lg:grid-cols-2 gap-10 items-center shadow-2xl`}
                style={{ top: 96 + index * 24 }}
              >
                <div className={index % 2 === 1 ? "lg:order-last" : ""}>
                  <p className="text-sm text-white/80">
                    {project.role}, {project.period}
                  </p>
                  <h3 className={`${display.className} mt-2 text-3xl md:text-4xl font-bold leading-tight`}>
                    {project.name}
                  </h3>
                  <p className="mt-4 text-white/90 leading-relaxed">{project.summary}</p>

                  <ul className="mt-5 flex flex-col gap-2 text-white/90">
                    {project.built.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className={`${project.soft} rounded px-3 py-1 text-sm text-white`}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block mt-8 rounded-md bg-white px-6 py-3 font-semibold text-slate-900 hover:bg-slate-200 ${focusDark}`}
                  >
                    Visit {project.label}
                  </a>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.label}`}
                  className={`block ${focusDark}`}
                >
                  <Mock type={project.mock} label={project.label} />
                </a>
              </article>
            ))}
          </div>

          <div className="mt-10 pt-12 border-t border-slate-800">
            <h3 className={`${display.className} text-2xl font-bold`}>Freelance projects</h3>
            <div className="mt-6 grid md:grid-cols-2 gap-10">
              {otherProjects.map((project) => (
                <div key={project.name}>
                  <p className="text-lg font-semibold text-white">{project.name}</p>
                  <p className="text-sm text-cyan-300">{project.role}</p>
                  <p className="mt-2 text-slate-400 leading-relaxed">{project.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
       <section id="experience" className="bg-white border-y border-slate-300">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className={`${display.className} text-3xl md:text-5xl font-bold text-slate-900`}>Experience</h2>

          <div className="mt-12">
            {experience.map((job) => (
              <div
                key={job.company + job.period}
                className="grid md:grid-cols-12 gap-6 md:gap-10 py-10 border-t border-slate-300"
              >
                <div className="md:col-span-4 md:sticky md:top-28 self-start">
                  <p className={`${mono.className} text-sm text-blue-700`}>{job.period}</p>
                  <h3 className={`${display.className} mt-2 text-2xl md:text-3xl font-bold text-slate-900 leading-tight`}>
                    {job.company}
                  </h3>
                  <p className="mt-1 text-slate-600">{job.title}</p>
                </div>
                <ul className="md:col-span-8 flex flex-col gap-3 text-slate-700 leading-relaxed">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-700 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack drawn as layers of a system */}
      <section id="stack" className="bg-blue-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className={`${display.className} text-3xl md:text-5xl font-bold max-w-3xl leading-tight`}>
            The stack, from the screen down to the server.
          </h2>
          <p className="mt-4 text-lg text-blue-200 max-w-2xl">
            I work on every layer of a product, so decisions at the top never surprise the bottom.
          </p>

          <div className="mt-12 flex flex-col gap-3">
            {layers.map((layer) => (
              <div
                key={layer.name}
                className={`${layer.color} ${layer.indent} rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-10`}
              >
                <div className="md:w-56 shrink-0">
                  <h3 className={`${display.className} text-xl font-bold`}>{layer.name}</h3>
                  <p className="text-sm text-blue-100">{layer.text}</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <li key={item} className="rounded bg-white/15 px-3 py-1 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition and education */}
      <section className="bg-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className={`${display.className} text-3xl md:text-5xl font-bold text-slate-900`}>
            Recognition and education
          </h2>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {recognition.map((item) => (
              <div key={item.title} className="border-l-4 border-blue-700 pl-5">
                <p className={`${display.className} text-4xl font-bold text-slate-900`}>{item.big}</p>
                <h3 className="mt-2 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <p className="mt-14 max-w-3xl text-slate-600 leading-relaxed">
            Coursework at the University of Sargodha included Programming Fundamentals, Object Oriented Programming,
            Data Structures and Algorithms, Discrete Structures, Operating Systems, Database Systems and Artificial
            Intelligence.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-12 gap-12">
            <h2
              className={`${display.className} lg:col-span-5 text-3xl md:text-5xl font-bold text-slate-900 leading-tight`}
            >
              Two kinds of engineering. One habit: finish things properly.
            </h2>
            <div className="lg:col-span-7">
              <p className="text-xl text-slate-700 leading-relaxed">
                I&apos;m a software engineer from Pakistan with a BS in Computer Science. Since 2024 I&apos;ve been
                building web applications for organizations in the USA, and since 2025 I&apos;ve been a .NET developer
                at Alachisoft, working on the core of NCache and on how it is packaged and shipped.
              </p>
              <dl className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-300 pt-8">
                <div>
                  <dt className="text-sm text-slate-500">Based in</dt>
                  <dd className="font-semibold text-slate-900">Pakistan</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Works with</dt>
                  <dd className="font-semibold text-slate-900">Teams and clients in the USA</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Languages</dt>
                  <dd className="font-semibold text-slate-900">Urdu, Punjabi, English</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Off the clock</dt>
                  <dd className="font-semibold text-slate-900">Audiobooks, astronomy, writing on Medium</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-slate-300 p-8 md:p-10">
              <h3 className={`${display.className} text-2xl md:text-3xl font-bold text-slate-900`}>
                Web platforms for organizations
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Membership portals, payment flows, event ticketing and public websites for medical and professional
                associations. I take them from database schema to a deployed site, and I keep them running.
              </p>
              <p className={`${mono.className} mt-6 text-sm text-blue-700`}>
                Next.js, NestJS, Prisma, payments, SEO
              </p>
            </div>
            <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-10">
              <h3 className={`${display.className} text-2xl md:text-3xl font-bold`}>
                Distributed systems and security
              </h3>
              <p className="mt-4 text-slate-300 leading-relaxed">
                At Alachisoft I work on NCache, an enterprise distributed caching framework for .NET applications. My
                work covers clustering, state transfer, serialization, LDAP authentication and TLS, and I package the
                product with Advanced Installer (.msi), Linux tar.gz setups and Docker.
              </p>
              <p className={`${mono.className} mt-6 text-sm text-cyan-300`}>
                C#, .NET, TLS, LDAP, Advanced Installer, Docker
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
     

      {/* Contact */}
      <section id="contact" className="bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-28">
          <h2 className={`${display.className} text-4xl md:text-6xl font-bold max-w-3xl leading-tight`}>
            Have something to build? Let&apos;s talk.
          </h2>
          <a
            href={`mailto:${links.email}`}
            className={`${display.className} inline-block mt-10 text-2xl sm:text-4xl md:text-5xl font-bold text-cyan-300 underline underline-offset-8 decoration-slate-600 hover:decoration-cyan-300 break-all ${focusDark}`}
          >
            {links.email}
          </a>
          <div className="mt-12 flex flex-wrap gap-8 text-slate-300">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 hover:text-white ${focusDark}`}>
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 hover:text-white ${focusDark}`}>
              GitHub
            </a>
            <a href={links.medium} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 hover:text-white ${focusDark}`}>
              Medium
            </a>
          </div>
        </div>
        <div className="border-t border-slate-800">
          <p className="max-w-6xl mx-auto px-6 py-6 text-sm text-slate-500">
            &copy; 2026 Muhammad AbuBakar Sheraz
          </p>
        </div>
      </section>
    </main>
  );
}