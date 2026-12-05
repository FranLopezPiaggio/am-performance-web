export const SITE_NAME = 'AM Performance';
export const SITE_URL = (
  process.env.APP_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  'https://amperformance.vercel.app'
).replace(/\/$/, '');

export const SITE_DESCRIPTION =
  'Equipamiento profesional para gimnasios, boxes de CrossFit y home gyms en Argentina. Showroom en Banfield y pedidos por WhatsApp.';

export const DEFAULT_OG_IMAGE = '/img/frames/hero-candidates/cand-01.jpg';
