import React from 'react';
import { ArrowUpRight, Clock3, Instagram, MapPin, MessageCircle, Sparkles, Truck } from 'lucide-react';

const whatsappUrl = 'https://wa.me/258845221800?text=Ol%C3%A1%2C%20Eleganza!%20Gostaria%20de%20saber%20mais.';
const instagramUrl = 'https://www.instagram.com/eleganza.mz_/';

const gallery = [
  { image: '/images/eleganza-hair.jpg', label: 'Cabelo', description: 'Cuidados e penteados' },
  { image: '/images/eleganza-beauty.jpg', label: 'Beleza', description: 'Detalhes que realçam' },
  { image: '/images/eleganza-fashion.jpg', label: 'Moda', description: 'Estilo para cada ocasião' },
  { image: '/images/eleganza-style.jpg', label: 'Elegância', description: 'Inspiração para o teu look' },
];

const SalonShowcase: React.FC = () => (
  <div className="space-y-14 pb-16">
    <section className="relative isolate overflow-hidden rounded-[2rem] bg-stone-950 text-white shadow-2xl shadow-amber-950/10">
      <img
        src="/images/eleganza-hair.jpg"
        alt="Profissional a cuidar do cabelo de uma cliente"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-40"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950 via-stone-950/80 to-stone-950/10" />
      <div className="max-w-3xl px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-100/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
          <Sparkles size={15} />
          Saúde, beleza e moda
        </div>
        <p className="mb-3 text-sm font-semibold tracking-wide text-amber-200">Eleganza by Maina Mahoc</p>
        <h1 className="max-w-2xl text-4xl font-black leading-tight sm:text-6xl">
          Realça a tua beleza. <span className="text-amber-300">Veste o teu estilo.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
          Um espaço dedicado ao cabelo, à beleza e à moda. Vem descobrir a Eleganza.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 font-bold text-stone-950 transition hover:bg-amber-300"
          >
            <MessageCircle size={18} />
            Fale connosco
            <ArrowUpRight size={16} />
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
          >
            <Instagram size={18} />
            @eleganza.mz_
          </a>
        </div>
      </div>
    </section>

    <section aria-label="Informações da Eleganza" className="grid gap-4 md:grid-cols-3">
      <div className="flex items-start gap-4 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
        <span className="rounded-xl bg-amber-50 p-3 text-amber-700"><Clock3 size={21} /></span>
        <div>
          <h2 className="font-bold text-stone-900">Estamos abertos</h2>
          <p className="mt-1 text-sm text-stone-600">De segunda a sábado</p>
        </div>
      </div>
      <a
        href="https://maps.google.com/?q=Av.+Em%C3%ADlia+Da%C3%BAsse+449+Maputo"
        target="_blank"
        rel="noreferrer"
        className="flex items-start gap-4 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm transition hover:border-amber-300"
      >
        <span className="rounded-xl bg-amber-50 p-3 text-amber-700"><MapPin size={21} /></span>
        <div>
          <h2 className="font-bold text-stone-900">Visite-nos</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Av. Emília Daússe, próximo à Escola de Condução Internacional, n.º 449</p>
        </div>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-start gap-4 rounded-2xl border border-amber-100 bg-white p-5 shadow-sm transition hover:border-amber-300"
      >
        <span className="rounded-xl bg-amber-50 p-3 text-amber-700"><Truck size={21} /></span>
        <div>
          <h2 className="font-bold text-stone-900">Enviamos</h2>
          <p className="mt-1 text-sm text-stone-600">Ligue ou escreva: 845 221 800</p>
        </div>
      </a>
    </section>

    <section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Eleganza</p>
          <h2 className="mt-2 text-3xl font-black text-stone-900">Beleza em cada detalhe</h2>
        </div>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-1 text-sm font-bold text-amber-800 hover:text-amber-600 sm:inline-flex"
        >
          Ver Instagram <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {gallery.map((item) => (
          <article key={item.image} className="group relative overflow-hidden rounded-2xl bg-stone-200">
            <img
              src={item.image}
              alt={`${item.label}: ${item.description}`}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 p-4 text-white">
              <h3 className="text-lg font-black">{item.label}</h3>
              <p className="mt-1 text-xs text-white/85">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <footer className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-stone-900 px-6 py-5 text-center text-sm text-stone-300 sm:flex-row sm:text-left">
      <p>Eleganza by Maina Mahoc <span className="text-amber-300">· Saúde, beleza e moda</span></p>
      <a href="tel:+258845221800" className="font-bold text-amber-300 hover:text-amber-200">845 221 800</a>
    </footer>
  </div>
);

export default SalonShowcase;
