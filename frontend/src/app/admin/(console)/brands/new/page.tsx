import { BrandEditor } from "@/features/adminBrands/ui/BrandEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function AdminBrandCreatePage() {
  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Add brand"
        subtitle="Appears in About → OUR WORK when active"
      />
      <div className={styles.card}>
        <BrandEditor
          mode="create"
          initial={{
            slug: "",
            name: "",
            externalUrl: "",
            logoPath: "",
            hoverLogoPath: "",
            shape: "circle",
            sortOrder: 0,
            logoWidth: 1200,
            logoHeight: 1200,
            isWordmark: false,
            isActive: true,
          }}
        />
      </div>
    </div>
  );
}
