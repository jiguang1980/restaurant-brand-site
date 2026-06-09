import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "麻辣湯 Tokyoへのお問い合わせページです。店舗、取材、採用、フランチャイズに関するご相談はこちら。"
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <SectionHeading eyebrow="Contact" title="お問い合わせ" description="店舗、取材、採用、フランチャイズなどに関するお問い合わせを受け付けています。" />
      <form className="grid gap-5 rounded-3xl border border-stone-100 bg-white p-6 shadow-sm md:p-8">
        <label className="grid gap-2 text-sm font-semibold text-stone-700">
          お名前
          <input className="rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-brand-500" placeholder="山田 太郎" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-stone-700">
          メールアドレス
          <input type="email" className="rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-brand-500" placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-stone-700">
          お問い合わせ内容
          <textarea className="min-h-40 rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-brand-500" placeholder="お問い合わせ内容をご入力ください。" />
        </label>
        <p className="text-sm leading-6 text-stone-500">
          このフォームは静的サンプルです。運用時はメール送信API、CRM、またはGoogleフォーム等に接続してください。
        </p>
        <button type="button" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">
          送信内容を確認する
        </button>
      </form>
    </div>
  );
}
