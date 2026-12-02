import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page } from "@/components/ui";
import { formatDate, getAllPosts, getPostBySlug, getPostMeta } from "@/lib/blog";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) return {};
  return { title: `${meta.title} | Austin Shen`, description: meta.excerpt };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <Page>
      <article>
        <header className="mb-8 pb-6 border-b border-line">
          <h1 className="text-3xl font-bold text-ink leading-tight tracking-tight">{post.title}</h1>
          <p className="text-sm text-dim mt-2">
            Austin Shen · {formatDate(post.date)}
            {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
          </p>
        </header>

        <div className="post" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>

      <p className="mt-12 pt-6 border-t border-line text-sm">
        <Link href="/blog" className="text-link hover:underline">
          ← All posts
        </Link>
      </p>
    </Page>
  );
}
