import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { dateJa } from "@/lib/format";
import { prisma } from "@/lib/prisma";

type NewsDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });
  if (!post || !post.isPublished) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.imageUrl ? [post.imageUrl] : undefined
    }
  };
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });
  if (!post || !post.isPublished) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-sm font-bold text-brand-600">{dateJa(post.publishedAt)}</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight text-stone-950">{post.title}</h1>
      <p className="mt-4 text-lg leading-8 text-stone-600">{post.excerpt}</p>
      <div className="relative mt-8 h-72 overflow-hidden rounded-3xl bg-brand-50">
        <Image src={post.imageUrl || "/images/news-placeholder.svg"} alt={post.title} fill className="object-cover" />
      </div>
      <div className="prose prose-stone mt-8 max-w-none whitespace-pre-wrap leading-8">
        {post.content}
      </div>
    </article>
  );
}
