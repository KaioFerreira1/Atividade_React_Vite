const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Coleções', href: '#colecoes' },
  { label: 'Lançamentos', href: '#lancamentos' },
];

const Navbar = () => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#inicio" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900">
          <span className="rounded bg-slate-900 px-2 py-1 text-xs font-bold uppercase tracking-[0.25em] text-white">
            NX
          </span>
          <span>Nebula Store</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="rounded-full px-3 py-1 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-slate-400 hover:text-slate-900 md:inline-flex"
          >
            Conta
          </button>
          <a
            href="#checkout"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Sacola
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-slate-900">2</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
