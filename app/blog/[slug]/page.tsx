import { articles } from "@/data/portfolio";
import { notFound } from "next/navigation";
import Link from "next/link";
import { details } from "@/lib/articles";
import { meta, site } from "@/lib/meta";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) || notFound();
}
export async function generateMetadata(props: Props) {
  const a = await find(props);
  return {
    ...meta(
      (a.sample ? "Sample | " : "") + a.title,
      a.summary,
      "/blog/" + a.slug,
    ),
    robots: { index: !a.sample },
  };
}
export default async function Blog(props: Props) {
  const a = await find(props),
    { default: Content } = await import(
      "../../../content/blog/" + a.slug + ".mdx"
    ),
    { headings, time } = details(a.slug),
    url = encodeURIComponent(site + "/blog/" + a.slug);
  return (
    <article className="article">
      <Link href="/#blog">← Technical notes</Link>
      <h1>{a.title}</h1>
      <small>
        {a.sample ? "Sample article · " : ""}
        {a.category} · {time} min read
      </small>
      <nav className="panel grid gap-2" aria-label="Table of contents">
        {headings.map((h) => (
          <a key={h} href={"#" + h.toLowerCase().replaceAll(" ", "-")}>
            {h}
          </a>
        ))}
      </nav>
      <Content />
      <div className="row">
        <a href={"https://www.linkedin.com/sharing/share-offsite/?url=" + url}>
          Share on LinkedIn ↗
        </a>
        <a href={"https://twitter.com/intent/tweet?url=" + url}>Share on X ↗</a>
      </div>
      <h2>Related notes</h2>
      {articles
        .filter((v) => v.slug !== a.slug)
        .slice(0, 2)
        .map((v) => (
          <p key={v.slug}>
            <Link href={"/blog/" + v.slug}>{v.title} ↗</Link>
          </p>
        ))}
    </article>
  );
}
