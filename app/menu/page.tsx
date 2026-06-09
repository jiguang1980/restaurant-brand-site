import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "メニュー",
  description: "麻辣湯 Tokyoのメニュー一覧です。分類ごとにおすすめの一杯をご覧いただけます。"
};

export default async function MenuPage() {
  const items = await prisma.menuItem.findMany({
    where: { isPublished: true },
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { createdAt: "desc" }]
  });
  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading eyebrow="Menu" title="メニュー" description="お好みの辛さや具材に合わせて、自分だけの一杯をお楽しみください。" />
      <div className="grid gap-10">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="mb-5 text-2xl font-bold text-stone-950">{category}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {items
                .filter((item) => item.category === category)
                .map((item) => (
                  <article key={item.id} className="overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-sm">
                    <div className="relative h-52">
                      <Image src={item.imageUrl || "/images/menu-placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p>
                    </div>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
