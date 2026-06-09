import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.companyProfile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "麻辣湯 Tokyo",
      message:
        "本場の香りと日本の食文化に寄り添うやさしさを大切に、毎日食べたくなる麻辣湯をお届けします。",
      address: "東京都新宿区西新宿1-1-1",
      phone: "03-0000-0000",
      email: "info@example.com",
      founded: "2026年"
    }
  });

  const stores = [
    {
      name: "麻辣湯 Tokyo 新宿店",
      address: "東京都新宿区西新宿1-1-1",
      phone: "03-0000-0001",
      hours: "11:00-22:00",
      googleMapUrl: "https://maps.google.com/?q=Shinjuku",
      imageUrl: "/images/store-placeholder.svg"
    },
    {
      name: "麻辣湯 Tokyo 渋谷店",
      address: "東京都渋谷区道玄坂1-1-1",
      phone: "03-0000-0002",
      hours: "11:00-23:00",
      googleMapUrl: "https://maps.google.com/?q=Shibuya",
      imageUrl: "/images/store-placeholder.svg"
    }
  ];
  for (const store of stores) {
    const exists = await prisma.store.findFirst({ where: { name: store.name } });
    if (!exists) await prisma.store.create({ data: store });
  }

  const menuItems = [
    {
      category: "おすすめ",
      name: "旨辛マーラータン",
      description: "花椒の香りと旨みのある辛さが広がる、定番の一杯です。",
      imageUrl: "/images/menu-placeholder.svg",
      isRecommended: true,
      sortOrder: 1
    },
    {
      category: "おすすめ",
      name: "白湯マーラータン",
      description: "まろやかな白湯スープに薬膳の香りを合わせました。",
      imageUrl: "/images/menu-placeholder.svg",
      isRecommended: true,
      sortOrder: 2
    },
    {
      category: "トッピング",
      name: "野菜たっぷりセット",
      description: "季節の野菜をバランスよく楽しめるセットです。",
      imageUrl: "/images/menu-placeholder.svg",
      sortOrder: 3
    }
  ];
  for (const item of menuItems) {
    const exists = await prisma.menuItem.findFirst({ where: { name: item.name } });
    if (!exists) await prisma.menuItem.create({ data: item });
  }

  await prisma.newsPost.upsert({
    where: { slug: "website-open" },
    update: {},
    create: {
      title: "公式サイトを公開しました",
      slug: "website-open",
      excerpt: "店舗情報や最新メニューをお知らせします。",
      content:
        "麻辣湯 Tokyoの公式サイトを公開しました。新メニューや店舗情報を随時更新してまいります。",
      imageUrl: "/images/news-placeholder.svg"
    }
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
