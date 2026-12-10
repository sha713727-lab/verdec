/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE media_assets (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      public_path text NOT NULL,
      storage_path text NOT NULL,
      mime_type text,
      width integer,
      height integer,
      checksum text,
      alt_text text NOT NULL DEFAULT '',
      created_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, public_path)
    );

    CREATE TABLE cms_pages (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      slug text NOT NULL,
      title text NOT NULL,
      status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published', 'archived')),
      seo jsonb NOT NULL DEFAULT '{}'::jsonb,
      published_at timestamptz,
      admin_edited_at timestamptz,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, slug)
    );

    CREATE TABLE cms_sections (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      page_id uuid NOT NULL REFERENCES cms_pages(id) ON DELETE CASCADE,
      section_key text NOT NULL,
      sort_order integer NOT NULL DEFAULT 0,
      payload jsonb NOT NULL DEFAULT '{}'::jsonb,
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (page_id, section_key)
    );

    CREATE TABLE cms_insights (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      source_key text,
      slug text NOT NULL,
      title text NOT NULL,
      summary text NOT NULL DEFAULT '',
      role text NOT NULL DEFAULT 'index',
      sort_order integer NOT NULL DEFAULT 0,
      department text NOT NULL DEFAULT '',
      format text NOT NULL DEFAULT '',
      author text NOT NULL DEFAULT '',
      body jsonb NOT NULL DEFAULT '{}'::jsonb,
      cover jsonb NOT NULL DEFAULT '{}'::jsonb,
      seo jsonb NOT NULL DEFAULT '{}'::jsonb,
      status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published', 'archived')),
      published_at timestamptz,
      sample_date date,
      word_count integer,
      reading_time_minutes integer,
      admin_edited_at timestamptz,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, slug)
    );

    CREATE TABLE cms_categories (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      key text NOT NULL,
      label text NOT NULL,
      UNIQUE (corporation_id, key)
    );

    CREATE TABLE cms_faqs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      question text NOT NULL,
      answer text NOT NULL,
      sort_order integer NOT NULL DEFAULT 0,
      status text NOT NULL DEFAULT 'published'
        CHECK (status IN ('draft', 'published', 'archived')),
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE cms_nav (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      payload jsonb NOT NULL DEFAULT '[]'::jsonb,
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id)
    );

    CREATE TABLE cms_footer (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      payload jsonb NOT NULL DEFAULT '{}'::jsonb,
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id)
    );

    CREATE TABLE cms_contact_settings (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      payload jsonb NOT NULL DEFAULT '{}'::jsonb,
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id)
    );

    CREATE TABLE cms_legal_docs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      doc_key text NOT NULL,
      title text NOT NULL,
      body jsonb NOT NULL DEFAULT '{}'::jsonb,
      is_published boolean NOT NULL DEFAULT false,
      published_at timestamptz,
      admin_edited_at timestamptz,
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, doc_key)
    );

    CREATE TABLE cms_revisions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      entity_type text NOT NULL,
      entity_id uuid NOT NULL,
      revision integer NOT NULL,
      snapshot jsonb NOT NULL,
      actor_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (entity_type, entity_id, revision)
    );

    CREATE TABLE slug_aliases (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      entity_type text NOT NULL,
      old_slug text NOT NULL,
      new_slug text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, entity_type, old_slug)
    );

    CREATE TABLE import_ledger (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      source_key text NOT NULL,
      entity_type text NOT NULL,
      entity_id uuid,
      checksum text NOT NULL,
      last_imported_at timestamptz NOT NULL DEFAULT now(),
      skipped_reason text,
      UNIQUE (corporation_id, source_key)
    );

    CREATE TABLE import_source_keys (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      ledger_id uuid NOT NULL REFERENCES import_ledger(id) ON DELETE CASCADE,
      meta jsonb NOT NULL DEFAULT '{}'::jsonb
    );
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS import_source_keys;
    DROP TABLE IF EXISTS import_ledger;
    DROP TABLE IF EXISTS slug_aliases;
    DROP TABLE IF EXISTS cms_revisions;
    DROP TABLE IF EXISTS cms_legal_docs;
    DROP TABLE IF EXISTS cms_contact_settings;
    DROP TABLE IF EXISTS cms_footer;
    DROP TABLE IF EXISTS cms_nav;
    DROP TABLE IF EXISTS cms_faqs;
    DROP TABLE IF EXISTS cms_categories;
    DROP TABLE IF EXISTS cms_insights;
    DROP TABLE IF EXISTS cms_sections;
    DROP TABLE IF EXISTS cms_pages;
    DROP TABLE IF EXISTS media_assets;
  `);
};
