import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-orange-100 bg-stone-950 text-stone-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold">麻辣湯 Tokyo</p>
          <p className="mt-3 text-sm leading-6 text-stone-300">
            香り高いスープと選べる具材で、毎日食べたくなる一杯を。
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">サイトマップ</p>
          <div className="mt-3 grid gap-2 text-stone-300">
            <Link href="/menu">メニュー</Link>
            <Link href="/stores">店舗一覧</Link>
            <Link href="/news">お知らせ</Link>
            <Link href="/company">会社概要</Link>
          </div>
        </div>
        <div className="text-sm text-stone-300">
          <p className="font-semibold text-stone-100">運営</p>
          <p className="mt-3">日本市場向けレストランブランドサイト</p>
          <p className="mt-6 text-xs">&copy; {new Date().getFullYear()} Malatang Tokyo.</p>
        </div>
      </div>
    </footer>
  );
}
