export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-xs text-muted md:flex-row">
        <p>// build: frontend estático · React + Vite + Tailwind</p>
        <p>© {new Date().getFullYear()} — todos os direitos reservados</p>
      </div>
    </footer>
  );
}
