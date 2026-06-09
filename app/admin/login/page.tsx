import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "管理者ログイン"
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
      <form action="/api/admin/login" method="post" className="w-full rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">Admin</p>
        <h1 className="mt-2 text-3xl font-black text-stone-950">管理者ログイン</h1>
        {error ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">メールアドレスまたはパスワードが正しくありません。</p> : null}
        <label className="mt-6 grid gap-2 text-sm font-semibold text-stone-700">
          メールアドレス
          <input name="email" type="email" required className="rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-brand-500" />
        </label>
        <label className="mt-4 grid gap-2 text-sm font-semibold text-stone-700">
          パスワード
          <input name="password" type="password" required className="rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-brand-500" />
        </label>
        <button className="mt-6 w-full rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">
          ログイン
        </button>
      </form>
    </div>
  );
}
