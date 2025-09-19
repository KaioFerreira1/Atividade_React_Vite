import Navbar from './components/Navbar.jsx';
import Highlights from './components/Highlights.jsx';
import MoodToggle from './components/MoodToggle.jsx';

const App = () => {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar />
      <main>
        <section id="inicio" className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col-reverse gap-12 px-4 py-16 md:flex-row md:items-center">
            <div className="md:w-1/2 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Linha Nebula Core
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                Setup personalizado para quem monta PC como assinatura
              </h1>
              <p className="text-base text-slate-600">
                Combine placas-mãe, GPUs e refrigeradores modulares em lotes sob demanda. Controle estoque de edições limitadas e ajuste configurações conforme o hype do hardware.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-slate-600">
                <span className="rounded-full border border-slate-300 px-3 py-1">GPU Founders</span>
                <span className="rounded-full border border-slate-300 px-3 py-1">Watercooler custom</span>
                <span className="rounded-full border border-slate-300 px-3 py-1">Entrega calibrada</span>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#colecoes"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Explorar builds prontos
                </a>
                <a
                  href="#lancamentos"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                >
                  Conferir lançamentos raros
                </a>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-700">Build em destaque</p>
                <h3 className="mt-2 text-2xl font-semibold">Nebula Core Phantom</h3>
                <p className="mt-3 text-sm text-slate-600">
                  Combo com Ryzen 9 custom binned, placa-mãe X870E, GPU RTX 5090 Founders e loop AIO silencioso com fans de 120mm invertidos.
                </p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-3xl font-bold">R$18.990</span>
                  <span className="text-xs uppercase tracking-[0.25em] text-slate-500">Pré-montado em 72h</span>
                </div>
                <dl className="mt-5 space-y-2 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <dt>Clock boost</dt>
                    <dd className="font-medium">5.7 GHz</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt>Garantia</dt>
                    <dd className="font-medium">3 anos Nebula Care</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Adicionar ao protótipo
                </button>
              </div>
            </div>
          </div>
        </section>
        <MoodToggle />
        <Highlights />
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        Nebula Store • Hardware modular desde 2025
      </footer>
    </div>
  );
};

export default App;
