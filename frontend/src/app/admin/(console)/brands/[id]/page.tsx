import { BrandEditor } from "@/features/adminBrands/ui/BrandEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

type BrandDetail = {
  id: string;
  slug: string;
  name: string;
  external_url: string | null;
  logo_path: string | null;
  hover_logo_path: string | null;
  shape: string | null;
  sort_order: number;
  logo_width: number;
  logo_height: number;
  is_wordmark: boolean;
  is_active: boolean;
};

const shapes = [
  "circle",
  "square",
  "hexagon",
  "diamond",
  "pentagon",
] as const;

export default async function AdminBrandDetailPage({ params }: PageProps) {
  const { id } = await params;
  const result = await backendJson<{ brand: BrandDetail }>(
    `/api/v1/admin/brands/${id}`,
  );

  if (!result.ok) {
    return <p className={styles.error}>{result.message}</p>;
  }

  const brand = result.data.brand;
  const shape = shapes.includes(brand.shape as (typeof shapes)[number])
    ? (brand.shape as (typeof shapes)[number])
    : "circle";

  return (
    <div className={styles.stack}>
      <AdminPageHeader title={brand.name} subtitle={brand.slug} />
      <div className={styles.card}>
        <BrandEditor
          mode="edit"
          brandId={brand.id}
          initial={{
            slug: brand.slug,
            name: brand.name,
            externalUrl: brand.external_url ?? "",
            logoPath: brand.logo_path ?? "",
            hoverLogoPath: brand.hover_logo_path ?? "",
            shape,
            sortOrder: brand.sort_order,
            logoWidth: brand.logo_width,
            logoHeight: brand.logo_height,
            isWordmark: brand.is_wordmark,
            isActive: brand.is_active,
          }}
        />
      </div>
    </div>
  );
}
