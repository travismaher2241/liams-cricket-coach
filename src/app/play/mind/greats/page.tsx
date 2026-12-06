import Link from "next/link";
import { requirePlayerView } from "@/lib/auth";
import { GREATS } from "@/content/greats";

export default async function GreatsPage() {
  await requirePlayerView();
  return (
    <main className="flex flex-col gap-4">
      <Link href="/play/mind" className="text-sm text-muted">‹ Back</Link>
      <header>
        <p className="label">Mental coaching</p>
        <h1 className="h-display text-3xl">From the Test greats</h1>
        <p className="mt-1 text-muted">What some of the best players in the world have said about the mental side of cricket.</p>
      </header>
      {GREATS.map((q) => (
        <section key={q.id} className="card">
          <blockquote className="text-lg font-semibold leading-snug">&ldquo;{q.text}&rdquo;</blockquote>
          <p className="mt-2 text-sm font-semibold">{q.who}</p>
          <p className="text-sm text-muted">{q.about}</p>
        </section>
      ))}
    </main>
  );
}
