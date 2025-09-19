import { useState } from 'react';

const moods = [
  {
    label: 'Drop Overclock Dawn',
    description:
      'Kit com placa-mãe Z890 Phantom, Ryzen 9 selecionado, cooler topo aberto e pasta térmica criogênica.',
    stockStatus: 'Lote 50 unidades',
    shipping: 'Envio imediato',
    perks: ['Perfil BIOS incluído', 'Cabos sleeve', 'Stress test validado'],
  },
  {
    label: 'Coleção Creator Flux',
    description:
      'Config focada em render e IA: Threadripper Pro, 128 GB DDR5 ECC e SSD PCIe 5.0 com dissipador ativo.',
    stockStatus: 'Reposição mensal',
    shipping: 'Envio em 4 dias úteis',
    perks: ['Preset Blender', 'Workspace silencioso', 'Backup NVMe hot-swap'],
  },
  {
    label: 'Edição Arena Pulse',
    description:
      'Build competitivo com i7 série K, RTX 5080 OC, monitor 360 Hz e roteador Wi-Fi 7 pronto para LAN.',
    stockStatus: 'Pré-venda limitada',
    shipping: 'Entrega expressa',
    perks: ['Config FPS 360', 'Suporte anti-sag', 'Mesh Wi-Fi incluso'],
  },
];

const MoodToggle = () => {
  const [index, setIndex] = useState(0);
  const activeMood = moods[index];

  const handleNextMood = () => {
    setIndex((prev) => (prev + 1) % moods.length);
  };

  return (
    <section
      id="lancamentos"
      className="mx-auto max-w-5xl px-4 py-16 text-slate-900"
      aria-labelledby="lancamentos-title"
    >
      <div className="rounded-xl border border-slate-200 bg-white px-8 py-10 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Agenda de lançamentos
        </p>
        <h2 id="lancamentos-title" className="mt-4 text-3xl font-semibold text-slate-900">
          {activeMood.label}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">{activeMood.description}</p>
        <ul className="mt-6 space-y-2 text-sm text-slate-600">
          {activeMood.perks.map((perk) => (
            <li key={perk} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              {perk}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 font-semibold uppercase tracking-[0.25em] text-slate-700">
            Estoque: {activeMood.stockStatus}
          </span>
          <span className="inline-flex items-center gap-2 text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {activeMood.shipping}
          </span>
        </div>
        <button
          type="button"
          onClick={handleNextMood}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Ver próximo drop
          <span aria-hidden className="text-base">&gt;</span>
        </button>
      </div>
    </section>
  );
};

export default MoodToggle;
