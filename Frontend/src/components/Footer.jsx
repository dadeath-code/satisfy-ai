export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-periwinkle/50 transition-colors duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="mb-4 text-xl font-extrabold text-navy dark:text-slate-100">SATISFY</p>
          <p className="max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
            Refined intelligence for the future of global hospitality and property management.
          </p>
        </div>
        {[
          ['Platform', 'Explore', 'Concierge', 'Analytics'],
          ['Company', 'AI Ethics', 'Success Stories', 'Contact'],
          ['Legal', 'Privacy Policy', 'Terms of Service', 'Security'],
        ].map(([title, ...links]) => (
          <div key={title}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-navy dark:text-slate-200">{title}</p>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              {links.map((link) => (
                <a key={link} href="/" className="block transition-colors hover:text-navy dark:hover:text-skyblue">
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-slate-200 px-5 py-7 text-xs uppercase tracking-[0.22em] text-slate-500 dark:border-slate-800 dark:text-slate-500 sm:px-8">
        <span>(c) 2024 SATISFY. Refined intelligence for hospitality.</span>
      </div>
    </footer>
  );
}
