import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchTrustItems, TRUST_DEFAULTS } from '../site-content';

const { mockOrder } = vi.hoisted(() => ({ mockOrder: vi.fn() }));

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    from: () => ({
      select: () => ({ eq: () => ({ order: mockOrder }) }),
    }),
  }),
}));

beforeEach(() => {
  vi.clearAllMocks();
  process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon-key';
});

describe('fetchTrustItems', () => {
  it('falls back to defaults when env vars are missing', async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    const items = await fetchTrustItems();
    expect(items).toEqual(TRUST_DEFAULTS);
  });

  it('falls back to defaults when the query fails', async () => {
    mockOrder.mockResolvedValue({ data: null, error: new Error('DB down') });
    expect(await fetchTrustItems()).toEqual(TRUST_DEFAULTS);
  });

  it('uses DB values for known keys and defaults for missing ones', async () => {
    mockOrder.mockResolvedValue({
      data: [{ key: 'trust_shipping', value: 'Envíos gratis' }],
      error: null,
    });
    const items = await fetchTrustItems();
    expect(items[0].value).toBe('Envíos gratis');
    expect(items[1].value).toBe(TRUST_DEFAULTS[1].value);
  });
});
