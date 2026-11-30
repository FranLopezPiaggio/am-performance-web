-- Editable site copy, managed from /admin/contenido.
-- Public read only; writes go through the service_role admin API.

CREATE TABLE IF NOT EXISTS site_content (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  label TEXT NOT NULL,
  "group" TEXT NOT NULL DEFAULT 'general',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_site_content" ON site_content;
CREATE POLICY "public_select_site_content" ON site_content
  FOR SELECT
  TO anon, authenticated
  USING (true);

INSERT INTO site_content (key, value, label, "group") VALUES
  ('trust_shipping', 'Envíos a todo el país', 'Envíos', 'trust'),
  ('trust_warranty', 'Garantía Oficial', 'Garantía', 'trust'),
  ('trust_payments', 'Pagos Seguros', 'Pagos', 'trust'),
  ('trust_showroom', 'Showroom en Banfield', 'Showroom', 'trust')
ON CONFLICT (key) DO NOTHING;
