import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent-600 dark:text-accent-400">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
        Seite nicht gefunden
      </h1>
      <p className="mt-3 max-w-md text-slate-600 dark:text-slate-400">
        Die angeforderte Seite existiert nicht oder wurde verschoben.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Zurück zur Startseite
      </Link>
    </main>
  );
}
