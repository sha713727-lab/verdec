import type { DbPool } from "../../shared/server/pool.js";
import { notFound } from "../../shared/server/errors.js";

export type InsightRow = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  role: string;
  sort_order: number;
  department: string;
  format: string;
  author: string;
  body: unknown;
  cover: unknown;
  seo: unknown;
  status: string;
  published_at: Date | null;
  sample_date: string | null;
  word_count: number | null;
  reading_time_minutes: number | null;
  admin_edited_at: Date | null;
  created_at: Date;
  updated_at: Date;
};

export async function listInsightsAdmin(
  pool: DbPool,
  corpId: string,
): Promise<InsightRow[]> {
  const result = await pool.query<InsightRow>(
    `SELECT id, slug, title, summary, role, sort_order, department, format,
            author, body, cover, seo, status, published_at, sample_date,
            word_count, reading_time_minutes, admin_edited_at, created_at, updated_at
     FROM cms_insights
     WHERE corporation_id = $1
     ORDER BY sort_order ASC, created_at DESC`,
    [corpId],
  );
  return result.rows;
}

export async function getInsightById(
  pool: DbPool,
  id: string,
): Promise<InsightRow> {
  const result = await pool.query<InsightRow>(
    `SELECT * FROM cms_insights WHERE id = $1`,
    [id],
  );
  const row = result.rows[0];
  if (!row) throw notFound("Insight not found");
  return row;
}

export async function listPublishedInsights(
  pool: DbPool,
  corpId: string,
): Promise<InsightRow[]> {
  const result = await pool.query<InsightRow>(
    `SELECT * FROM cms_insights
     WHERE corporation_id = $1 AND status = 'published'
     ORDER BY sort_order ASC, published_at DESC NULLS LAST`,
    [corpId],
  );
  return result.rows;
}

export async function getPublishedInsightBySlug(
  pool: DbPool,
  corpId: string,
  slug: string,
): Promise<InsightRow> {
  const result = await pool.query<InsightRow>(
    `SELECT * FROM cms_insights
     WHERE corporation_id = $1 AND slug = $2 AND status = 'published'`,
    [corpId, slug],
  );
  const row = result.rows[0];
  if (!row) throw notFound("Insight not found");
  return row;
}

export async function insertRevision(
  pool: DbPool,
  entityType: string,
  entityId: string,
  snapshot: unknown,
  actorUserId: string | null,
): Promise<void> {
  const rev = await pool.query<{ revision: number }>(
    `SELECT COALESCE(MAX(revision), 0) + 1 AS revision
     FROM cms_revisions
     WHERE entity_type = $1 AND entity_id = $2`,
    [entityType, entityId],
  );
  await pool.query(
    `INSERT INTO cms_revisions (entity_type, entity_id, revision, snapshot, actor_user_id)
     VALUES ($1, $2, $3, $4::jsonb, $5)`,
    [
      entityType,
      entityId,
      rev.rows[0]?.revision ?? 1,
      JSON.stringify(snapshot),
      actorUserId,
    ],
  );
}
