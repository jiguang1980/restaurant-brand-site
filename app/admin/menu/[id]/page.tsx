import { notFound } from "next/navigation";
import { MenuItemForm } from "@/components/forms";
import { prisma } from "@/lib/prisma";

type EditMenuItemPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMenuItemPage({ params }: EditMenuItemPageProps) {
  const { id } = await params;
  const item = await prisma.menuItem.findUnique({ where: { id: Number(id) } });
  if (!item) notFound();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-black text-stone-950">メニューを編集</h1>
      <MenuItemForm item={item} />
    </div>
  );
}
