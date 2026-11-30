import { getTrustItems } from '@/lib/config/site-content';

export default async function TrustBar() {
  const items = await getTrustItems();

  return (
    <section className="bg-white text-brutal-black py-[17.5px] mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
        {items.map((item) => (
          <h4 key={item.key} className="font-bold uppercase tracking-widest text-xs">
            {item.value}
          </h4>
        ))}
      </div>
    </section>
  );
}
