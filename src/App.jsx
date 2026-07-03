import React from "react";

const Icon = ({ path, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d={path} />
  </svg>
);

const icons = {
  sparkles:
    "M12 3l1.6 3.9L17.5 8.5l-3.9 1.6L12 14l-1.6-3.9L6.5 8.5l3.9-1.6L12 3zm6.2 9.8l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1zM5.8 14.2l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z",
  arrow: "M7 17L17 7M9 7h8v8",
  briefcase:
    "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M4 9h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9zm0 0l8 4 8-4",
  building:
    "M4 21V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14M9 21v-4h6v4M8 9h.01M12 9h.01M16 9h.01M8 13h.01M12 13h.01M16 13h.01M18 21V11h2a1 1 0 0 1 1 1v9",
  code: "M8 16l-4-4 4-4M16 8l4 4-4 4M14 4l-4 16",
  cpu: "M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M8 8h8v8H8z",
  external: "M7 17L17 7M10 7h7v7M5 5h6M5 5v6M19 19h-6M19 19v-6",
  graduation:
    "M3 8l9-4 9 4-9 4-9-4zm3 3.5v4.5c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5",
  globe:
    "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 0c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10c-2.5-2.7-4-6.2-4-10s1.5-7.3 4-10zm-9.5 8h19M2.5 14h19",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  monitor: "M4 5h16v11H4zM8 20h8M12 16v4",
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.7 9.8a16 16 0 0 0 6.5 6.5l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2z",
  radar: "M12 12l6-6M12 12a3 3 0 1 0 3 3M12 4a8 8 0 1 1-8 8M12 1a11 11 0 1 1-11 11",
  server: "M4 5h16v4H4zM4 15h16v4H4zM7 7h.01M7 17h.01M10 7h.01M10 17h.01",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z",
  terminal: "M4 17l6-5-6-5M12 19h8",
  user: "M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4z",
};

const deepBlue = "#0A2A7A";
const deepBlue2 = "#050816";

const projects = [
  {
    name: "Foyem Group",
    url: "https://www.foyem.com",
    category: "Corporate",
    description:
      "Corporate web presence with a clean professional layout, brand clarity, and modern business positioning.",
    thumb: "FG",
    lang: ["React", "Tailwind", "UI/UX"],
  },
  {
    name: "RCCG Dunamis Chapel",
    url: "https://www.rccgdunamischapel.org",
    category: "Ministry",
    description:
      "Faith-based digital experience designed for communication, visibility, and community engagement.",
    thumb: "RC",
    lang: ["WordPress", "CMS", "SEO"],
  },
  {
    name: "Brown Inspired",
    url: "https://www.browninspired.com",
    category: "Creative Brand",
    description:
      "A refined brand site focused on credibility, visual identity, and service presentation.",
    thumb: "BI",
    lang: ["Branding", "Web", "Design"],
  },
];

const experiences = [
  {
    role: "Admin & IT Manager",
    company: "CharterBridge Ventures Limited",
    period: "Apr 2025 – Present",
    responsibilities: [
      "Lead enterprise-wide IT operations aligned to business objectives.",
      "Design, deploy, and maintain secure infrastructure (networks, servers, endpoints, cloud).",
      "Cybersecurity frameworks: access control, endpoint protection, and data-loss prevention.",
      "Website management: hosting, uptime monitoring, security hardening, and updates.",
    ],
    achievements: [
      "Strengthened security posture via structured access control and monitoring.",
      "Improved operational efficiency through automation and optimization.",
    ],
    impact: [
      "Positioned IT as a strategic driver of business performance.",
      "Enabled secure and scalable operations across departments.",
    ],
  },
  {
    role: "Co-Founder | IT Support Specialist",
    company: "Fricanet Technologies",
    period: "Jan 2023 – Mar 2025",
    responsibilities: [
      "Co-led business operations, technology strategy, and service delivery.",
      "Delivered IT training programmes in web development, support, and digital tools.",
      "Mentored students and junior developers.",
    ],
    achievements: [
      "Built a structured tech training curriculum from scratch.",
      "Mentored learners into employable roles.",
    ],
    impact: [
      "Supported talent development across Nigeria’s tech ecosystem.",
      "Created a scalable learning and support model.",
    ],
  },
];

const skillBlocks = [
  {
    icon: icons.shield,
    title: "Cybersecurity",
    text: "Security awareness, access control, endpoint protection, risk management, governance-first delivery.",
  },
  {
    icon: icons.server,
    title: "IT Operations",
    text: "Infrastructure support, reliability, troubleshooting, uptime monitoring, and operational optimization.",
  },
  {
    icon: icons.globe,
    title: "Web & WordPress",
    text: "Website management, hosting oversight, CMS support, security hardening, updates and issue resolution.",
  },
  {
    icon: icons.code,
    title: "Programming",
    text: "Python, SQL, Git, Linux command line, and automation-focused problem solving.",
  },
  {
    icon: icons.cpu,
    title: "Systems Thinking",
    text: "Aligning technical execution with business goals, workflow efficiency, and scalable service delivery.",
  },
  {
    icon: icons.monitor,
    title: "Training & Support",
    text: "User support, onboarding, documentation, mentoring, and training delivery.",
  },
];

const certifications = [
  "Google IT Support Professional Certificate",
  "Google IT Automation with Python Professional Certificate",
  "Google UI/UX Design Professional Certification",
  "Google Project Management Professional Certification",
  "Google Cybersecurity Professional Certificate",
];

const SectionTitle = ({ eyebrow, title, text }) => (
  <div className="mb-10 md:mb-14">
    <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/90">
      <span className="inline-flex h-2 w-2 rounded-full bg-white/70" />
      {eyebrow}
    </div>
    <h2 className="mt-5 text-3xl font-black tracking-[-0.03em] text-white md:text-5xl">{title}</h2>
    <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70 md:text-base">{text}</p>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-[1.75rem] border border-white/10 bg-white/5 backdrop-blur ${className}`}
  >
    {children}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen text-white" style={{ background: `linear-gradient(180deg, ${deepBlue2} 0%, ${deepBlue2} 60%, ${deepBlue} 140%)` }}>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px);} }
      `}</style>

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(900px circle at 10% 0%, rgba(255,255,255,0.10), transparent 55%), radial-gradient(900px circle at 90% 10%, rgba(255,255,255,0.08), transparent 55%), radial-gradient(700px circle at 50% 100%, rgba(10,42,122,0.45), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.10) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 font-black">
              AA
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">Portfolio</div>
              <div className="text-sm font-bold text-white sm:text-base">Adeyemi Anifowose</div>
            </div>
          </div>
          <nav className="hidden gap-7 text-sm text-white/70 md:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#experience" className="transition hover:text-white">Experience</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#certifications" className="transition hover:text-white">Certifications</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <main className="relative">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
              <Icon path={icons.terminal} className="h-4 w-4" />
              Deep-blue • White • Corporate
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl">
              Adeyemi Anifowose
              <span className="mt-3 block text-white/80">IT leadership for secure, high-impact systems.</span>
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/70">
              Admin & IT Manager with experience across IT operations, system administration, web support, WordPress management, network/endpoint support, and cybersecurity-conscious execution.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/90 px-6 py-3.5 font-bold text-[#050816] transition hover:translate-y-[-1px]"
              >
                View Projects
                <Icon path={icons.arrow} className="h-4 w-4" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Experience
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ["8+", "Years in IT delivery"],
                ["11", "Featured client websites"],
                ["15+", "Certifications & training"],
                ["Top-Tier", "Recruiter-ready presentation"],
              ].map(([n, label], i) => (
                <div
                  key={n}
                  className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)]"
                  style={{ animation: "floaty 6s ease-in-out infinite", animationDelay: `${i * 0.15}s` }}
                >
                  <div className="text-3xl font-black">{n}</div>
                  <div className="mt-2 text-sm leading-6 text-white/70">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/60">Identity</div>
                <div className="mt-2 text-2xl font-black text-white">Adeyemi Anifowose</div>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                IT Manager
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Icon path={icons.shield} className="h-4 w-4" /> Security Layer
                </div>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Access control, endpoint protection, and governance-first delivery.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Icon path={icons.code} className="h-4 w-4" /> Code Layer
                </div>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Python/SQL/Git with automation and practical technical execution.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-white/60">Quick statements</div>
              <div className="mt-3 grid gap-2">
                {[
                  "Secure operations, always.",
                  "Readable systems, maintainable delivery.",
                  "Business-aligned IT governance.",
                ].map((t) => (
                  <div key={t} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/85">
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="About"
            title="Corporate clarity, practical depth."
            text="A professional profile built to be easy to scan, strong in structure, and consistent in value."
          />

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="p-7">
              <div className="flex items-center gap-3 text-lg font-bold text-white">
                <Icon path={icons.user} className="h-5 w-5" /> Professional Summary
              </div>
              <p className="mt-4 text-base leading-8 text-white/70">
                Accomplished IT professional with strong experience leading IT operations and delivering impactful systems. Background spans infrastructure support, web operations, digital transformation, and cybersecurity-conscious business support.
              </p>
              <p className="mt-4 text-base leading-8 text-white/70">
                Passionate about using technology to solve complex challenges and improve business efficiency—always practical, scalable, and easy for organizations to benefit from.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "System Administration",
                  "IT Operations",
                  "Cybersecurity",
                  "WordPress",
                  "Website Management",
                  "Digital Transformation",
                  "Risk Management",
                  "Python / SQL / Git",
                ].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/85">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-7">
              <div className="flex items-center gap-3 text-lg font-bold text-white">
                <Icon path={icons.radar} className="h-5 w-5" /> Focus Areas
              </div>
              <div className="mt-5 space-y-3">
                {[
                  "Secure enterprise IT operations",
                  "WordPress/CMS maintenance for production environments",
                  "Cross-functional business support with digital tools",
                  "Training, mentoring, and technical documentation",
                  "Business continuity, reliability, and performance optimization",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/85">
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Experience"
            title="Responsibilities, achievements, and impact."
            text="A clean timeline for readability—still detailed, but calmer and more corporate."
          />

          <div className="space-y-6">
            {experiences.map((job) => (
              <Card key={job.role} className="p-0 overflow-hidden">
                <div className="border-b border-white/10 bg-white/5 p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                        <Icon path={icons.briefcase} className="h-4 w-4" /> Experience
                      </div>
                      <div className="mt-4 text-2xl font-black text-white">{job.role}</div>
                      <div className="mt-2 text-sm font-semibold text-white/80">{job.company}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90">
                      {job.period}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 p-6 lg:grid-cols-3">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-white/90">
                      <Icon path={icons.server} className="h-4 w-4" /> Responsibilities
                    </div>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="ml-5 list-disc">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-white/90">
                      <Icon path={icons.sparkles} className="h-4 w-4" /> Achievements
                    </div>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
                      {job.achievements.map((item) => (
                        <li key={item} className="ml-5 list-disc">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-white/90">
                      <Icon path={icons.building} className="h-4 w-4" /> Impact
                    </div>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
                      {job.impact.map((item) => (
                        <li key={item} className="ml-5 list-disc">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Projects"
            title="Selected work with premium cards."
            text="Still content-first: clear title, description, and tags—no multi-color gradients."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group"
              >
                <div className="h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition hover:-translate-y-1">
                  <div className="border-b border-white/10 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                          {project.category}
                        </div>
                        <div className="mt-3 text-5xl font-black tracking-[-0.06em] text-white/95">
                          {project.thumb}
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                        <Icon path={icons.external} className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/70">
                      {project.description}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xl font-black text-white">{project.name}</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.lang.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white/90">
                      Visit project <Icon path={icons.arrow} className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Skills"
            title="Systems-first technical capability."
            text="Six focused blocks—clean spacing, consistent borders, and a calm deep-blue/white palette."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillBlocks.map((skill) => (
              <Card key={skill.title} className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon path={skill.icon} className="h-6 w-6" />
                  </div>
                  <div className="text-xl font-black text-white">{skill.title}</div>
                </div>
                <p className="mt-4 text-sm leading-7 text-white/70">{skill.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Certifications"
            title="Structured learning and authority."
            text="Badges designed for a clean corporate look (white + deep blue only)."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <div key={cert} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-xl border border-white/10 bg-white/5 p-2">
                    <Icon path={icons.graduation} className="h-5 w-5" />
                  </div>
                  <div className="text-sm font-medium leading-7 text-white/85">{cert}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Contact"
            title="Ready for premium IT and secure delivery."
            text="If you want a dependable IT leader who can align operations, security, and business outcomes—reach out."
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="p-7">
              <div className="flex items-center gap-3 text-lg font-bold text-white">
                <Icon path={icons.mail} className="h-5 w-5" /> Let’s Connect
              </div>
              <p className="mt-4 text-base leading-8 text-white/70">
                Open to meaningful IT, web, and cybersecurity-focused opportunities.
              </p>
              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.25em] text-white/60">Summary</div>
                <div className="mt-3 space-y-2 text-sm leading-6 text-white/80">
                  <div>• Secure operations</div>
                  <div>• Business awareness</div>
                  <div>• Web & systems support</div>
                  <div>• Governance + reliability</div>
                </div>
              </div>
            </Card>

            <div className="grid gap-4">
              <Card className="p-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                  <Icon path={icons.mail} className="h-4 w-4" /> anifowose.adeyemi@gmail.com
                </div>
              </Card>
              <Card className="p-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                  <Icon path={icons.phone} className="h-4 w-4" /> (+234) 8167342222
                </div>
              </Card>
              <Card className="p-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                  <Icon path={icons.globe} className="h-4 w-4" /> foyem.github.io
                </div>
              </Card>
              <Card className="p-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-white/90">
                  <Icon path={icons.external} className="h-4 w-4" /> Available for IT roles
                </div>
              </Card>
            </div>
          </div>
        </section>

        <footer className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <div className="border-t border-white/10 pt-8 text-sm text-white/60">
            © {new Date().getFullYear()} Adeyemi Anifowose. White + Deep Blue theme.
          </div>
        </footer>
      </main>
    </div>
  );
}

