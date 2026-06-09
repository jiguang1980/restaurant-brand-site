import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { dateJa } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "お知らせ",
  description: "麻辣湯 Tokyoの最新情報、キャンペーン、店舗からのお知らせをご覧いただけます。"
};

export default async function NewsPage() {
  const posts = await prisma.newsPost.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: "desc" }
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading eyebrow="News" title="お知らせ" description="新メニュー、店舗情報、キャンペーンなどの最新情報をお届けします。" />
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/news/${post.slug}`} className="overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-sm hover:border-brand-200">
            <div className="relative h-48">
              <Image src={post.imageUrl || "/images/news-placeholder.svg"} alt={post.title} fill className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-sm text-stone-500">{dateJa(post.publishedAt)}</p>
              <h2 className="mt-2 text-xl font-bold">{post.title}</h2>
              <p className="mt-3 text-sm leading-6 text-stone-600">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
