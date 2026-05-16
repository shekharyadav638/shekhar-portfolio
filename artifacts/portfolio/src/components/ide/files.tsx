import * as React from "react";
import { createContext, useContext, useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  profile,
  experience,
  education,
  skills,
  projects,
  achievements,
  certifications,
} from "@/lib/portfolio-data";
import { C, Line, Tok, Kw, Str, Num, Prop, Cmt, Pn, Fn } from "./syntax";

/* ------------------------------------------------------------------ */
/* OpenFile context — lets rendered views switch the active tab        */
/* ------------------------------------------------------------------ */

export const OpenFileContext = createContext<(id: string) => void>(() => {});
export const useOpenFile = () => useContext(OpenFileContext);

/* ------------------------------------------------------------------ */
/* README.md — splash/welcome                                          */
/* ------------------------------------------------------------------ */

export const readmeRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Tok c={C.fn}># {profile.name}</Tok>
    </Line>
    <Line n={2} />
    <Line n={3}>
      <Tok c={C.comment}>&gt; {profile.tagline}</Tok>
    </Line>
    <Line n={4} />
    <Line n={5}>
      <Tok c={C.fn}>## Quick Facts</Tok>
    </Line>
    <Line n={6} />
    <Line n={7}>
      <Tok c={C.prop}>-</Tok> Role: <Tok c={C.string}>{profile.role}</Tok>
    </Line>
    <Line n={8}>
      <Tok c={C.prop}>-</Tok> Email: <Tok c={C.string}>{profile.email}</Tok>
    </Line>
    <Line n={9}>
      <Tok c={C.prop}>-</Tok> Phone: <Tok c={C.string}>{profile.phone}</Tok>
    </Line>
    <Line n={10}>
      <Tok c={C.prop}>-</Tok> Location:{" "}
      <Tok c={C.string}>{profile.location}</Tok>
    </Line>
    <Line n={11} />
    <Line n={12}>
      <Tok c={C.fn}>## How to navigate</Tok>
    </Line>
    <Line n={13} />
    <Line n={14}>
      Open any file from the <Tok c={C.string}>EXPLORER</Tok> on the left.
    </Line>
    <Line n={15}>
      The <Tok c={C.string}>OUTPUT</Tok> panel below shows the rendered result.
    </Line>
  </div>
);

export function ReadmeRendered() {
  const openFile = useOpenFile();
  const navItems: { id: string; label: string; sub: string; emoji: string }[] = [
    { id: "about.md", label: "About me", sub: "Who I am", emoji: "👋" },
    { id: "experience.json", label: "Experience", sub: "Where I've worked", emoji: "💼" },
    { id: "projects.tsx", label: "Projects", sub: "What I've built", emoji: "🚀" },
    { id: "skills.yaml", label: "Skills", sub: "Tech I use", emoji: "⚙️" },
    { id: "achievements.md", label: "Achievements", sub: "Wins & milestones", emoji: "🏆" },
    { id: "contact.tsx", label: "Contact me", sub: "Get in touch", emoji: "✉️" },
  ];
  return (
    <div className="px-6 py-8 sm:px-10 sm:py-12 max-w-4xl">
      <div className="mb-6 flex items-center gap-2 text-xs font-mono text-[#7d8590]">
        <span className="text-[#7ee787]">$</span>
        <span>cat README.md | glow</span>
      </div>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-mono"
      >
        <span className="text-[#7d8590]">{"<"}</span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#79c0ff] via-[#d2a8ff] to-[#ff7b72]">
          {profile.name.replace(" ", "")}
        </span>
        <span className="text-[#7d8590]">{" />"}</span>
      </motion.h1>
      <div className="mt-4 min-h-[2.5rem] font-mono text-base sm:text-xl text-[#a5d6ff]">
        <TypeAnimation
          sequence={[
            "$ Associate Software Developer",
            1500,
            "$ Backend Engineer",
            1500,
            "$ SaaS Architect",
            1500,
            "$ Full-Stack Engineer",
            1500,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
        />
      </div>
      <p className="mt-6 text-[#7d8590] max-w-2xl leading-relaxed text-sm sm:text-base">
        {profile.tagline}
      </p>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
        {[
          { k: "Years", v: "1+" },
          { k: "Projects", v: projects.length + "+" },
          { k: "DSA", v: "800+" },
          { k: "LC Rating", v: "1900+" },
        ].map((s) => (
          <div
            key={s.k}
            className="border border-[#30363d] rounded-md px-3 py-3 bg-[#0d1117]/60"
          >
            <div className="text-[#79c0ff] font-mono text-xl sm:text-2xl font-bold">
              {s.v}
            </div>
            <div className="text-[10px] sm:text-xs text-[#7d8590] uppercase tracking-wider">
              {s.k}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#7d8590] mb-3">
          <span className="text-[#7ee787]">→</span>
          <span>Quick links — or pick any file from the explorer on the left.</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => openFile(n.id)}
              className="group text-left border border-[#30363d] hover:border-[#79c0ff] rounded-md bg-[#161b22]/60 hover:bg-[#161b22] p-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f6feb]"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden>
                  {n.emoji}
                </span>
                <div className="min-w-0">
                  <div className="text-[#e6edf3] font-semibold text-sm sm:text-base">
                    {n.label}
                  </div>
                  <div className="text-[#7d8590] text-xs font-mono truncate">
                    {n.sub}
                  </div>
                </div>
                <span className="ml-auto text-[#7d8590] group-hover:text-[#79c0ff] font-mono">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="/Shekhar_Yadav_CV.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1f6feb] hover:bg-[#388bfd] text-white text-sm font-mono transition-colors"
          >
            ↓ Download Resume
          </a>
          <button
            onClick={() => openFile("contact.tsx")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#30363d] hover:border-[#79c0ff] text-[#c9d1d9] text-sm font-mono transition-colors"
          >
            ✉ Contact me
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* about.md                                                            */
/* ------------------------------------------------------------------ */

const aboutText = [
  `I'm a software developer focused on backend systems — multi-tenant SaaS, async pipelines, and audit platforms — with comfortable depth across the full stack.`,
  `Currently I'm at Opensense Labs, where I architect Node.js + PostgreSQL services, design workflow orchestration for audit/FMEA platforms, and build internal AI-assisted developer tools.`,
  `Outside work I solve algorithmic problems on Leetcode (Knight, 1900+) and GeeksforGeeks, and I enjoy designing for performance and clarity.`,
];

export const aboutRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Tok c={C.fn}># About</Tok>
    </Line>
    <Line n={2} />
    {aboutText.map((p, i) => (
      <React.Fragment key={i}>
        <Line n={3 + i * 2}>{p}</Line>
        <Line n={4 + i * 2} />
      </React.Fragment>
    ))}
  </div>
);

export function AboutRendered() {
  return (
    <div className="px-6 py-8 sm:px-10 max-w-3xl">
      <Cmd cmd="glow about.md" />
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 font-mono">
        <span className="text-[#ff7b72]">#</span>{" "}
        <span className="text-[#e6edf3]">About</span>
      </h2>
      <div className="space-y-4 text-[#c9d1d9] leading-relaxed text-sm sm:text-base">
        {aboutText.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* experience.json                                                     */
/* ------------------------------------------------------------------ */

export const experienceRaw = (() => {
  const lines: React.ReactNode[] = [];
  let n = 1;
  lines.push(
    <Line key={n} n={n}>
      <Pn>[</Pn>
    </Line>,
  );
  n++;
  experience.forEach((e, idx) => {
    lines.push(
      <Line key={n} n={n}>
        {"  "}
        <Pn>{"{"}</Pn>
      </Line>,
    );
    n++;
    const fields: [string, React.ReactNode][] = [
      ["company", <Str>{e.company}</Str>],
      ["role", <Str>{e.role}</Str>],
      ["location", <Str>{e.location}</Str>],
      ["period", <Str>{e.period}</Str>],
    ];
    fields.forEach(([k, v]) => {
      lines.push(
        <Line key={n} n={n}>
          {"    "}
          <Prop>"{k}"</Prop>
          <Pn>:</Pn> {v}
          <Pn>,</Pn>
        </Line>,
      );
      n++;
    });
    lines.push(
      <Line key={n} n={n}>
        {"    "}
        <Prop>"bullets"</Prop>
        <Pn>: [</Pn>
      </Line>,
    );
    n++;
    e.bullets.forEach((b, i) => {
      lines.push(
        <Line key={n} n={n}>
          {"      "}
          <Str>{b}</Str>
          {i < e.bullets.length - 1 && <Pn>,</Pn>}
        </Line>,
      );
      n++;
    });
    lines.push(
      <Line key={n} n={n}>
        {"    "}
        <Pn>],</Pn>
      </Line>,
    );
    n++;
    lines.push(
      <Line key={n} n={n}>
        {"    "}
        <Prop>"stack"</Prop>
        <Pn>: [</Pn>
        {e.stack.map((s, i) => (
          <React.Fragment key={s}>
            <Str>{s}</Str>
            {i < e.stack.length - 1 && <Pn>, </Pn>}
          </React.Fragment>
        ))}
        <Pn>]</Pn>
      </Line>,
    );
    n++;
    lines.push(
      <Line key={n} n={n}>
        {"  "}
        <Pn>{idx < experience.length - 1 ? "}," : "}"}</Pn>
      </Line>,
    );
    n++;
  });
  lines.push(
    <Line key={n} n={n}>
      <Pn>]</Pn>
    </Line>,
  );
  return <div className="font-mono text-[13px] leading-[1.6]">{lines}</div>;
})();

export function ExperienceRendered() {
  return (
    <div className="px-6 py-8 sm:px-10 max-w-4xl">
      <Cmd cmd="jq '.[]' experience.json" />
      {experience.map((e, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="border border-[#30363d] rounded-md bg-[#161b22]/60 p-5 sm:p-6 mb-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <h3 className="text-lg sm:text-xl font-semibold text-[#e6edf3]">
              {e.role}
            </h3>
            <span className="text-xs font-mono text-[#7d8590]">{e.period}</span>
          </div>
          <p className="text-[#79c0ff] font-mono text-sm mb-4">
            @ {e.company} · {e.location}
          </p>
          <ul className="space-y-2 mb-4">
            {e.bullets.map((b, j) => (
              <li
                key={j}
                className="flex gap-2 text-[#c9d1d9] text-sm leading-relaxed"
              >
                <span className="text-[#7ee787] mt-1 shrink-0">▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {e.stack.map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 text-[11px] font-mono rounded border border-[#30363d] bg-[#0d1117] text-[#a5d6ff]"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* education.json                                                      */
/* ------------------------------------------------------------------ */

export const educationRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Pn>[</Pn>
    </Line>
    {education.flatMap((e, i) => {
      const base = 2 + i * 7;
      return [
        <Line key={`a${i}`} n={base}>
          {"  "}
          <Pn>{"{"}</Pn>
        </Line>,
        <Line key={`b${i}`} n={base + 1}>
          {"    "}
          <Prop>"institution"</Prop>
          <Pn>:</Pn> <Str>{e.institution}</Str>
          <Pn>,</Pn>
        </Line>,
        <Line key={`c${i}`} n={base + 2}>
          {"    "}
          <Prop>"degree"</Prop>
          <Pn>:</Pn> <Str>{e.degree}</Str>
          <Pn>,</Pn>
        </Line>,
        <Line key={`d${i}`} n={base + 3}>
          {"    "}
          <Prop>"location"</Prop>
          <Pn>:</Pn> <Str>{e.location}</Str>
          <Pn>,</Pn>
        </Line>,
        <Line key={`e${i}`} n={base + 4}>
          {"    "}
          <Prop>"period"</Prop>
          <Pn>:</Pn> <Str>{e.period}</Str>
          <Pn>,</Pn>
        </Line>,
        <Line key={`f${i}`} n={base + 5}>
          {"    "}
          <Prop>"score"</Prop>
          <Pn>:</Pn> <Str>{e.score}</Str>
        </Line>,
        <Line key={`g${i}`} n={base + 6}>
          {"  "}
          <Pn>{i < education.length - 1 ? "}," : "}"}</Pn>
        </Line>,
      ];
    })}
    <Line n={2 + education.length * 7}>
      <Pn>]</Pn>
    </Line>
  </div>
);

export function EducationRendered() {
  return (
    <div className="px-6 py-8 sm:px-10 max-w-4xl">
      <Cmd cmd="jq '.[]' education.json" />
      <div className="grid sm:grid-cols-2 gap-4">
        {education.map((e, i) => (
          <div
            key={i}
            className="border border-[#30363d] rounded-md bg-[#161b22]/60 p-5"
          >
            <h3 className="text-base sm:text-lg font-semibold text-[#e6edf3]">
              {e.institution}
            </h3>
            <p className="text-[#7d8590] text-sm mt-1">{e.degree}</p>
            <p className="text-[#7d8590] text-sm">{e.location}</p>
            <p className="text-[#7d8590] text-sm font-mono">{e.period}</p>
            <p className="text-[#7ee787] text-sm font-mono mt-2">{e.score}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* skills.yaml                                                         */
/* ------------------------------------------------------------------ */

export const skillsRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Cmt># Skills inventory</Cmt>
    </Line>
    <Line n={2} />
    {Object.entries(skills).flatMap(([category, items], idx) => {
      const start = 3 + idx * (items.length + 2);
      return [
        <Line key={`h${idx}`} n={start}>
          <Prop>{category}</Prop>
          <Pn>:</Pn>
        </Line>,
        ...items.map((it, j) => (
          <Line key={`i${idx}-${j}`} n={start + 1 + j}>
            {"  "}
            <Pn>-</Pn> <Tok c={C.string}>{it}</Tok>
          </Line>
        )),
        <Line key={`s${idx}`} n={start + items.length + 1} />,
      ];
    })}
  </div>
);

export function SkillsRendered() {
  return (
    <div className="px-6 py-8 sm:px-10 max-w-5xl">
      <Cmd cmd="yq . skills.yaml" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className="border border-[#30363d] rounded-md bg-[#161b22]/60 p-4 hover:border-[#79c0ff]/40 transition-colors"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#ff7b72] font-mono text-sm">{">"}</span>
              <h3 className="text-[#e6edf3] font-semibold text-sm font-mono">
                {category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {items.map((it) => (
                <span
                  key={it}
                  className="px-2 py-0.5 text-[11px] font-mono rounded border border-[#30363d] bg-[#0d1117] text-[#a5d6ff]"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* projects.tsx                                                        */
/* ------------------------------------------------------------------ */

export const projectsRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Kw>const</Kw> <Tok c={C.number}>projects</Tok> <Pn>= [</Pn>
    </Line>
    {projects.flatMap((p, i) => {
      const start = 2 + i * 6;
      return [
        <Line key={`a${i}`} n={start}>
          {"  "}
          <Pn>{"{"}</Pn>
        </Line>,
        <Line key={`b${i}`} n={start + 1}>
          {"    "}
          <Prop>name</Prop>
          <Pn>:</Pn> <Str>{p.name}</Str>
          <Pn>,</Pn>
        </Line>,
        <Line key={`c${i}`} n={start + 2}>
          {"    "}
          <Prop>blurb</Prop>
          <Pn>:</Pn> <Str>{p.blurb}</Str>
          <Pn>,</Pn>
        </Line>,
        <Line key={`d${i}`} n={start + 3}>
          {"    "}
          <Prop>stack</Prop>
          <Pn>: [</Pn>
          {p.stack.map((s, j) => (
            <React.Fragment key={s}>
              <Str>{s}</Str>
              {j < p.stack.length - 1 && <Pn>, </Pn>}
            </React.Fragment>
          ))}
          <Pn>],</Pn>
        </Line>,
        <Line key={`e${i}`} n={start + 4}>
          {"    "}
          <Prop>link</Prop>
          <Pn>:</Pn> <Str>{p.link}</Str>
        </Line>,
        <Line key={`f${i}`} n={start + 5}>
          {"  "}
          <Pn>{i < projects.length - 1 ? "}," : "}"}</Pn>
        </Line>,
      ];
    })}
    <Line n={2 + projects.length * 6}>
      <Pn>{"];"}</Pn>
    </Line>
  </div>
);

export function ProjectsRendered() {
  return (
    <div className="px-6 py-8 sm:px-10 max-w-5xl">
      <Cmd cmd="npm run dev:projects" />
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="border border-[#30363d] rounded-md bg-[#161b22]/60 p-5 hover:border-[#d2a8ff]/40 transition-colors"
          >
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-[#ff7b72] font-mono text-xs">★</span>
              <h3 className="text-lg font-semibold text-[#e6edf3] font-mono">
                {p.name}
              </h3>
            </div>
            <p className="text-[#c9d1d9] text-sm leading-relaxed mb-3">
              {p.blurb}
            </p>
            <ul className="space-y-1 mb-4">
              {p.bullets.map((b, j) => (
                <li
                  key={j}
                  className="flex gap-2 text-[#7d8590] text-xs leading-relaxed"
                >
                  <span className="text-[#7ee787] shrink-0">▸</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 text-[11px] font-mono rounded border border-[#30363d] bg-[#0d1117] text-[#a5d6ff]"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* achievements.md                                                     */
/* ------------------------------------------------------------------ */

export const achievementsRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Tok c={C.fn}># Achievements</Tok>
    </Line>
    <Line n={2} />
    {achievements.map((a, i) => (
      <Line key={i} n={3 + i}>
        <Tok c={C.prop}>-</Tok> [x] {a}
      </Line>
    ))}
  </div>
);

export function AchievementsRendered() {
  return (
    <div className="px-6 py-8 sm:px-10 max-w-3xl">
      <Cmd cmd="glow achievements.md" />
      <h2 className="text-2xl font-bold mb-6 font-mono">
        <span className="text-[#ff7b72]">#</span>{" "}
        <span className="text-[#e6edf3]">Achievements</span>
      </h2>
      <ul className="space-y-3">
        {achievements.map((a, i) => (
          <li
            key={i}
            className="flex gap-3 items-start text-[#c9d1d9] text-sm sm:text-base"
          >
            <span className="font-mono text-[#7ee787] mt-0.5 shrink-0">
              [x]
            </span>
            <span>{a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* certifications.md                                                   */
/* ------------------------------------------------------------------ */

export const certificationsRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Tok c={C.fn}># Certifications</Tok>
    </Line>
    <Line n={2} />
    {certifications.map((c, i) => (
      <Line key={i} n={3 + i}>
        <Tok c={C.prop}>-</Tok>{" "}
        <Tok c={C.string}>
          {c.title} ({c.issuer}) — {c.date}
        </Tok>
      </Line>
    ))}
  </div>
);

export function CertificationsRendered() {
  return (
    <div className="px-6 py-8 sm:px-10 max-w-3xl">
      <Cmd cmd="glow certifications.md" />
      <div className="grid sm:grid-cols-2 gap-3">
        {certifications.map((c, i) => (
          <div
            key={i}
            className="border border-[#30363d] rounded-md bg-[#161b22]/60 p-4 flex items-center gap-3"
          >
            <div className="h-10 w-10 rounded-md bg-gradient-to-br from-[#1f6feb] to-[#d2a8ff] flex items-center justify-center font-mono text-white text-xs font-bold shrink-0">
              {c.title.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-[#e6edf3] font-semibold text-sm">
                {c.title}
              </div>
              <div className="text-[#7d8590] text-xs font-mono">
                {c.issuer} · {c.date}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* contact.tsx                                                         */
/* ------------------------------------------------------------------ */

export const contactRaw = (
  <div className="font-mono text-[13px] leading-[1.6]">
    <Line n={1}>
      <Kw>async function</Kw> <Fn>sendMessage</Fn>
      <Pn>(</Pn>
      <Tok c={C.prop}>form</Tok>
      <Pn>) {"{"}</Pn>
    </Line>
    <Line n={2}>
      {"  "}
      <Kw>const</Kw> <Tok c={C.number}>res</Tok> <Pn>=</Pn> <Kw>await</Kw>{" "}
      <Fn>fetch</Fn>
      <Pn>(</Pn>
      <Str>/api/contact</Str>
      <Pn>, {"{"}</Pn>
    </Line>
    <Line n={3}>
      {"    "}
      <Prop>method</Prop>
      <Pn>:</Pn> <Str>POST</Str>
      <Pn>,</Pn>
    </Line>
    <Line n={4}>
      {"    "}
      <Prop>headers</Prop>
      <Pn>: {"{"}</Pn> <Str>Content-Type</Str>
      <Pn>:</Pn> <Str>application/json</Str> <Pn>{"},"}</Pn>
    </Line>
    <Line n={5}>
      {"    "}
      <Prop>body</Prop>
      <Pn>:</Pn> <Fn>JSON</Fn>
      <Pn>.</Pn>
      <Fn>stringify</Fn>
      <Pn>(</Pn>
      <Tok c={C.prop}>form</Tok>
      <Pn>),</Pn>
    </Line>
    <Line n={6}>
      {"  "}
      <Pn>{"});"}</Pn>
    </Line>
    <Line n={7}>
      {"  "}
      <Kw>return</Kw> <Tok c={C.number}>res</Tok>
      <Pn>.</Pn>
      <Fn>ok</Fn>
      <Pn>;</Pn>
    </Line>
    <Line n={8}>
      <Pn>{"}"}</Pn>
    </Line>
    <Line n={9} />
    <Line n={10}>
      <Cmt>// Direct channels:</Cmt>
    </Line>
    <Line n={11}>
      <Cmt>// email: {profile.email}</Cmt>
    </Line>
    <Line n={12}>
      <Cmt>// phone: {profile.phone}</Cmt>
    </Line>
    <Line n={13}>
      <Cmt>// linkedin: {profile.linkedin}</Cmt>
    </Line>
  </div>
);

export function ContactRendered() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<null | { ok: boolean; msg: string }>(
    null,
  );

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        throw new Error((d as { error?: string }).error || "send failed");
      }
      setStatus({ ok: true, msg: "Message sent. I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        ok: false,
        msg: (err as Error).message || "Failed to send.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-6 py-8 sm:px-10 max-w-3xl">
      <Cmd cmd="./contact --interactive" />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3 font-mono text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 text-[#c9d1d9] hover:text-[#79c0ff] transition-colors"
          >
            <span className="text-[#7d8590]">→</span>
            <span className="break-all">{profile.email}</span>
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-3 text-[#c9d1d9] hover:text-[#79c0ff] transition-colors"
          >
            <span className="text-[#7d8590]">→</span>
            <span>{profile.phone}</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#c9d1d9] hover:text-[#79c0ff] transition-colors"
          >
            <span className="text-[#7d8590]">→</span>
            <span>linkedin.com/in/shekharryadav</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#c9d1d9] hover:text-[#79c0ff] transition-colors"
          >
            <span className="text-[#7d8590]">→</span>
            <span>github.com</span>
          </a>
          <a
            href="/Shekhar_Yadav_CV.pdf"
            download
            className="flex items-center gap-3 text-[#7ee787] hover:text-[#79c0ff] transition-colors pt-2"
          >
            <span>↓</span>
            <span>download resume (PDF)</span>
          </a>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-3 border border-[#30363d] rounded-md p-4 bg-[#161b22]/60"
        >
          <Field
            name="name"
            placeholder="your name"
            value={form.name}
            onChange={onChange}
            required
          />
          <Field
            name="email"
            type="email"
            placeholder="your@email"
            value={form.email}
            onChange={onChange}
            required
          />
          <Field
            name="message"
            placeholder="say hi…"
            value={form.message}
            onChange={onChange}
            required
            textarea
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full font-mono text-sm bg-[#1f6feb] hover:bg-[#388bfd] disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 px-3 rounded transition-colors"
          >
            {submitting ? "$ sending..." : "$ send →"}
          </button>
          {status && (
            <div
              className={`text-xs font-mono ${status.ok ? "text-[#7ee787]" : "text-[#ff7b72]"}`}
            >
              {status.ok ? "✓" : "✗"} {status.msg}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function Field({
  textarea,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { textarea?: boolean }) {
  const cls =
    "w-full bg-[#0d1117] border border-[#30363d] focus:border-[#1f6feb] focus:outline-none rounded px-3 py-2 text-sm text-[#e6edf3] font-mono placeholder-[#484f58]";
  if (textarea)
    return (
      <textarea
        {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        className={cls + " min-h-[100px] resize-y"}
      />
    );
  return (
    <input
      {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
      className={cls}
    />
  );
}

/* ------------------------------------------------------------------ */

function Cmd({ cmd }: { cmd: string }) {
  return (
    <div className="mb-6 flex items-center gap-2 text-xs font-mono text-[#7d8590] border-b border-[#30363d] pb-3">
      <span className="text-[#7ee787]">$</span>
      <span>{cmd}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* File registry                                                       */
/* ------------------------------------------------------------------ */

export type FileEntry = {
  id: string;
  name: string;
  lang: string;
  raw: React.ReactNode;
  Rendered: React.FC;
  cmd: string;
};

export const FILES: Record<string, FileEntry> = {
  "README.md": {
    id: "README.md",
    name: "README.md",
    lang: "Markdown",
    raw: readmeRaw,
    Rendered: ReadmeRendered,
    cmd: "cat README.md",
  },
  "about.md": {
    id: "about.md",
    name: "about.md",
    lang: "Markdown",
    raw: aboutRaw,
    Rendered: AboutRendered,
    cmd: "glow about.md",
  },
  "experience.json": {
    id: "experience.json",
    name: "experience.json",
    lang: "JSON",
    raw: experienceRaw,
    Rendered: ExperienceRendered,
    cmd: "jq '.[]' experience.json",
  },
  "education.json": {
    id: "education.json",
    name: "education.json",
    lang: "JSON",
    raw: educationRaw,
    Rendered: EducationRendered,
    cmd: "jq '.[]' education.json",
  },
  "skills.yaml": {
    id: "skills.yaml",
    name: "skills.yaml",
    lang: "YAML",
    raw: skillsRaw,
    Rendered: SkillsRendered,
    cmd: "yq . skills.yaml",
  },
  "projects.tsx": {
    id: "projects.tsx",
    name: "projects.tsx",
    lang: "TypeScript React",
    raw: projectsRaw,
    Rendered: ProjectsRendered,
    cmd: "npm run dev:projects",
  },
  "achievements.md": {
    id: "achievements.md",
    name: "achievements.md",
    lang: "Markdown",
    raw: achievementsRaw,
    Rendered: AchievementsRendered,
    cmd: "glow achievements.md",
  },
  "certifications.md": {
    id: "certifications.md",
    name: "certifications.md",
    lang: "Markdown",
    raw: certificationsRaw,
    Rendered: CertificationsRendered,
    cmd: "glow certifications.md",
  },
  "contact.tsx": {
    id: "contact.tsx",
    name: "contact.tsx",
    lang: "TypeScript React",
    raw: contactRaw,
    Rendered: ContactRendered,
    cmd: "./contact --interactive",
  },
};
