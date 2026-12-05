'use client';

/** React 19 eleva este meta al <head> del documento. */
export default function NoIndexMeta() {
  return <meta name="robots" content="noindex,nofollow" />;
}
