import Link from "next/link";

const nav = [
  ["ホーム", "/"],
  ["メニュー", "/menu"],
  ["店舗一覧", "/stores"],
  ["お知らせ", "/news"],
  ["会社概要", "/company"],
  ["お問い合わせ", "/contact"]
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-orange-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-brand-900">
          麻辣湯 Tokyo
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-stone-700 md:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-brand-600">
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
        >
          お問い合わせ
        </Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-orange-50 px-4 py-3 text-sm font-medium text-stone-700 md:hidden">
        {nav.map(([label, href]) => (
          <Link key={href} href={href} className="shrink-0 hover:text-brand-600">
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
