import dynamic from 'next/dynamic';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ProyectosContent = dynamic(() => import('@/components/proyectos/ProyectosContent'));

export const metadata: Metadata = {
  title: 'Diseño y equipamiento de gimnasios a medida',
  description:
    'Contanos qué espacio querés equipar y te preparamos una cotización sin cargo: distribución, equipamiento e instalación de tu gimnasio o box.',
  alternates: { canonical: '/proyectos' },
};

export default function ProyectosPage() {
  return (
    <>
      <Navbar />
      <ProyectosContent />
      <Footer />
    </>
  );
}
