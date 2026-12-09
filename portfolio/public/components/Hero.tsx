"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

const lines: [string, string][] = [
  ["text-slate-500", "// illustrative example"],
  ["text-violet-400", "@RestController"],
  ["text-violet-400", '@RequestMapping("/api/v1/roles")'],
  ["text-slate-200", "class RoleController {"],
  ["text-violet-400", "  @PreAuthorize(\"hasAuthority('roles:write')\")"],
  ["text-violet-400", "  @PostMapping"],
  ["text-slate-200", "  ResponseEntity<RoleDto> create("],
  ["text-slate-200", "      @Valid @RequestBody CreateRole req) {"],
  ["text-sky-300", "    return ResponseEntity.status(201)"],
  ["text-sky-300", "        .body(service.create(req));"],
  ["text-slate-200", "  }"],
  ["text-slate-200", "}"],
];

const socials = [
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  ...(profile.github ? [{ href: profile.github, label: "GitHub", Icon: Github }] : []),
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
];

export function Hero() {
  const reduce = useReducedMotion();
  // The one orchestrated moment: the code card writes itself line by line.
  const line = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, x: -6 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.3 + i * 0.09, duration: 0.25 } };

  return (
    <section id="home" className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-14 px-5 py-16 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
          {profile.name}
          <span className="mt-2 block bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-3xl text-transparent sm:text-5xl">
            {profile.title}
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.cv} download className="btn bg-sky-400 text-ink hover:bg-sky-300">
            <Download size={16} aria-hidden="true" /> Download CV (PDF)
          </a>
          <a href="#contact" className="btn border border-white/15 text-white hover:bg-white/5">
            Contact me
          </a>
        </div>
        <ul className="mt-6 flex gap-4">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-slate-400 transition-colors hover:text-sky-300">
                <Icon size={22} />
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
          {profile.stats.map(([value, label]) => (
            <li key={label}>
              <p className="text-2xl font-semibold text-white">{value}</p>
              <p className="mt-1 text-xs text-slate-400">{label}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative" aria-hidden="true">
        <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-sky-500/20 to-violet-500/20 blur-2xl" />
        <div className="glass overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="ml-3 font-mono text-xs text-slate-400">RoleController.java</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
            <code>
              {lines.map(([color, text], i) => (
                <motion.span key={i} className={`block whitespace-pre ${color}`} {...line(i)}>
                  {text}
                </motion.span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
