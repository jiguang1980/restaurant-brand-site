import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "店舗一覧",
  description: "麻辣湯 Tokyoの店舗一覧、住所、電話番号、営業時間、Google Mapリンクをご確認いただけます。"
};

export default async function StoresPage() {
  const stores = await prisma.store.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "asc" }
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading eyebrow="Stores" title="店舗一覧" description="お近くの店舗を探して、できたての麻辣湯をお楽しみください。" />
      <div className="grid gap-6 md:grid-cols-2">
        {stores.map((store) => (
          <article key={store.id} className="overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-sm">
            <div className="relative h-56">
              <Image src={store.imageUrl || "/images/store-placeholder.svg"} alt={store.name} fill className="object-cover" />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold">{store.name}</h2>
              <dl className="mt-4 grid gap-3 text-sm text-stone-700">
                <div><dt className="font-bold">住所</dt><dd>{store.address}</dd></div>
                <div><dt className="font-bold">電話</dt><dd>{store.phone}</dd></div>
                <div><dt className="font-bold">営業時間</dt><dd>{store.hours}</dd></div>
              </dl>
              <a href={store.googleMapUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">
                Google Mapを開く
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
