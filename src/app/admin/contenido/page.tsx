import ContentEditor from '@/components/admin/ContentEditor';

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-display uppercase tracking-tighter mb-2">
          Contenido
        </h1>
        <p className="text-white/60">Textos editables del sitio.</p>
      </div>
      <ContentEditor />
    </div>
  );
}
