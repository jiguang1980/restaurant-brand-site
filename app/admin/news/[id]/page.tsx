import { notFound } from "next/navigation";
import { NewsPostForm } from "@/components/forms";
import { prisma } from "@/lib/prisma";

type EditNewsPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditNewsPostPage({ params }: EditNewsPostPageProps) {
  const { id } = await params;
  const post = await prisma.newsPost.findUnique({ where: { id: Number(id) } });
  if (!post) notFound();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-black text-stone-950">お知らせを編集</h1>
      <NewsPostForm post={post} />
    </div>
  );
}
