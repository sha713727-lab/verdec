/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE employees
      ADD COLUMN IF NOT EXISTS phone text,
      ADD COLUMN IF NOT EXISTS department_id uuid REFERENCES departments(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS designation text NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS shift_timings text NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS monthly_salary_minor bigint,
      ADD COLUMN IF NOT EXISTS salary_currency char(3) NOT NULL DEFAULT 'USD';

    CREATE TABLE IF NOT EXISTS expense_categories (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      name text NOT NULL,
      is_active boolean NOT NULL DEFAULT true,
      created_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (corporation_id, name)
    );

    ALTER TABLE expenses
      ADD COLUMN IF NOT EXISTS category_id uuid REFERENCES expense_categories(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'paid'
        CHECK (payment_status IN ('paid', 'unpaid')),
      ADD COLUMN IF NOT EXISTS is_salary boolean NOT NULL DEFAULT false;

    CREATE TABLE IF NOT EXISTS income_entries (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      amount_minor bigint NOT NULL,
      currency char(3) NOT NULL DEFAULT 'USD',
      source_description text NOT NULL DEFAULT '',
      received_on date NOT NULL,
      remarks text NOT NULL DEFAULT '',
      created_by uuid REFERENCES users(id) ON DELETE SET NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS salary_entries (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      corporation_id uuid NOT NULL REFERENCES corporations(id) ON DELETE CASCADE,
      employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE RESTRICT,
      brand_id uuid REFERENCES brands(id) ON DELETE SET NULL,
      year integer NOT NULL,
      month integer NOT NULL CHECK (month BETWEEN 1 AND 12),
      amount_minor bigint NOT NULL,
      currency char(3) NOT NULL DEFAULT 'USD',
      payment_status text NOT NULL DEFAULT 'unpaid'
        CHECK (payment_status IN ('paid', 'unpaid')),
      remarks text NOT NULL DEFAULT '',
      created_by uuid REFERENCES users(id) ON DELETE SET NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (employee_id, year, month)
    );

    ALTER TABLE leads
      ADD COLUMN IF NOT EXISTS interested_service text NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS assigned_employee_id uuid REFERENCES employees(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS requirements text NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS notes text NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS follow_up_on date;

    ALTER TABLE projects
      ADD COLUMN IF NOT EXISTS start_on date,
      ADD COLUMN IF NOT EXISTS deadline_on date,
      ADD COLUMN IF NOT EXISTS progress_percent integer NOT NULL DEFAULT 0
        CHECK (progress_percent BETWEEN 0 AND 100),
      ADD COLUMN IF NOT EXISTS notes text NOT NULL DEFAULT '',
      ADD COLUMN IF NOT EXISTS deliverables text NOT NULL DEFAULT '';

    ALTER TABLE projects DROP CONSTRAINT IF EXISTS projects_status_check;
    UPDATE projects SET status = 'in_progress' WHERE status = 'active';
    UPDATE projects SET status = 'cancelled' WHERE status = 'archived';
    ALTER TABLE projects ALTER COLUMN status SET DEFAULT 'pending';
    ALTER TABLE projects
      ADD CONSTRAINT projects_status_check
      CHECK (status IN ('pending', 'in_progress', 'on_hold', 'completed', 'cancelled'));

    ALTER TABLE leads DROP CONSTRAINT IF EXISTS leads_stage_check;
    UPDATE leads SET stage = 'contacted' WHERE stage = 'qualified';
    UPDATE leads SET stage = 'in_discussion' WHERE stage = 'proposal';
    ALTER TABLE leads
      ADD CONSTRAINT leads_stage_check
      CHECK (stage IN ('new', 'contacted', 'in_discussion', 'won', 'lost'));

    CREATE TABLE IF NOT EXISTS project_assignees (
      project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
      PRIMARY KEY (project_id, employee_id)
    );

    CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department_id);
    CREATE INDEX IF NOT EXISTS idx_income_corp_date ON income_entries(corporation_id, received_on);
    CREATE INDEX IF NOT EXISTS idx_salary_corp_period ON salary_entries(corporation_id, year, month);
    CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category_id);
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS project_assignees;
    DROP TABLE IF EXISTS salary_entries;
    DROP TABLE IF EXISTS income_entries;
    DROP INDEX IF EXISTS idx_expenses_category;
    ALTER TABLE expenses
      DROP COLUMN IF EXISTS is_salary,
      DROP COLUMN IF EXISTS payment_status,
      DROP COLUMN IF EXISTS category_id;
    DROP TABLE IF EXISTS expense_categories;
    ALTER TABLE leads
      DROP COLUMN IF EXISTS follow_up_on,
      DROP COLUMN IF EXISTS notes,
      DROP COLUMN IF EXISTS requirements,
      DROP COLUMN IF EXISTS assigned_employee_id,
      DROP COLUMN IF EXISTS interested_service;
    ALTER TABLE projects
      DROP COLUMN IF EXISTS deliverables,
      DROP COLUMN IF EXISTS notes,
      DROP COLUMN IF EXISTS progress_percent,
      DROP COLUMN IF EXISTS deadline_on,
      DROP COLUMN IF EXISTS start_on;
    ALTER TABLE employees
      DROP COLUMN IF EXISTS salary_currency,
      DROP COLUMN IF EXISTS monthly_salary_minor,
      DROP COLUMN IF EXISTS shift_timings,
      DROP COLUMN IF EXISTS designation,
      DROP COLUMN IF EXISTS department_id,
      DROP COLUMN IF EXISTS phone;
  `);
};
