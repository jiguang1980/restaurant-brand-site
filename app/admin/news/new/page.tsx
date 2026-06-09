import { NewsPostForm } from "@/components/forms";

export default function NewNewsPostPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-black text-stone-950">お知らせを追加</h1>
      <NewsPostForm />
    </div>
  );
}
