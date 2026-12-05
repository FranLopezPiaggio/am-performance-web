import JsonLd from '@/components/seo/JsonLd';
import { CONTACT } from '@/lib/config/contact';
import { SHOWROOM } from '@/lib/config/showroom';

const FAQ = [
  {
    question: '¿Dónde queda el showroom?',
    answer: `Estamos en ${CONTACT.address}. El horario es ${SHOWROOM.hours}.`,
  },
  {
    question: '¿Necesito reservar para visitarlo?',
    answer: 'Coordinamos la visita por WhatsApp para tener las máquinas listas. Podés escribirnos desde el botón “Agendar visita”.',
  },
  {
    question: '¿Puedo probar las máquinas antes de comprar?',
    answer: 'Sí. En el showroom podés probar el equipamiento y revisar materiales y terminaciones antes de decidir.',
  },
  {
    question: '¿Cómo compro y cómo pido precio?',
    answer: 'Armá el carrito desde el catálogo o escribinos por WhatsApp. Los precios y la disponibilidad se presupuestan por ese canal: no publicamos precios en el sitio.',
  },
  {
    question: '¿Hacen envíos y tienen garantía?',
    answer: 'Hacemos envíos a todo el país y el equipamiento tiene garantía oficial.',
  },
];

export default function ShowroomFaq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section className="py-16 md:py-24 bg-brutal-black border-t border-white/5">
      <JsonLd data={faqJsonLd} />
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mb-10">
          Preguntas frecuentes
        </h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((item) => (
            <div key={item.question} className="py-5">
              <h3 className="font-display uppercase tracking-widest text-lg mb-2">
                {item.question}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
