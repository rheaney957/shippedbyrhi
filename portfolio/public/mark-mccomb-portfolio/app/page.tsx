import { Activity, Award, ExternalLink, FlaskConical, Gauge, Github, GraduationCap, Linkedin, Mail, MapPin, Rocket, ShieldCheck, Users } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Section } from "@/components/Section";
import { about, approach, certifications, education, experience, profile, projects, skills } from "@/lib/data";

const approachIcons = [FlaskConical, Gauge, Rocket, ShieldCheck, Activity, Users];

const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "LinkedIn", value: "mark-mccomb-40203251", href: profile.linkedin, Icon: Linkedin },
  ...(profile.github ? [{ label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github, Icon: Github }] : []),
  { label: "Location", value: profile.location, href: "", Icon: MapPin },
];

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-sky-400 focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />

        <Section id="about" title="About">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div className="max-w-prose space-y-4 leading-relaxed">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {about.focus.map(([t, d]) => (
                <li key={t} className="glass p-5">
                  <h3 className="font-medium text-white">{t}</h3>
                  <p className="mt-1 text-sm text-slate-400">{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <h3 className="mt-16 text-xl font-semibold text-white">How I work</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {approach.map(([t, d], i) => {
              const Icon = approachIcons[i % approachIcons.length];
              return (
                <li key={t} className="flex gap-3">
                  <Icon size={20} className="mt-0.5 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <h4 className="font-medium text-white">{t}</h4>
                    <p className="mt-1 text-sm text-slate-400">{d}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="skills" title="Technical skills">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <li key={s.group} className="glass p-6">
                <h3 className="font-medium text-white">{s.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => <li key={i} className="chip">{i}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="relative space-y-14 border-l border-white/10 pl-8">
            {experience.map((x) => (
              <li key={x.company} className="relative">
                <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-sky-400 ring-4 ring-ink" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl font-semibold text-white">{x.role} at {x.company}</h3>
                  <p className="text-sm text-slate-400">{x.period}, {x.location}</p>
                </div>
                <p className="mt-2 max-w-3xl">{x.summary}</p>
                <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 marker:text-sky-400">
                  {x.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {x.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Selected work">
          <ul className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <li key={p.name} className="glass flex flex-col p-6 transition-colors hover:border-sky-400/40">
                <p className="text-sm text-violet-300">{p.kind}</p>
                <h3 className="mt-1 text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3">{p.description}</p>
                <p className="mt-3 text-sm"><span className="font-medium text-white">Problem: </span>{p.problem}</p>
                <p className="mt-4 text-sm font-medium text-white">Key engineering decisions</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm marker:text-sky-400">
                  {p.decisions.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                {(p.repo || p.demo) && (
                  <div className="mt-5 flex gap-4 text-sm">
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sky-300 hover:underline"><Github size={15} aria-hidden="true" /> Repository</a>}
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sky-300 hover:underline"><ExternalLink size={15} aria-hidden="true" /> Live demo</a>}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education and certifications">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="glass flex gap-4 p-6">
              <GraduationCap size={24} className="shrink-0 text-sky-400" aria-hidden="true" />
              <div>
                <h3 className="font-medium text-white">{education.degree}</h3>
                <p>{education.school}</p>
                <p className="mt-1 text-sm text-slate-400">{education.period}, {education.grade}</p>
              </div>
            </div>
            <ul className="glass space-y-4 p-6">
              {certifications.map(([name, note]) => (
                <li key={name} className="flex gap-4">
                  <Award size={24} className="shrink-0 text-violet-300" aria-hidden="true" />
                  <div>
                    <h3 className="font-medium text-white">{name}</h3>
                    <p className="text-sm text-slate-400">{note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="max-w-sm leading-relaxed">Hiring for a backend role, or want to talk through a problem? Send a message and I will reply by email.</p>
              <ul className="mt-6 space-y-4">
                {contacts.map(({ label, value, href, Icon }) => (
                  <li key={label} className="flex items-center gap-3">
                    <Icon size={18} className="text-sky-400" aria-hidden="true" />
                    <span className="sr-only">{label}: </span>
                    {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:text-white hover:underline">{value}</a> : <span>{value}</span>}
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>
      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
