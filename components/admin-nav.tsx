import Link from "next/link";

const links = [
  ["ダッシュボード", "/admin"],
  ["店舗管理", "/admin/stores"],
  ["メニュー管理", "/admin/menu"],
  ["お知らせ管理", "/admin/news"],
  ["会社概要", "/admin/company"]
] as const;

export function AdminNav() {
  return (
    <aside className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm">
      <p className="px-3 text-sm font-bold text-stone-500">管理画面</p>
      <nav className="mt-3 grid gap-1 text-sm font-medium">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-xl px-3 py-2 text-stone-700 hover:bg-brand-50 hover:text-brand-700">
            {label}
          </Link>
        ))}
      </nav>
      <form action="/api/admin/logout" method="post" className="mt-6 px-3">
        <button className="text-sm font-semibold text-stone-500 hover:text-brand-700">ログアウト</button>
      </form>
    </aside>
  );
}
