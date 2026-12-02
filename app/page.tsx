import Image from "next/image";
import Link from "next/link";
import headshot from "@/public/headshot.jpg";

// ─────────────────────────────────────────────
// Data (keep in sync with the CV in public/austin_shen_cv.pdf)
// ─────────────────────────────────────────────

const ME = "Austin Shen";

const profiles = [
  { label: "CV", href: "/austin_shen_cv.pdf" },
  { label: "Email", href: "mailto:austinsz@umich.edu" },
  { label: "GitHub", href: "https://github.com/A2DR1" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/austin-zj-shen" },
  { label: "ORCID", href: "https://orcid.org/0009-0003-8620-8573" },
];

type NewsItem = { date: string; text: React.ReactNode };

const news: NewsItem[] = [
  {
    date: "Nov '26",
    text: (
      <>
        <A href="https://arxiv.org/abs/2611.25146">EverydayBench</A> is on arXiv, a benchmark for agents on live,
        user-facing web tasks.
      </>
    ),
  },
  {
    date: "Jun '26",
    text: <>Started working with Tianyu Hua and Prof. Nick Haber at Stanford on small transformers that compute exactly.</>,
  },
  {
    date: "May '26",
    text: (
      <>
        First-author preprint on proof-state snapshotting for Lean 4 is out:{" "}
        <A href="https://arxiv.org/abs/2605.25556">arXiv:2605.25556</A>.
      </>
    ),
  },
  {
    date: "Jul '25",
    text: <>Joined Prof. Yunong Shi&apos;s group at Michigan to work on neural theorem proving.</>,
  },
];

type Pub = {
  title: string;
  authors: string[];
  venue: string;
  links: { label: string; href: string }[];
};

const publications: Pub[] = [
  {
    title: "Keep the Proof State Live: Snapshotting for Efficient Tactic Search in Lean 4",
    authors: [ME, "Yunong Shi"],
    venue: "Preprint, May 2026",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2605.25556" }],
  },
  {
    title: "EverydayBench: Evaluating Satisfactory Completion of Live User-Facing Digital Work",
    authors: [
      "Fangrui Huang",
      "Bingyang Wang",
      "Chuhan Li",
      "Yijiang Li",
      "Arpandeep Khatua",
      ME,
      "Riki R. Z. Choi",
      "et al.",
      "Sanmi Koyejo",
      "Ehsan Adeli",
    ],
    venue: "Preprint, Nov 2026",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2611.25146" }],
  },
  {
    title:
      "Execution Is Not the Bottleneck Within a Proof Attempt: A Measured Audit of Cheap Proof-State Access in Lean 4",
    authors: [ME, "Yunong Shi"],
    venue: "Manuscript in preparation for TMLR",
    links: [],
  },
];

type Entry = {
  title: string;
  period: string;
  who: string;
  bullets: string[];
  link?: { label: string; href: string };
};

const research: Entry[] = [
  {
    title: "Snapshot Engine and Execution Audit for Neural Theorem Proving (Lean 4)",
    period: "Mar 2026 – Present",
    who: "with Prof. Yunong Shi, University of Michigan",
    bullets: [
      "Built proof-state snapshotting into the Lean 4 language server so parallel tactic search forks an elaborated state instead of rebuilding it: 5.6–50× wall-time speedup (median 9.7×) on miniF2F-v2.",
      "Pre-registered audit with 7B provers on vLLM/SLURM: faster execution gave no significant gain in proofs; model inference, not execution, is the bottleneck.",
      "Found a premise-selection inversion: a reranker that improved Recall@32 by 8.3 points lost 23.7 points of end-to-end proof rate (p = 0.022).",
    ],
  },
  {
    title: "Exact Algorithmic Generalization in Small Transformers",
    period: "Jun 2026 – Present",
    who: "with Tianyu Hua and Prof. Nick Haber, Stanford University",
    bullets: [
      "Designed PaperDiT, a 0.2–0.6M-parameter 2-D transformer that computes bit-for-bit against executable oracles: 1,000-digit addition from training on at most 10 digits.",
      "Gave a small GPT exact external memory: 100% exact addition up to 7,000 digits (700× training length), 3/3 seeds.",
      "Mechanistic analysis: probes show the carry bit is computed, not memorized; activation patching localizes the carry circuit to layers 0–1.",
    ],
  },
  {
    title: "EverydayBench: Evaluating Agents on Live, User-Facing Tasks",
    period: "Sep 2026",
    who: "with Fangrui Huang and collaborators, Stanford University",
    bullets: ["Recorded and scored human baseline traces for long-horizon web tasks in a 77-task benchmark."],
  },
  {
    title: "LeanQC: Autoformalization for Quantum Compilation",
    period: "Jul 2025 – Present",
    who: "with Prof. Yunong Shi, University of Michigan",
    bullets: [
      "Implemented Draft–Sketch–Prove in Lean 4 with compiler diagnostics fed back as a repair signal; pass@k ablations on miniF2F and ProofNet.",
    ],
    link: { label: "research blog", href: "https://current-limitation-autoformalizatio.vercel.app/" },
  },
  {
    title: "AI for Cancer Diagnostics (Multidisciplinary Design Program)",
    period: "Jan 2025 – Dec 2025",
    who: "University of Michigan, team of 7",
    bullets: ["Improved a histopathology deep-learning model (SlideFlow) for cancer diagnosis in resource-limited clinics."],
  },
  {
    title: "SPHEREx All-Sky Spectral Survey",
    period: "Sep 2023 – Sep 2024",
    who: "with Prof. Asantha Cooray, UC Irvine",
    bullets: [
      "Cross-matched 4 catalogs (~27M galaxies) and trained a redshift-imputation pipeline (~20% more accurate); presented at Caltech.",
    ],
  },
];

const experience: Entry[] = [
  {
    title: "Software Engineer Intern, BotSmart",
    period: "Jul – Aug 2025",
    who: "AI startup, Beijing",
    bullets: ["Built LLMAE, a platform for evaluating LLM prompt attacks across 3,000+ configurations (Python, Docker)."],
  },
  {
    title: "Full Stack Engineer Intern, Innovation AI",
    period: "Jun – Jul 2025",
    who: "AI writing-assistant startup, San Jose",
    bullets: ["Built the serverless backend (Firebase, Node.js) and Stripe subscription pipeline for a pre-launch product."],
  },
];

// ─────────────────────────────────────────────
// Small pieces
// ─────────────────────────────────────────────

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="text-link hover:underline underline-offset-2"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-6 text-xl font-semibold text-ink mt-14 mb-5">
      {children}
    </h2>
  );
}

function EntryList({ items }: { items: Entry[] }) {
  return (
    <div className="space-y-6">
      {items.map((e) => (
        <div key={e.title}>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
            <h3 className="font-semibold text-ink">{e.title}</h3>
            <span className="text-sm text-dim shrink-0">{e.period}</span>
          </div>
          <p className="text-sm text-dim italic">{e.who}</p>
          <ul className="mt-2 space-y-1 list-disc pl-5 text-[0.95rem] text-muted marker:text-faint">
            {e.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {e.link && (
            <p className="mt-1 text-sm">
              <A href={e.link.href}>{e.link.label} →</A>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-center gap-6 pt-6">
        <Image
          src={headshot}
          alt="Austin Shen"
          width={112}
          height={112}
          priority
          className="w-28 h-28 rounded-full object-cover border border-line"
        />
        <div>
          <h1 className="text-3xl font-bold text-ink tracking-tight">Austin Shen</h1>
          <p className="text-muted mt-1">
            B.S. Computer Science, Mathematics &amp; Data Science · University of Michigan
          </p>
          <nav className="flex flex-wrap gap-2 mt-3" aria-label="Profiles">
            {profiles.map((p) => (
              <a
                key={p.label}
                href={p.href}
                {...(p.href.startsWith("http") || p.href.endsWith(".pdf")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`px-2.5 py-1 rounded text-sm transition-colors ${
                  p.label === "CV"
                    ? "bg-navy text-white hover:bg-navy/90"
                    : "bg-tint text-link hover:bg-tintbd"
                }`}
              >
                {p.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Bio */}
      <section className="mt-8 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
        <p>
          I&apos;m a triple major in Computer Science, Mathematics, and Data Science at the{" "}
          <A href="https://umich.edu">University of Michigan</A> (GPA 4.00/4.00, graduating May 2027), and a James B.
          Angell Scholar.
        </p>
        <p>
          I work on <span className="text-ink font-medium">machine learning for formal reasoning</span>: neural
          theorem proving in Lean 4, the systems that run proof search, and careful measurement of what actually helps.
          I also study small models that learn exact algorithms. I&apos;m advised by Prof. Yunong Shi at Michigan and
          work with Tianyu Hua and Prof. Nick Haber at Stanford.
        </p>
        <p>
          Contact me at <code className="text-sm bg-tint text-ink px-1.5 py-0.5 rounded">austinsz@umich.edu</code>.
        </p>
      </section>

      {/* News */}
      <section className="mt-10 rounded-lg bg-card border border-line p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-ink mb-3">News</h2>
        <dl className="space-y-2.5 text-[0.95rem]">
          {news.map((n) => (
            <div key={n.date} className="grid grid-cols-[4.5rem_1fr] gap-3">
              <dt className="text-dim">{n.date}</dt>
              <dd className="text-muted">{n.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Publications */}
      <SectionTitle id="publications">Publications</SectionTitle>
      <div className="divide-y divide-line">
        {publications.map((p) => (
          <div key={p.title} className="py-4 first:pt-0">
            <h3 className="font-semibold text-ink leading-snug">{p.title}</h3>
            <p className="text-sm text-dim italic mt-1">
              {p.authors.map((a, i) => (
                <span key={a}>
                  {i > 0 && ", "}
                  {a === ME ? <strong className="text-ink not-italic font-semibold">{a}</strong> : a}
                </span>
              ))}
            </p>
            <p className="text-sm text-muted mt-0.5">{p.venue}</p>
            {p.links.length > 0 && (
              <div className="flex gap-2 mt-2">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-0.5 rounded bg-tint text-link text-sm hover:bg-tintbd"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Research */}
      <SectionTitle id="research">Research</SectionTitle>
      <EntryList items={research} />

      {/* Experience */}
      <SectionTitle id="experience">Industry Experience</SectionTitle>
      <EntryList items={experience} />

      {/* Skills */}
      <SectionTitle id="skills">Skills</SectionTitle>
      <dl className="space-y-1.5 text-[0.95rem] text-muted">
        <div>
          <dt className="inline font-medium text-ink">Formal methods: </dt>
          <dd className="inline">Lean 4, Mathlib, Lean metaprogramming, LSP/JSON-RPC, Z3</dd>
        </div>
        <div>
          <dt className="inline font-medium text-ink">ML &amp; systems: </dt>
          <dd className="inline">PyTorch, vLLM, NumPy, SLURM/HPC, Docker</dd>
        </div>
        <div>
          <dt className="inline font-medium text-ink">Programming: </dt>
          <dd className="inline">Python, C++, C, Java, JavaScript/TypeScript, SQL, R</dd>
        </div>
      </dl>

      <p className="mt-12 text-sm text-dim">
        More: <Link href="/projects" className="text-link hover:underline">projects</Link> ·{" "}
        <Link href="/blog" className="text-link hover:underline">blog</Link> ·{" "}
        <A href="/austin_shen_cv.pdf">full CV (PDF)</A>
      </p>
    </div>
  );
}
