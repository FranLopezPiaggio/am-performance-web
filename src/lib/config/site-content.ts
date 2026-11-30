import { unstable_cache } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import type { SiteContent } from '@/types/database';

export const SITE_CONTENT_TAG = 'site-content';

export type TrustItem = { key: string; value: string };

export const TRUST_DEFAULTS: TrustItem[] = [
  { key: 'trust_shipping', value: 'Envíos a todo el país' },
  { key: 'trust_warranty', value: 'Garantía Oficial' },
  { key: 'trust_payments', value: 'Pagos Seguros' },
  { key: 'trust_showroom', value: 'Showroom en Banfield' },
];

export const CONTENT_LABELS: Record<string, string> = {
  trust_shipping: 'Envíos',
  trust_warranty: 'Garantía',
  trust_payments: 'Pagos',
  trust_showroom: 'Showroom',
};

export async function fetchTrustItems(): Promise<TrustItem[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return TRUST_DEFAULTS;

  try {
    const supabase = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase
      .from('site_content')
      .select('key,value')
      .eq('group', 'trust')
      .order('key');

    if (error || !data?.length) return TRUST_DEFAULTS;

    const rows = data as Pick<SiteContent, 'key' | 'value'>[];
    const byKey = new Map(rows.map((row) => [row.key, row.value]));
    return TRUST_DEFAULTS.map(({ key, value }) => ({ key, value: byKey.get(key) ?? value }));
  } catch {
    return TRUST_DEFAULTS;
  }
}

export const getTrustItems = unstable_cache(fetchTrustItems, ['trust-items'], {
  revalidate: 60,
  tags: [SITE_CONTENT_TAG],
});
