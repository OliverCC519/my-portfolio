import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 text-slate-950">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-slate-500">404</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight">This page is outside the loop.</h1>
        <p className="mt-4 text-slate-600">
          The item may not exist yet, or it may have moved during the redesign.
        </p>
        <Link className="btn-primary mt-8 inline-flex" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
