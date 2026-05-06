export function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-100 bg-white/60 backdrop-blur">
      <div className="container-page flex flex-col gap-2 py-10 text-sm text-slate-700 md:flex-row md:items-center md:justify-between">
        <p className="font-semibold text-slate-900">GrowMart Gardening</p>
        <p>Manual checkout • Local delivery/pickup • © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

