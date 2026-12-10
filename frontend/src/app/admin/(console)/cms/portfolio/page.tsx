import { redirect } from "next/navigation";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function AdminCmsPortfolioPage() {
  redirect("/admin/cms/brands");
}
