import Link from "next/link";
import { deleteMenuItem } from "@/lib/actions";
import { prisma } from "@/lib/prisma";

export default async function AdminMenuPage() {
  const items = await prisma.menuItem.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-black text-stone-950">メニュー管理</h1>
        <Link href="/admin/menu/new" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">新規追加</Link>
      </div>
      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-bold text-brand-600">{item.category}</p>
                <p className="text-lg font-bold">{item.name}</p>
                <p className="mt-1 text-xs text-stone-500">{item.isPublished ? "公開中" : "非公開"} / {item.isRecommended ? "おすすめ" : "通常"}</p>
              </div>
              <div className="flex gap-3">
                <Link href={`/admin/menu/${item.id}`} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold hover:bg-stone-50">編集</Link>
                <form action={deleteMenuItem}>
                  <input type="hidden" name="id" value={item.id} />
                  <button className="rounded-full border border-red-200 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-50">削除</button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
