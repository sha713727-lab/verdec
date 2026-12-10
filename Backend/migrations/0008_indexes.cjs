/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE INDEX idx_sessions_user ON sessions(user_id);
    CREATE INDEX idx_sessions_expires ON sessions(expires_at) WHERE revoked_at IS NULL;
    CREATE INDEX idx_audit_actor ON audit_events(actor_user_id, created_at DESC);
    CREATE INDEX idx_brands_corp ON brands(corporation_id);
    CREATE INDEX idx_memberships_user ON brand_memberships(user_id);
    CREATE INDEX idx_services_status ON services(corporation_id, status);
    CREATE INDEX idx_insights_status_slug ON cms_insights(corporation_id, status, slug);
    CREATE INDEX idx_insights_published ON cms_insights(corporation_id, published_at DESC)
      WHERE status = 'published';
    CREATE INDEX idx_clients_corp ON clients(corporation_id, status);
    CREATE INDEX idx_projects_brand ON projects(brand_id, status);
    CREATE INDEX idx_leads_stage ON leads(corporation_id, stage, updated_at DESC);
    CREATE INDEX idx_invoices_brand_status ON invoices(brand_id, status, issued_at DESC);
    CREATE INDEX idx_employees_corp ON employees(corporation_id, status);
    CREATE INDEX idx_import_ledger_key ON import_ledger(corporation_id, source_key);
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP INDEX IF EXISTS idx_import_ledger_key;
    DROP INDEX IF EXISTS idx_employees_corp;
    DROP INDEX IF EXISTS idx_invoices_brand_status;
    DROP INDEX IF EXISTS idx_leads_stage;
    DROP INDEX IF EXISTS idx_projects_brand;
    DROP INDEX IF EXISTS idx_clients_corp;
    DROP INDEX IF EXISTS idx_insights_published;
    DROP INDEX IF EXISTS idx_insights_status_slug;
    DROP INDEX IF EXISTS idx_services_status;
    DROP INDEX IF EXISTS idx_memberships_user;
    DROP INDEX IF EXISTS idx_brands_corp;
    DROP INDEX IF EXISTS idx_audit_actor;
    DROP INDEX IF EXISTS idx_sessions_expires;
    DROP INDEX IF EXISTS idx_sessions_user;
  `);
};
