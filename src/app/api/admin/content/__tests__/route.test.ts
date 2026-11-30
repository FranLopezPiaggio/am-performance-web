import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET, PATCH } from '../route';

const {
  mockVerifyAdmin,
  mockSelect,
  mockUpsert,
  mockCheckBodySize,
  mockCheckRateLimit,
  mockRevalidateTag,
} = vi.hoisted(() => ({
  mockVerifyAdmin: vi.fn(),
  mockSelect: vi.fn(),
  mockUpsert: vi.fn(),
  mockCheckBodySize: vi.fn(),
  mockCheckRateLimit: vi.fn(),
  mockRevalidateTag: vi.fn(),
}));

vi.mock('@/lib/supabase/admin-auth', () => ({ verifyAdminRequest: mockVerifyAdmin }));
vi.mock('@/lib/api-security', () => ({ checkBodySize: mockCheckBodySize }));
vi.mock('@/lib/rate-limit', () => ({ checkRateLimit: mockCheckRateLimit, ratelimits: { admin: {} } }));
vi.mock('next/cache', () => ({ revalidateTag: mockRevalidateTag }));
vi.mock('@/lib/config/site-content', () => ({
  SITE_CONTENT_TAG: 'site-content',
  CONTENT_LABELS: { trust_shipping: 'Envíos' },
  TRUST_DEFAULTS: [{ key: 'trust_shipping', value: 'Envíos a todo el país' }],
}));
vi.mock('@/lib/supabase/admin', () => ({
  createAdminClient: () => ({
    from: () => ({
      select: () => ({ order: () => ({ order: mockSelect }) }),
      upsert: mockUpsert,
    }),
  }),
}));

const validBody = {
  items: [
    { key: 'trust_shipping', value: 'Envíos a todo el país' },
    { key: 'trust_showroom', value: 'Showroom en Banfield' },
  ],
};

function patch(body: unknown): Promise<Response> {
  return PATCH(new Request('http://localhost/api/admin/content', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }));
}

beforeEach(() => {
  vi.clearAllMocks();
  mockVerifyAdmin.mockResolvedValue({ authorized: true, userId: 'u1' });
  mockCheckBodySize.mockReturnValue(null);
  mockCheckRateLimit.mockResolvedValue(null);
  mockUpsert.mockResolvedValue({ error: null });
  mockSelect.mockResolvedValue({ data: [], error: null });
});

describe('/api/admin/content', () => {
  it('rejects unauthenticated GET', async () => {
    mockVerifyAdmin.mockResolvedValue({
      authorized: false,
      response: new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 }),
    });
    const res = await GET();
    expect(res.status).toBe(401);
  });

  it('rejects unauthenticated PATCH', async () => {
    mockVerifyAdmin.mockResolvedValue({
      authorized: false,
      response: new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 }),
    });
    const res = await patch(validBody);
    expect(res.status).toBe(401);
    expect(mockUpsert).not.toHaveBeenCalled();
  });

  it('returns the editable items', async () => {
    mockSelect.mockResolvedValue({ data: [{ key: 'trust_shipping', value: 'X' }], error: null });
    const res = await GET();
    expect(res.status).toBe(200);
    expect((await res.json()).items).toHaveLength(1);
  });

  it('falls back to defaults when the table is empty', async () => {
    mockSelect.mockResolvedValue({ data: [], error: null });
    const res = await GET();
    const body = await res.json();
    expect(body.items).toEqual([
      { key: 'trust_shipping', value: 'Envíos a todo el país', label: 'Envíos', group: 'trust' },
    ]);
  });

  it('rejects a key outside the allowlist', async () => {
    const res = await patch({ items: [{ key: 'arbitrary', value: 'x' }] });
    expect(res.status).toBe(400);
    expect(mockUpsert).not.toHaveBeenCalled();
  });

  it('rejects empty values', async () => {
    const res = await patch({ items: [{ key: 'trust_shipping', value: '   ' }] });
    expect(res.status).toBe(400);
  });

  it('upserts valid items and invalidates the cache tag', async () => {
    const res = await patch(validBody);
    expect(res.status).toBe(200);
    expect(mockUpsert).toHaveBeenCalledTimes(1);
    expect(mockRevalidateTag).toHaveBeenCalledWith('site-content', 'max');
  });
});
