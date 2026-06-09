import { notFound } from "next/navigation";
import { StoreForm } from "@/components/forms";
import { prisma } from "@/lib/prisma";

type EditStorePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditStorePage({ params }: EditStorePageProps) {
  const { id } = await params;
  const store = await prisma.store.findUnique({ where: { id: Number(id) } });
  if (!store) notFound();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-black text-stone-950">店舗を編集</h1>
      <StoreForm store={store} />
    </div>
  );
}
