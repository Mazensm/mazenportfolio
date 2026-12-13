import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase, Check, Github, GraduationCap, Linkedin, Mail, MapPin, Users } from "lucide-react";
import { about, education, experience, leadership, profile, projects, stats, toolkit } from "./data";

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

const KIND_STYLES = {
  iOS: "text-sky-300 border-sky-800/70 bg-sky-950/50",
  "Full stack": "text-violet-300 border-violet-800/70 bg-violet-950/50",
  "Back end": "text-emerald-300 border-emerald-800/70 bg-emerald-950/50",
  "Front end": "text-pink-300 border-pink-800/70 bg-pink-950/50",
  Python: "text-amber-300 border-amber-800/70 bg-amber-950/50",
  AI: "text-emerald-200 border-teal-700/70 bg-teal-950/50",
};

const FILTERS = ["All", ...Array.from(new Set(projects.map((p) => p.kind)))];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) => filter === "All" || p.kind === filter);
  const featured = visible.filter((p) => p.featured);
  const more = visible.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-sky-500/30">
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.14),transparent_60%)]" />

      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-semibold tracking-wide">{profile.name}</a>
          <div className="flex items-center gap-5 text-sm text-zinc-300">
            <a href="#about" className="hidden hover:text-white sm:inline">About</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#experience" className="hidden hover:text-white sm:inline">Experience</a>
            <a href="#contact" className="rounded-full bg-white px-3 py-1.5 font-medium text-zinc-900 hover:bg-zinc-200">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 md:pt-24">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-800/60 bg-emerald-950/40 px-3 py-1 text-xs text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open to new grad roles · {education.when.replace("Expected ", "")}
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
            Hi, I'm Mazen.
            <span className="block bg-gradient-to-r from-sky-300 via-violet-300 to-pink-300 bg-clip-text text-transparent">
              {profile.headline}.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-medium text-zinc-900 hover:bg-zinc-200">
              See my projects <ArrowRight size={16} />
            </a>
            <ContactButton href={profile.github} icon={<Github size={16} />} label="GitHub" external />
            <ContactButton href={profile.linkedin} icon={<Linkedin size={16} />} label="LinkedIn" external />
            <ContactButton href={`mailto:${profile.email}`} icon={<Mail size={16} />} label="Email" />
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
            <MapPin size={14} /> {profile.location}
          </p>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
              <dt className="text-sm text-zinc-400">{s.label}</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14">
        <div className="grid gap-10 md:grid-cols-5">
          <motion.div {...fadeUp} className="md:col-span-3">
            <SectionTitle eyebrow="About me" title="What I build and how I work" />
            <div className="mt-5 space-y-4 leading-relaxed text-zinc-300">
              {about.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-sky-900/60 bg-sky-950/30 p-4 text-sm text-sky-100">
              <span className="font-medium">Looking for:</span> {profile.lookingFor}
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="md:col-span-2">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
              <h3 className="font-medium">Toolkit</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {toolkit.map((t) => (
                  <li key={t} className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-sm text-zinc-300">{t}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="Projects"
            title="Things I've built"
            subtitle="Click any project to open its code on GitHub. Every one has tests and CI."
          />
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-3 py-1 text-sm transition ${
                  filter === f ? "border-white bg-white text-zinc-900" : "border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {featured.length > 0 && (
            <motion.div key={`featured-${filter}`} layout className="mt-8 grid gap-5 md:grid-cols-2">
              {featured.map((p) => (
                <ProjectCard key={p.name} project={p} large />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {more.length > 0 && (
          <>
            <h3 className="mt-12 text-sm font-medium uppercase tracking-wider text-zinc-400">More projects</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-3">
              {more.map((p) => (
                <ProjectCard key={p.name} project={p} />
              ))}
            </div>
          </>
        )}

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
        >
          <Github size={16} /> See everything on github.com/Mazensm <ArrowUpRight size={14} />
        </a>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14">
        <SectionTitle eyebrow="Experience" title="Where I've worked" />
        <ol className="mt-8 space-y-5 border-l border-zinc-800 pl-6">
          {experience.map((e) => (
            <motion.li key={`${e.org}-${e.when}`} {...fadeUp} className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium">
                  {e.title} <span className="text-zinc-400">· {e.org}</span>
                </h3>
                <span className="text-sm text-zinc-400">{e.when}</span>
              </div>
              <ul className="mt-2 space-y-1.5">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm leading-6 text-zinc-300">
                    <Briefcase size={14} className="mt-1 shrink-0 text-zinc-500" /> {b}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <motion.article {...fadeUp} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
            <h3 className="flex items-center gap-2 font-medium"><GraduationCap size={16} /> Education</h3>
            <p className="mt-2 text-zinc-300">{education.school}</p>
            <p className="text-sm text-zinc-400">{education.degree} · {education.when}</p>
          </motion.article>
          <motion.article {...fadeUp} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
            <h3 className="flex items-center gap-2 font-medium"><Users size={16} /> Leadership</h3>
            <ul className="mt-2 space-y-2">
              {leadership.map((l) => (
                <li key={l.title} className="text-zinc-300">
                  {l.title}
                  <span className="block text-sm text-zinc-400">{l.note}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <motion.div {...fadeUp} className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 md:p-12">
          <h2 className="text-3xl font-semibold tracking-tight">Let's talk.</h2>
          <p className="mt-3 max-w-xl text-zinc-300">
            I'm looking for entry-level software engineering roles starting after I graduate in May 2027. The fastest way to reach me is email.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-medium text-zinc-900 hover:bg-zinc-200">
              <Mail size={16} /> {profile.email}
            </a>
            <ContactButton href={profile.linkedin} icon={<Linkedin size={16} />} label="LinkedIn" external />
            <ContactButton href={profile.github} icon={<Github size={16} />} label="GitHub" external />
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-zinc-900 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile.name} · Built with React, Tailwind and framer-motion ·{" "}
        <a href="https://github.com/Mazensm/mazenportfolio" target="_blank" rel="noreferrer" className="underline hover:text-zinc-300">
          source
        </a>
      </footer>
    </div>
  );
}

/**
 * The whole card is one big link to the repo (a "stretched link" covering the card), so
 * recruiters can click anywhere. The live demo button sits above it as its own link.
 */
function ProjectCard({ project: p, large }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      exit={{ opacity: 0 }}
      className="group relative flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900/80 focus-within:border-sky-500"
    >
      <a
        href={p.repo}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${p.name} on GitHub`}
        className="absolute inset-0 z-0 rounded-2xl focus:outline-none"
      />
      <div className="pointer-events-none relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <span className={`rounded-full border px-2.5 py-0.5 text-xs ${KIND_STYLES[p.kind] ?? "border-zinc-800 text-zinc-300"}`}>{p.kind}</span>
          <ArrowUpRight size={20} className="text-zinc-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
        </div>
        <h3 className={`mt-3 font-semibold tracking-tight ${large ? "text-2xl" : "text-lg"}`}>{p.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{p.blurb}</p>
        {large && p.highlights && (
          <ul className="mt-4 space-y-1.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-zinc-300">
                <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" /> {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 text-xs text-zinc-400">{s}</span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3 pt-1 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-white">
            <Github size={15} /> View code
          </span>
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto relative z-10 inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 px-2.5 py-1 font-medium text-sky-300 hover:bg-sky-500/25"
            >
              Try it live <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div>
      <p className="text-sm font-medium uppercase tracking-wider text-sky-400">{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h2>
      {subtitle && <p className="mt-2 text-zinc-400">{subtitle}</p>}
    </div>
  );
}

function ContactButton({ href, icon, label, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2.5 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-900"
    >
      {icon} {label}
    </a>
  );
}
