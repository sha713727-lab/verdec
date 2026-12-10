/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE brands (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      slug text NOT NULL,
      name text NOT NULL,
      external_url text,
      logo_path text,
      hover_logo_path text,
      shape text,
      is_active boolean NOT NULL DEFAULT true,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, slug)
    );

    CREATE TABLE departments (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      key text NOT NULL,
      name text NOT NULL,
      UNIQUE (corporation_id, key)
    );

    CREATE TABLE brand_memberships (
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
      role_key text NOT NULL DEFAULT 'member',
      PRIMARY KEY (user_id, brand_id)
    );

    CREATE TABLE brand_managers (
      brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      PRIMARY KEY (brand_id, user_id)
    );

    CREATE TABLE services (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      slug text NOT NULL,
      title text NOT NULL,
      summary text NOT NULL DEFAULT '',
      content jsonb NOT NULL DEFAULT '{}'::jsonb,
      status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published', 'archived')),
      published_at timestamptz,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, slug)
    );

    CREATE TABLE service_brand_links (
      service_id uuid PRIMARY KEY REFERENCES services(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      assignment_status text NOT NULL DEFAULT 'unassigned'
        CHECK (assignment_status IN ('assigned', 'unassigned', 'draft')),
      notes text NOT NULL DEFAULT '',
      updated_at timestamptz NOT NULL DEFAULT now()
    );
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS service_brand_links;
    DROP TABLE IF EXISTS services;
    DROP TABLE IF EXISTS brand_managers;
    DROP TABLE IF EXISTS brand_memberships;
    DROP TABLE IF EXISTS departments;
    DROP TABLE IF EXISTS brands;
  `);
};
