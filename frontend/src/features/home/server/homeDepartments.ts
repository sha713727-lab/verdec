import "server-only";

import { departments } from "@/features/home/model/vordechContent";
import type { HomeDepartmentsSection } from "@/features/home/model/departmentTypes";
import { backendPublicJson } from "@/shared/server/backendFetch";

const staticSection: HomeDepartmentsSection = {
  eyebrow: "WHAT WE DO",
  heading: "Three departments. One connected company.",
  items: departments.map((item) => ({
    number: item.number,
    name: item.name,
    descriptor: item.descriptor,
    copy: item.copy,
    href: item.href,
  })),
};

export async function getHomeDepartmentsSection(): Promise<HomeDepartmentsSection> {
  if (!process.env.BACKEND_URL?.trim()) {
    return staticSection;
  }

  const result = await backendPublicJson<{
    eyebrow: string;
    heading: string;
    items: Array<{
      id: string;
      slug: string;
      number: string;
      name: string;
      descriptor: string;
      copy: string;
      href: string;
    }>;
  }>("/api/v1/public/home/departments");

  if (!result.ok) {
    if (process.env.PUBLIC_CMS_SOURCE?.trim().toLowerCase() === "backend") {
      throw new Error(`Homepage departments unavailable: ${result.message}`);
    }
    return staticSection;
  }

  if (result.data.items.length === 0) {
    return staticSection;
  }

  return {
    eyebrow: result.data.eyebrow,
    heading: result.data.heading,
    items: result.data.items.map((item) => ({
      id: item.id,
      slug: item.slug,
      number: item.number,
      name: item.name,
      descriptor: item.descriptor,
      copy: item.copy,
      href: item.href,
    })),
  };
}
