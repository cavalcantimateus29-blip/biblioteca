// Footer: horário de funcionamento e links. Empilha no celular e fica
// em linha a partir de sm: (flex-col sm:flex-row).
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
        <p>Biblioteca Aurora — Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h.</p>
        <nav className="flex gap-4" aria-label="Links do rodapé">
          <a className="hover:underline focus:underline" href="#catalogo">Catálogo</a>
          <a className="hover:underline focus:underline" href="#emprestimos">Empréstimos</a>
          <a className="hover:underline focus:underline" href="#atividade">Atividade</a>
        </nav>
      </div>
    </footer>
  )
}
