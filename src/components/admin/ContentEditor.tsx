'use client';

import { useEffect, useState } from 'react';

type ContentItem = { key: string; value: string; label: string; group: string };

export default function ContentEditor() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/content')
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data: { items: ContentItem[] }) => {
        if (!active) return;
        setItems(data.items);
        setValues(Object.fromEntries(data.items.map((item) => [item.key, item.value])));
      })
      .catch(() => {
        if (active) setMessage('No se pudo cargar el contenido');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({ key: item.key, value: values[item.key] ?? '' })),
        }),
      });
      if (!res.ok) throw new Error();
      setMessage('Cambios guardados');
    } catch {
      setMessage('No se pudo guardar');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-white/40 uppercase tracking-widest text-sm">Cargando…</p>;
  }

  return (
    <div className="bg-white/5 border border-white/10 p-6 space-y-4">
      {items.map((item) => (
        <div key={item.key} className="grid md:grid-cols-[1fr_2fr] gap-4 items-center">
          <label htmlFor={item.key} className="text-sm uppercase tracking-widest text-white/60">
            {item.label}
          </label>
          <input
            id={item.key}
            value={values[item.key] ?? ''}
            onChange={(e) => setValues((prev) => ({ ...prev, [item.key]: e.target.value }))}
            maxLength={120}
            className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-neon-green focus:outline-none"
          />
        </div>
      ))}
      <div className="flex items-center gap-4 pt-2">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="brutal-btn disabled:opacity-50"
        >
          {saving ? 'Guardando…' : 'Guardar cambios'}
        </button>
        {message && (
          <span
            role="status"
            className={`text-sm ${message === 'Cambios guardados' ? 'text-neon-green' : 'text-red-400'}`}
          >
            {message}
          </span>
        )}
      </div>
    </div>
  );
}
