import { CompanyForm } from "@/components/forms";
import { prisma } from "@/lib/prisma";

export default async function AdminCompanyPage() {
  const company = await prisma.companyProfile.findUnique({ where: { id: 1 } });
  return (
    <div>
      <h1 className="mb-6 text-3xl font-black text-stone-950">会社概要編集</h1>
      <CompanyForm company={company} />
    </div>
  );
}
