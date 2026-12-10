/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE employees (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      user_id uuid REFERENCES users(id) ON DELETE SET NULL,
      employee_code text,
      full_name text NOT NULL,
      email text,
      status text NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'inactive', 'terminated')),
      hired_on date,
      sensitive_notes text,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE employee_brand_assignments (
      employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
      brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
      PRIMARY KEY (employee_id, brand_id)
    );

    CREATE TABLE attendance_records (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
      work_date date NOT NULL,
      status text NOT NULL DEFAULT 'present',
      notes text NOT NULL DEFAULT '',
      UNIQUE (employee_id, work_date)
    );

    CREATE TABLE leave_requests (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
      starts_on date NOT NULL,
      ends_on date NOT NULL,
      status text NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'approved', 'denied', 'cancelled')),
      reason text NOT NULL DEFAULT '',
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE payroll_runs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      period_start date NOT NULL,
      period_end date NOT NULL,
      status text NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'finalized', 'void')),
      currency char(3) NOT NULL DEFAULT 'USD',
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE payroll_items (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      payroll_run_id uuid NOT NULL REFERENCES payroll_runs(id) ON DELETE CASCADE,
      employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE RESTRICT,
      amount_minor bigint NOT NULL,
      currency char(3) NOT NULL,
      meta jsonb NOT NULL DEFAULT '{}'::jsonb
    );
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS payroll_items;
    DROP TABLE IF EXISTS payroll_runs;
    DROP TABLE IF EXISTS leave_requests;
    DROP TABLE IF EXISTS attendance_records;
    DROP TABLE IF EXISTS employee_brand_assignments;
    DROP TABLE IF EXISTS employees;
  `);
};
