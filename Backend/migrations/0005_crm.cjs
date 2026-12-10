/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE leads (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      title text NOT NULL,
      contact_name text NOT NULL DEFAULT '',
      contact_email text,
      contact_phone text,
      stage text NOT NULL DEFAULT 'new'
        CHECK (stage IN ('new', 'qualified', 'proposal', 'won', 'lost')),
      source text NOT NULL DEFAULT '',
      payload jsonb NOT NULL DEFAULT '{}'::jsonb,
      converted_client_id uuid REFERENCES clients(id) ON DELETE SET NULL,
      converted_project_id uuid REFERENCES projects(id) ON DELETE SET NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE lead_activities (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
      actor_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
      kind text NOT NULL,
      body text NOT NULL DEFAULT '',
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE lead_stage_history (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
      from_stage text,
      to_stage text NOT NULL,
      actor_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE inquiries (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
      channel text NOT NULL DEFAULT 'web',
      payload jsonb NOT NULL DEFAULT '{}'::jsonb,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE sales_records (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
      client_id uuid REFERENCES clients(id) ON DELETE SET NULL,
      amount_minor bigint NOT NULL DEFAULT 0,
      currency char(3) NOT NULL DEFAULT 'USD',
      closed_at timestamptz,
      created_at timestamptz NOT NULL DEFAULT now()
    );
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS sales_records;
    DROP TABLE IF EXISTS inquiries;
    DROP TABLE IF EXISTS lead_stage_history;
    DROP TABLE IF EXISTS lead_activities;
    DROP TABLE IF EXISTS leads;
  `);
};
