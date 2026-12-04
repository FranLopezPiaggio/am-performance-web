import { CONTACT } from '@/lib/config/contact';

export default function ShowroomMap() {
  return (
    <div className="relative aspect-video w-full overflow-hidden border border-white/10 bg-brutal-black brutal-shadow lg:aspect-auto lg:h-full lg:min-h-[440px]">
      <iframe
        src={CONTACT.mapsEmbedUrl}
        title="Ubicación del showroom de AM Performance"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full"
        style={{ border: 0 }}
      />
      <a
        href={CONTACT.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 right-3 z-10 border border-white/30 bg-brutal-black/90 px-3 py-2 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-neon-green hover:text-neon-green"
      >
        Abrir en Google Maps
      </a>
    </div>
  );
}
