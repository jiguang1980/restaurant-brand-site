import Link from "next/link";
import { deleteNewsPost } from "@/lib/actions";
import { dateJa } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AdminNewsPage() {
  const posts = await prisma.newsPost.findMany({ orderBy: { publishedAt: "desc" } });
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-black text-stone-950">お知らせ管理</h1>
        <Link href="/admin/news/new" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">新規追加</Link>
      </div>
      <div className="mt-6 grid gap-4">
        {posts.map((post) => (
          <div key={post.id} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-stone-500">{dateJa(post.publishedAt)}</p>
                <p className="text-lg font-bold">{post.title}</p>
                <p className="mt-1 text-xs text-stone-500">{post.isPublished ? "公開中" : "非公開"}</p>
              </div>
              <div className="flex gap-3">
                <Link href={`/admin/news/${post.id}`} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold hover:bg-stone-50">編集</Link>
                <form action={deleteNewsPost}>
                  <input type="hidden" name="id" value={post.id} />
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
