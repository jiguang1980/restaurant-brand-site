import type { CompanyProfile, MenuItem, NewsPost, Store } from "@prisma/client";
import { ImageUpload } from "@/components/image-upload";
import { saveCompanyProfile, saveMenuItem, saveNewsPost, saveStore } from "@/lib/actions";

const inputClass = "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-500";
const labelClass = "grid gap-2 text-sm font-semibold text-stone-700";

export function StoreForm({ store }: { store?: Store | null }) {
  return (
    <form action={saveStore} className="grid gap-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <input type="hidden" name="id" value={store?.id || ""} />
      <label className={labelClass}>店名<input required name="name" defaultValue={store?.name} className={inputClass} /></label>
      <label className={labelClass}>住所<input required name="address" defaultValue={store?.address} className={inputClass} /></label>
      <label className={labelClass}>電話番号<input required name="phone" defaultValue={store?.phone} className={inputClass} /></label>
      <label className={labelClass}>営業時間<input required name="hours" defaultValue={store?.hours} className={inputClass} /></label>
      <label className={labelClass}>Google Mapリンク<input required name="googleMapUrl" defaultValue={store?.googleMapUrl} className={inputClass} /></label>
      <label className={labelClass}>店舗画像<ImageUpload name="imageUrl" defaultValue={store?.imageUrl} /></label>
      <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
        <input type="checkbox" name="isPublished" defaultChecked={store?.isPublished ?? true} />
        公開する
      </label>
      <button className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">保存する</button>
    </form>
  );
}

export function MenuItemForm({ item }: { item?: MenuItem | null }) {
  return (
    <form action={saveMenuItem} className="grid gap-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <input type="hidden" name="id" value={item?.id || ""} />
      <label className={labelClass}>分類<input required name="category" defaultValue={item?.category} className={inputClass} /></label>
      <label className={labelClass}>名称<input required name="name" defaultValue={item?.name} className={inputClass} /></label>
      <label className={labelClass}>説明<textarea required name="description" defaultValue={item?.description} className={`${inputClass} min-h-28`} /></label>
      <label className={labelClass}>表示順<input name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} className={inputClass} /></label>
      <label className={labelClass}>画像<ImageUpload name="imageUrl" defaultValue={item?.imageUrl} /></label>
      <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
        <input type="checkbox" name="isRecommended" defaultChecked={item?.isRecommended ?? false} />
        おすすめに表示する
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
        <input type="checkbox" name="isPublished" defaultChecked={item?.isPublished ?? true} />
        公開する
      </label>
      <button className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">保存する</button>
    </form>
  );
}

export function NewsPostForm({ post }: { post?: NewsPost | null }) {
  return (
    <form action={saveNewsPost} className="grid gap-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <input type="hidden" name="id" value={post?.id || ""} />
      <label className={labelClass}>タイトル<input required name="title" defaultValue={post?.title} className={inputClass} /></label>
      <label className={labelClass}>URLスラッグ<input name="slug" defaultValue={post?.slug} className={inputClass} /></label>
      <label className={labelClass}>概要<textarea required name="excerpt" defaultValue={post?.excerpt} className={`${inputClass} min-h-24`} /></label>
      <label className={labelClass}>本文<textarea required name="content" defaultValue={post?.content} className={`${inputClass} min-h-48`} /></label>
      <label className={labelClass}>公開日<input name="publishedAt" type="date" defaultValue={post?.publishedAt.toISOString().slice(0, 10)} className={inputClass} /></label>
      <label className={labelClass}>画像<ImageUpload name="imageUrl" defaultValue={post?.imageUrl} /></label>
      <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
        <input type="checkbox" name="isPublished" defaultChecked={post?.isPublished ?? true} />
        公開する
      </label>
      <button className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">保存する</button>
    </form>
  );
}

export function CompanyForm({ company }: { company?: CompanyProfile | null }) {
  return (
    <form action={saveCompanyProfile} className="grid gap-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <label className={labelClass}>会社名<input required name="name" defaultValue={company?.name} className={inputClass} /></label>
      <label className={labelClass}>ブランドメッセージ<textarea required name="message" defaultValue={company?.message} className={`${inputClass} min-h-36`} /></label>
      <label className={labelClass}>所在地<input required name="address" defaultValue={company?.address} className={inputClass} /></label>
      <label className={labelClass}>電話番号<input required name="phone" defaultValue={company?.phone} className={inputClass} /></label>
      <label className={labelClass}>メールアドレス<input required name="email" type="email" defaultValue={company?.email} className={inputClass} /></label>
      <label className={labelClass}>設立<input required name="founded" defaultValue={company?.founded} className={inputClass} /></label>
      <button className="rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">保存する</button>
    </form>
  );
}
