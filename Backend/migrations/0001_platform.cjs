/** @type {import('node-pg-migrate').MigrationBuilder} */
exports.shorthands = undefined;

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE EXTENSION IF NOT EXISTS pgcrypto;

    CREATE TABLE corporations (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      slug text NOT NULL UNIQUE,
      name text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE corporation_settings (
      corporation_id uuid PRIMARY KEY REFERENCES corporations(id) ON DELETE CASCADE,
      settings jsonb NOT NULL DEFAULT '{}'::jsonb,
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE users (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      email text NOT NULL UNIQUE,
      password_hash text NOT NULL,
      display_name text NOT NULL,
      is_active boolean NOT NULL DEFAULT true,
      must_change_password boolean NOT NULL DEFAULT false,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE sessions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash text NOT NULL UNIQUE,
      expires_at timestamptz NOT NULL,
      revoked_at timestamptz,
      ip inet,
      user_agent text,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE roles (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      key text NOT NULL UNIQUE,
      name text NOT NULL,
      description text NOT NULL DEFAULT ''
    );

    CREATE TABLE permissions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      key text NOT NULL UNIQUE,
      description text NOT NULL DEFAULT ''
    );

    CREATE TABLE role_permissions (
      role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
      permission_id uuid NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
      PRIMARY KEY (role_id, permission_id)
    );

    CREATE TABLE user_roles (
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
      PRIMARY KEY (user_id, role_id)
    );

    CREATE TABLE audit_events (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      actor_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
      action text NOT NULL,
      resource_type text NOT NULL,
      resource_id text,
      brand_id uuid,
      meta jsonb NOT NULL DEFAULT '{}'::jsonb,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE idempotency_keys (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      scope text NOT NULL,
      key text NOT NULL,
      request_hash text NOT NULL,
      response_status integer,
      response_body jsonb,
      created_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (scope, key)
    );

    INSERT INTO roles (key, name, description) VALUES
      ('owner', 'Owner', 'Full corporate authority'),
      ('brand_manager', 'Brand manager', 'Assigned brands only'),
      ('finance', 'Finance', 'Finance and billing scopes'),
      ('hr', 'HR', 'Workforce scopes'),
      ('sales_delivery', 'Sales/delivery', 'Leads clients projects'),
      ('content_editor', 'Content editor', 'CMS draft; publish gated');

    INSERT INTO permissions (key, description) VALUES
      ('admin.access', 'Access admin portal'),
      ('cms.read', 'Read CMS'),
      ('cms.write', 'Write CMS drafts'),
      ('cms.publish', 'Publish CMS'),
      ('brands.manage', 'Manage brands'),
      ('clients.manage', 'Manage clients'),
      ('projects.manage', 'Manage projects'),
      ('crm.manage', 'Manage CRM'),
      ('finance.manage', 'Manage finance'),
      ('payroll.manage', 'Manage payroll'),
      ('employees.manage', 'Manage employees'),
      ('reports.read', 'Read reports'),
      ('settings.security', 'Manage users roles audit');

    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id FROM roles r CROSS JOIN permissions p WHERE r.key = 'owner';

    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id FROM roles r JOIN permissions p ON p.key IN (
      'admin.access','brands.manage','clients.manage','projects.manage','crm.manage','reports.read','cms.read'
    ) WHERE r.key = 'brand_manager';

    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id FROM roles r JOIN permissions p ON p.key IN (
      'admin.access','finance.manage','reports.read','clients.manage'
    ) WHERE r.key = 'finance';

    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id FROM roles r JOIN permissions p ON p.key IN (
      'admin.access','employees.manage','payroll.manage','reports.read'
    ) WHERE r.key = 'hr';

    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id FROM roles r JOIN permissions p ON p.key IN (
      'admin.access','crm.manage','clients.manage','projects.manage','reports.read'
    ) WHERE r.key = 'sales_delivery';

    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id FROM roles r JOIN permissions p ON p.key IN (
      'admin.access','cms.read','cms.write'
    ) WHERE r.key = 'content_editor';
  `);
};

/** @param {import('node-pg-migrate').MigrationBuilder} pgm */
exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS idempotency_keys;
    DROP TABLE IF EXISTS audit_events;
    DROP TABLE IF EXISTS user_roles;
    DROP TABLE IF EXISTS role_permissions;
    DROP TABLE IF EXISTS permissions;
    DROP TABLE IF EXISTS roles;
    DROP TABLE IF EXISTS sessions;
    DROP TABLE IF EXISTS users;
    DROP TABLE IF EXISTS corporation_settings;
    DROP TABLE IF EXISTS corporations;
  `);
};
