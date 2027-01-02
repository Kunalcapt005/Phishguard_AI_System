import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-sky-50 px-6 py-16 text-center">
      <h1 className="text-3xl font-bold sm:text-5xl">Spot phishing links before they catch you</h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-600">
        PhishGuard AI will check URLs and explain the warning signs in simple language.
      </p>
      <Link href="/dashboard" className="mt-6 inline-block rounded bg-sky-700 px-5 py-3 text-white">
        Open Dashboard
      </Link>
    </section>
  );
}
