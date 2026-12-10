import type pg from "pg";
import type { Counts } from "./counts.js";

export function tally(
  counts: Counts,
  outcome: { kind: keyof Counts; entityId?: string },
): void {
  counts[outcome.kind] += 1;
}

export async function upsertWithLedger(
  pool: pg.Pool,
  args: {
    corpId: string;
    sourceKey: string;
    entityType: string;
    checksum: string;
    dryRun: boolean;
    protectAdminEdits?: boolean;
    apply: () => Promise<string>;
  },
): Promise<{ kind: keyof Counts; entityId?: string }> {
  const existing = await pool.query<{
    checksum: string;
    entity_id: string | null;
  }>(
    `SELECT checksum, entity_id FROM import_ledger
     WHERE corporation_id = $1 AND source_key = $2`,
    [args.corpId, args.sourceKey],
  );
  const row = existing.rows[0];
  if (row && row.checksum === args.checksum) {
    return row.entity_id
      ? { kind: "skip", entityId: row.entity_id }
      : { kind: "skip" };
  }

  if (args.protectAdminEdits && row?.entity_id) {
    const edited = await pool.query<{ admin_edited_at: Date | null }>(
      `SELECT admin_edited_at FROM cms_insights WHERE id = $1`,
      [row.entity_id],
    );
    if (edited.rows[0]?.admin_edited_at) {
      return { kind: "conflict", entityId: row.entity_id };
    }
  }

  if (args.dryRun) {
    return { kind: row ? "update" : "insert" };
  }

  const entityId = await args.apply();
  await pool.query(
    `INSERT INTO import_ledger (
       corporation_id, source_key, entity_type, entity_id, checksum, last_imported_at
     ) VALUES ($1,$2,$3,$4,$5, now())
     ON CONFLICT (corporation_id, source_key) DO UPDATE SET
       entity_id = EXCLUDED.entity_id,
       checksum = EXCLUDED.checksum,
       last_imported_at = now(),
       skipped_reason = NULL`,
    [args.corpId, args.sourceKey, args.entityType, entityId, args.checksum],
  );
  return { kind: row ? "update" : "insert", entityId };
}
