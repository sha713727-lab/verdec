import { FinanceSubnav } from "@/features/adminFinance/ui/FinanceSubnav";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

export default function AdminFinanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.stack}>
      <FinanceSubnav />
      {children}
    </div>
  );
}
