import { motion } from "framer-motion";
import { ExternalLink, Github, GraduationCap, Linkedin, Mail, MapPin, Users } from "lucide-react";
import { education, experience, leadership, profile, projects, toolkit } from "./data";

const fadeUp = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const KIND_STYLES = {
  iOS: "text-sky-300 border-sky-900 bg-sky-950/40",
  "Full stack": "text-violet-300 border-violet-900 bg-violet-950/40",
  "Back end": "text-emerald-300 border-emerald-900 bg-emerald-950/40",
  "Front end": "text-pink-300 border-pink-900 bg-pink-950/40",
  Python: "text-amber-300 border-amber-900 bg-amber-950/40",
};

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-20 border-b border-zinc-800 bg-zinc-950/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-semibold tracking-wide">
            {profile.name}
          </a>
          <div className="flex items-center gap-4 text-sm text-zinc-300">
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#experience" className="hover:text-white">Experience</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </nav>
      </header>

      <section id="top" className="mx-auto max-w-6xl px-5 pb-6 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid gap-8 md:grid-cols-3"
        >
          <div className="md:col-span-2">
            <h1 className="text-3xl font-semibold leading-tight md:text-4xl">{profile.headline}</h1>
            <p className="mt-4 max-w-2xl text-zinc-300">{profile.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
              <ContactButton href={`mailto:${profile.email}`} icon={<Mail size={16} />} label={profile.email} />
              <ContactButton href={profile.linkedin} icon={<Linkedin size={16} />} label="LinkedIn" external />
              <ContactButton href={profile.github} icon={<Github size={16} />} label="GitHub" external />
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
              <MapPin size={14} /> {profile.location}
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4">
            <h2 className="font-medium">Toolkit</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-zinc-300">
              {toolkit.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="text-xl font-semibold">Projects</h2>
        <p className="mt-1 text-sm text-zinc-400">Every project has tests and CI. Live demos where it makes sense.</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <motion.article key={p.name} {...fadeUp} className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] ${KIND_STYLES[p.kind] ?? "border-zinc-800 text-zinc-300"}`}>
                    {p.kind}
                  </span>
                  <h3 className="mt-2 font-medium leading-tight">{p.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" title={`${p.name} live demo`} aria-label={`${p.name} live demo`}>
                      <ExternalLink size={18} className="text-zinc-300 hover:text-white" />
                    </a>
                  )}
                  <a href={p.repo} target="_blank" rel="noreferrer" title={`${p.name} on GitHub`} aria-label={`${p.name} on GitHub`}>
                    <Github size={18} className="text-zinc-300 hover:text-white" />
                  </a>
                </div>
              </div>
              <p className="mt-2 flex-1 text-sm text-zinc-300">{p.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-300">
                    {s}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="text-xl font-semibold">Experience</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {experience.map((e) => (
            <motion.article key={`${e.org}-${e.when}`} {...fadeUp} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4">
              <h3 className="font-medium leading-tight">{e.title}</h3>
              <p className="text-sm text-zinc-300">{e.org}</p>
              <p className="mt-1 text-xs text-zinc-400">{e.when}</p>
              <ul className="mt-3 space-y-2">
                {e.bullets.map((b) => (
                  <li key={b} className="text-sm leading-6 text-zinc-300">• {b}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <motion.article {...fadeUp} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4">
            <h3 className="flex items-center gap-2 font-medium">
              <GraduationCap size={16} /> Education
            </h3>
            <p className="mt-2 text-sm text-zinc-300">{education.school}</p>
            <p className="text-sm text-zinc-400">
              {education.degree} · {education.when}
            </p>
          </motion.article>
          <motion.article {...fadeUp} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4">
            <h3 className="flex items-center gap-2 font-medium">
              <Users size={16} /> Leadership
            </h3>
            <ul className="mt-2 space-y-1.5">
              {leadership.map((l) => (
                <li key={l.title} className="text-sm text-zinc-300">
                  {l.title}
                  <span className="block text-xs text-zinc-400">{l.note}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="text-xl font-semibold">Get in touch</h2>
        <p className="mt-2 text-sm text-zinc-300">I'm looking for entry level software engineering roles starting after May 2027.</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <ContactButton href={`mailto:${profile.email}`} icon={<Mail size={16} />} label="Email me" />
          <ContactButton href={profile.linkedin} icon={<Linkedin size={16} />} label="LinkedIn" external />
        </div>
      </section>

      <footer className="border-t border-zinc-900 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind, and framer-motion.
      </footer>
    </div>
  );
}

function ContactButton({ href, icon, label, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="inline-flex items-center gap-2 rounded-2xl border border-zinc-800 px-4 py-2 hover:bg-zinc-900"
    >
      {icon} {label}
    </a>
  );
}
