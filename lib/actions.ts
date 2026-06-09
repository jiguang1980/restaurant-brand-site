"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { toSlug } from "@/lib/format";

function str(formData: FormData, key: string) {
  return String(formData.get(key) || "").trim();
}

function bool(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

export async function saveStore(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const data = {
    name: str(formData, "name"),
    address: str(formData, "address"),
    phone: str(formData, "phone"),
    hours: str(formData, "hours"),
    googleMapUrl: str(formData, "googleMapUrl"),
    imageUrl: str(formData, "imageUrl") || null,
    isPublished: bool(formData, "isPublished")
  };

  if (id) {
    await prisma.store.update({ where: { id: Number(id) }, data });
  } else {
    await prisma.store.create({ data });
  }
  revalidatePath("/");
  revalidatePath("/stores");
  revalidatePath("/admin/stores");
  redirect("/admin/stores");
}

export async function deleteStore(formData: FormData) {
  await requireAdmin();
  await prisma.store.delete({ where: { id: Number(str(formData, "id")) } });
  revalidatePath("/");
  revalidatePath("/stores");
  revalidatePath("/admin/stores");
}

export async function saveMenuItem(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const data = {
    category: str(formData, "category"),
    name: str(formData, "name"),
    description: str(formData, "description"),
    imageUrl: str(formData, "imageUrl") || null,
    isRecommended: bool(formData, "isRecommended"),
    isPublished: bool(formData, "isPublished"),
    sortOrder: Number(str(formData, "sortOrder") || 0)
  };

  if (id) {
    await prisma.menuItem.update({ where: { id: Number(id) }, data });
  } else {
    await prisma.menuItem.create({ data });
  }
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/menu");
  redirect("/admin/menu");
}

export async function deleteMenuItem(formData: FormData) {
  await requireAdmin();
  await prisma.menuItem.delete({ where: { id: Number(str(formData, "id")) } });
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/menu");
}

export async function saveNewsPost(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const title = str(formData, "title");
  const data = {
    title,
    slug: str(formData, "slug") || toSlug(title),
    excerpt: str(formData, "excerpt"),
    content: str(formData, "content"),
    imageUrl: str(formData, "imageUrl") || null,
    isPublished: bool(formData, "isPublished"),
    publishedAt: new Date(str(formData, "publishedAt") || Date.now())
  };

  if (id) {
    await prisma.newsPost.update({ where: { id: Number(id) }, data });
  } else {
    await prisma.newsPost.create({ data });
  }
  revalidatePath("/");
  revalidatePath("/news");
  revalidatePath("/admin/news");
  redirect("/admin/news");
}

export async function deleteNewsPost(formData: FormData) {
  await requireAdmin();
  await prisma.newsPost.delete({ where: { id: Number(str(formData, "id")) } });
  revalidatePath("/");
  revalidatePath("/news");
  revalidatePath("/admin/news");
}

export async function saveCompanyProfile(formData: FormData) {
  await requireAdmin();
  await prisma.companyProfile.upsert({
    where: { id: 1 },
    update: {
      name: str(formData, "name"),
      message: str(formData, "message"),
      address: str(formData, "address"),
      phone: str(formData, "phone"),
      email: str(formData, "email"),
      founded: str(formData, "founded")
    },
    create: {
      id: 1,
      name: str(formData, "name"),
      message: str(formData, "message"),
      address: str(formData, "address"),
      phone: str(formData, "phone"),
      email: str(formData, "email"),
      founded: str(formData, "founded")
    }
  });
  revalidatePath("/");
  revalidatePath("/company");
  revalidatePath("/admin/company");
  redirect("/admin/company");
}
