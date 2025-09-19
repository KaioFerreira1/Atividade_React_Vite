const features = [
  {
    title: 'Assinaturas de upgrade',
    description:
      'Configure ciclos de troca de GPU, SSD ou kit RAM e mantenha clientes sempre no topo das specs.',
    tag: 'Ciclo contínuo',
  },
  {
    title: 'Checkout orientado a benchmarks',
    description:
      'Colete dados de uso, indique presets otimizados e monte carrinhos com base em FPS alvo ou workload.',
    tag: 'Checkout',
  },
  {
    title: 'Conteúdo técnico humanizado',
    description:
      'Distribua guias rápidos, comparativos interativos e alertas de compatibilidade direto no catálogo.',
    tag: 'Experiência',
  },
];

const Highlights = () => {
  return (
    <section
      id="colecoes"
      className="mx-auto max-w-6xl px-4 py-16 text-slate-900"
      aria-labelledby="colecoes-title"
    >
      <div className="mb-12 max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Plataforma Nebula Core
        </p>
        <h2 id="colecoes-title" className="text-3xl font-semibold">
          Os módulos que mantêm o inventário de hardware sempre atual
        </h2>
        <p className="text-base text-slate-600">
          Do recomendador de builds a campanhas com bundles exclusivos, cada componente deste kit mostra como vender peças high-end sem travar operação.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              {feature.tag}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Highlights;
