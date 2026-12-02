import type { Metadata } from "next";
import { A, EntryList, Page, PageTitle, SectionTitle, type Entry } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects | Austin Shen",
  description: "Selected projects and open-source work by Austin Shen.",
};

// Re-fetch the GitHub list at most once an hour.
export const revalidate = 3600;

const featured: Entry[] = [
  {
    title: "Transformer Language Model from First Principles",
    period: "2026",
    bullets: [
      "An 892K-parameter GPT written without reference code: hand-derived backpropagation in NumPy checked against numerical gradients (< 1e-4).",
      "Multi-head causal attention verified identical to PyTorch's fused kernel; 54 unit tests.",
      "Measured RNN gradient decay, pre-norm vs. post-norm gradient flow, and an emergent previous-token head (97% of attention mass).",
    ],
  },
  {
    title: "HandProxy: Voice-Controlled AR Hand Assistant (Meta Quest 3)",
    period: "Jan – May 2025",
    bullets: [
      "Multi-modal AR pipeline combining YOLOv11 detection, GPT-4o spatial reasoning, CLIP and Moondream on the Meta XR SDK.",
      "Cut LLM latency with nearest-neighbor spatial filtering.",
    ],
  },
];

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  fork: boolean;
  pushed_at: string;
};

async function getRepos(): Promise<Repo[] | null> {
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": "austin-portfolio" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch("https://api.github.com/users/A2DR1/repos?sort=pushed&per_page=30&type=public", {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const repos: Repo[] = await res.json();
    return repos.filter((r) => !r.fork);
  } catch {
    return null;
  }
}

export default async function ProjectsPage() {
  const repos = await getRepos();

  return (
    <Page>
      <PageTitle
        title="Projects"
        intro={
          <>
            Side projects outside my research. For research, see the <A href="/#research">home page</A>.
          </>
        }
      />

      <EntryList items={featured} />

      <SectionTitle>On GitHub</SectionTitle>
      {repos && repos.length > 0 ? (
        <ul className="divide-y divide-line">
          {repos.map((r) => (
            <li key={r.id} className="py-3 first:pt-0">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <A href={r.html_url}>{r.name}</A>
                {r.language && <span className="text-xs text-dim">{r.language}</span>}
                {r.homepage && (
                  <span className="text-xs">
                    <A href={r.homepage}>demo</A>
                  </span>
                )}
              </div>
              {r.description && <p className="text-sm text-muted mt-0.5">{r.description}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">
          See all repositories at <A href="https://github.com/A2DR1">github.com/A2DR1</A>.
        </p>
      )}
    </Page>
  );
}
