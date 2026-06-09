import { existsSync } from "node:fs";

const required = [
  "app/page.tsx",
  "app/menu/page.tsx",
  "app/stores/page.tsx",
  "app/news/page.tsx",
  "app/company/page.tsx",
  "app/contact/page.tsx",
  "app/admin/login/page.tsx",
  "app/admin/stores/page.tsx",
  "app/admin/menu/page.tsx",
  "app/admin/news/page.tsx",
  "app/admin/company/page.tsx",
  "prisma/schema.prisma",
  "prisma/migrations/20260609000000_init/migration.sql"
];

const missing = required.filter((file) => !existsSync(file));
if (missing.length) {
  console.error(`Missing files:\n${missing.join("\n")}`);
  process.exit(1);
}

console.log("Project structure OK");
