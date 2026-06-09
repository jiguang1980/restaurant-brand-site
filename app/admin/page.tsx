import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [stores, menuItems, newsPosts] = await Promise.all([
    prisma.store.count(),
    prisma.menuItem.count(),
    prisma.newsPost.count()
  ]);

  return (
    <div>
      <h1 className="text-3xl font-black text-stone-950">ダッシュボード</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ["店舗", stores, "/admin/stores"],
          ["メニュー", menuItems, "/admin/menu"],
          ["お知らせ", newsPosts, "/admin/news"]
        ].map(([label, value, href]) => (
          <Link key={label} href={String(href)} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm hover:border-brand-200">
            <p className="text-sm font-bold text-stone-500">{label}</p>
            <p className="mt-3 text-4xl font-black text-brand-700">{value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 rounded-3xl border border-orange-100 bg-brand-50 p-6 text-sm leading-7 text-stone-700">
        画像、店舗情報、メニュー、お知らせ、会社概要をここから管理できます。公開チェックを外すと前台ページには表示されません。
      </div>
    </div>
  );
}
