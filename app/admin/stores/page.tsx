import Link from "next/link";
import { deleteStore } from "@/lib/actions";
import { prisma } from "@/lib/prisma";

export default async function AdminStoresPage() {
  const stores = await prisma.store.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-black text-stone-950">店舗管理</h1>
        <Link href="/admin/stores/new" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">新規追加</Link>
      </div>
      <div className="mt-6 grid gap-4">
        {stores.map((store) => (
          <div key={store.id} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg font-bold">{store.name}</p>
                <p className="mt-1 text-sm text-stone-600">{store.address}</p>
                <p className="mt-1 text-xs text-stone-500">{store.isPublished ? "公開中" : "非公開"}</p>
              </div>
              <div className="flex gap-3">
                <Link href={`/admin/stores/${store.id}`} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold hover:bg-stone-50">編集</Link>
                <form action={deleteStore}>
                  <input type="hidden" name="id" value={store.id} />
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
