/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE numbering_series (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE CASCADE,
      series_key text NOT NULL,
      prefix text NOT NULL DEFAULT '',
      next_number bigint NOT NULL DEFAULT 1,
      UNIQUE (corporation_id, brand_id, series_key)
    );

    CREATE TABLE invoices (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE RESTRICT,
      client_id uuid NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
      number text NOT NULL,
      status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'issued', 'paid', 'void', 'overdue')),
      currency char(3) NOT NULL,
      subtotal_minor bigint NOT NULL DEFAULT 0,
      tax_minor bigint NOT NULL DEFAULT 0,
      total_minor bigint NOT NULL DEFAULT 0,
      issued_at timestamptz,
      due_at timestamptz,
      voided_at timestamptz,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, number)
    );

    CREATE TABLE invoice_lines (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      invoice_id uuid NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
      description text NOT NULL,
      quantity numeric(18,4) NOT NULL DEFAULT 1,
      unit_amount_minor bigint NOT NULL,
      line_total_minor bigint NOT NULL,
      sort_order integer NOT NULL DEFAULT 0
    );

    CREATE TABLE payments (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      invoice_id uuid NOT NULL REFERENCES invoices(id) ON DELETE RESTRICT,
      amount_minor bigint NOT NULL,
      currency char(3) NOT NULL,
      paid_at timestamptz NOT NULL DEFAULT now(),
      method text NOT NULL DEFAULT '',
      reference text NOT NULL DEFAULT '',
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE expenses (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      description text NOT NULL,
      amount_minor bigint NOT NULL,
      currency char(3) NOT NULL,
      spent_at date NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE document_snapshots (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      entity_type text NOT NULL,
      entity_id uuid NOT NULL,
      snapshot jsonb NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS document_snapshots;
    DROP TABLE IF EXISTS expenses;
    DROP TABLE IF EXISTS payments;
    DROP TABLE IF EXISTS invoice_lines;
    DROP TABLE IF EXISTS invoices;
    DROP TABLE IF EXISTS numbering_series;
  `);
};
