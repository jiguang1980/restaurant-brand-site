import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { prisma } from "@/lib/prisma";
import { dateJa } from "@/lib/format";

export default async function HomePage() {
  const [recommended, stores, news, company] = await Promise.all([
    prisma.menuItem.findMany({
      where: { isPublished: true, isRecommended: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      take: 3
    }),
    prisma.store.findMany({ where: { isPublished: true }, orderBy: { createdAt: "asc" }, take: 3 }),
    prisma.newsPost.findMany({ where: { isPublished: true }, orderBy: { publishedAt: "desc" }, take: 3 }),
    prisma.companyProfile.findUnique({ where: { id: 1 } })
  ]);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-orange-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-600">Fresh Malatang</p>
            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-stone-950 md:text-6xl">
              香り、辛さ、やさしさを選べる麻辣湯。
            </h1>
            <p className="mt-5 text-lg leading-8 text-stone-700">
              薬膳の香りと旨みのあるスープ。野菜、春雨、肉、海鮮を自由に選んで、自分だけの一杯をお楽しみください。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/menu" className="rounded-full bg-brand-600 px-6 py-3 text-center font-bold text-white hover:bg-brand-700">
                メニューを見る
              </Link>
              <Link href="/stores" className="rounded-full border border-brand-200 bg-white px-6 py-3 text-center font-bold text-brand-700 hover:bg-brand-50">
                店舗を探す
              </Link>
            </div>
          </div>
          <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-brand-100 shadow-soft">
            <Image src="/images/menu-placeholder.svg" alt="麻辣湯のイメージ" fill priority className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow="Brand" title="ブランド紹介" description={company?.message || "毎日食べたくなる一杯を、丁寧にお届けします。"} />
        <div className="grid gap-4 md:grid-cols-3">
          {["選べる具材", "香り高いスープ", "日本の食卓に合う味"].map((item) => (
            <div key={item} className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-stone-950">{item}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-600">素材の持ち味を活かし、シーンに合わせて楽しめる味づくりを大切にしています。</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading eyebrow="Menu" title="おすすめメニュー" />
          <div className="grid gap-6 md:grid-cols-3">
            {recommended.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-sm">
                <div className="relative h-52">
                  <Image src={item.imageUrl || "/images/menu-placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-brand-600">{item.category}</p>
                  <h3 className="mt-2 text-xl font-bold">{item.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow="Stores" title="店舗一覧" />
        <div className="grid gap-5 md:grid-cols-3">
          {stores.map((store) => (
            <div key={store.id} className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold">{store.name}</h3>
              <p className="mt-2 text-sm text-stone-600">{store.address}</p>
              <p className="mt-2 text-sm text-stone-600">{store.hours}</p>
              <a href={store.googleMapUrl} className="mt-4 inline-block text-sm font-bold text-brand-700" target="_blank" rel="noreferrer">
                Google Mapを開く
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow="News" title="最新お知らせ" />
        <div className="grid gap-4">
          {news.map((post) => (
            <Link key={post.id} href={`/news/${post.slug}`} className="rounded-3xl border border-stone-100 bg-white p-5 shadow-sm hover:border-brand-200">
              <p className="text-sm text-stone-500">{dateJa(post.publishedAt)}</p>
              <h3 className="mt-2 text-xl font-bold">{post.title}</h3>
              <p className="mt-2 text-sm text-stone-600">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
