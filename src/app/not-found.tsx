import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Package } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-48 pb-24 text-center">
        <div className="inline-block p-8 bg-white/5 border border-white/10 mb-8">
          <Package size={64} className="text-white/20 mx-auto" />
        </div>
        <h1 className="text-4xl font-display uppercase tracking-tighter mb-4">
          Página no encontrada
        </h1>
        <p className="text-white/50 uppercase tracking-widest text-sm mb-12">
          La página que buscás no existe o fue movida.
        </p>
        <Link href="/catalogo" className="brutal-btn inline-block">
          Volver al catálogo
        </Link>
      </div>
      <Footer />
    </main>
  );
}
