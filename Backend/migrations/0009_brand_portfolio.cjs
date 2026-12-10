/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE brands
      ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS logo_width integer NOT NULL DEFAULT 1200,
      ADD COLUMN IF NOT EXISTS logo_height integer NOT NULL DEFAULT 1200,
      ADD COLUMN IF NOT EXISTS is_wordmark boolean NOT NULL DEFAULT false;

    UPDATE brands SET sort_order = sub.rn - 1
    FROM (
      SELECT id, ROW_NUMBER() OVER (PARTITION BY corporation_id ORDER BY name ASC) AS rn
      FROM brands
    ) AS sub
    WHERE brands.id = sub.id AND brands.sort_order = 0;
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    ALTER TABLE brands
      DROP COLUMN IF EXISTS is_wordmark,
      DROP COLUMN IF EXISTS logo_height,
      DROP COLUMN IF EXISTS logo_width,
      DROP COLUMN IF EXISTS sort_order;
  `);
};
