import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { verifyAdminRequest } from '@/lib/supabase/admin-auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { checkRateLimit, ratelimits } from '@/lib/rate-limit';
import { checkBodySize } from '@/lib/api-security';
import { CONTENT_LABELS, SITE_CONTENT_TAG, TRUST_DEFAULTS } from '@/lib/config/site-content';

export const dynamic = 'force-dynamic';

const contentSchema = z.object({
  items: z.array(z.object({
    key: z.enum(['trust_shipping', 'trust_warranty', 'trust_payments', 'trust_showroom']),
    value: z.string().trim().min(1).max(120),
  })).min(1).max(20),
});

export async function GET() {
  const auth = await verifyAdminRequest();
  if (!auth.authorized) return auth.response;

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('site_content')
      .select('key,value,label,group')
      .order('group')
      .order('key');

    if (error) throw error;
    const items = data?.length
      ? data
      : TRUST_DEFAULTS.map((item) => ({
          key: item.key,
          value: item.value,
          label: CONTENT_LABELS[item.key] ?? item.key,
          group: 'trust',
        }));
    return NextResponse.json({ items });
  } catch (error) {
    console.error('Error fetching site content:', error);
    return NextResponse.json({ error: 'Error al cargar el contenido' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const auth = await verifyAdminRequest();
  if (!auth.authorized) return auth.response;

  const sizeCheck = checkBodySize(req);
  if (sizeCheck) return sizeCheck;

  const rateLimitResponse = await checkRateLimit(req, ratelimits.admin);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    const parsed = contentSchema.parse(await req.json());
    const supabase = createAdminClient();
    const { error } = await supabase
      .from('site_content')
      .upsert(parsed.items.map((item) => ({ ...item, updated_at: new Date().toISOString() })));

    if (error) throw error;
    revalidateTag(SITE_CONTENT_TAG, 'max');
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || 'Datos inválidos' },
        { status: 400 }
      );
    }
    console.error('Error updating site content:', error);
    return NextResponse.json({ error: 'Error al actualizar el contenido' }, { status: 500 });
  }
}
