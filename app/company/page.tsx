import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "会社概要",
  description: "麻辣湯 Tokyoの会社概要、ブランドメッセージ、所在地、連絡先をご案内します。"
};

export default async function CompanyPage() {
  const company = await prisma.companyProfile.findUnique({ where: { id: 1 } });

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <SectionHeading eyebrow="Company" title="会社概要" description="食を通じて、日常に少し元気が出る時間を届けます。" />
      <div className="rounded-3xl border border-stone-100 bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-2xl font-bold">{company?.name || "麻辣湯 Tokyo"}</h2>
        <p className="mt-4 whitespace-pre-wrap leading-8 text-stone-700">{company?.message}</p>
        <dl className="mt-8 grid gap-4 text-sm md:grid-cols-2">
          <div className="rounded-2xl bg-brand-50 p-4"><dt className="font-bold">所在地</dt><dd className="mt-2">{company?.address}</dd></div>
          <div className="rounded-2xl bg-brand-50 p-4"><dt className="font-bold">電話番号</dt><dd className="mt-2">{company?.phone}</dd></div>
          <div className="rounded-2xl bg-brand-50 p-4"><dt className="font-bold">メール</dt><dd className="mt-2">{company?.email}</dd></div>
          <div className="rounded-2xl bg-brand-50 p-4"><dt className="font-bold">設立</dt><dd className="mt-2">{company?.founded}</dd></div>
        </dl>
      </div>
    </div>
  );
}
