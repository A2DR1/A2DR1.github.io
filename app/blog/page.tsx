import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageTitle } from "@/components/ui";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Austin Shen",
  description: "Notes on neural theorem proving, Lean 4, and building research systems.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Page>
      <PageTitle title="Blog" intro="Notes on research and engineering." />

      {posts.length === 0 ? (
        <p className="text-dim">No posts yet.</p>
      ) : (
        <ul className="divide-y divide-line">
          {posts.map((p) => (
            <li key={p.slug} className="py-5 first:pt-0">
              <p className="text-sm text-dim">{formatDate(p.date)}</p>
              <h2 className="text-lg font-semibold leading-snug mt-0.5">
                <Link href={`/blog/${p.slug}`} className="text-ink hover:text-link">
                  {p.title}
                </Link>
              </h2>
              <p className="text-[0.95rem] text-muted mt-1 leading-relaxed">{p.excerpt}</p>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
