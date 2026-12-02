import Link from "next/link";
import { requirePlayerView } from "@/lib/auth";
import { ResetFlow } from "@/components/Mind";
import { RESET_OPENERS, TOUGH_MOMENTS, pickIndex, type ToughMoment } from "@/content/mind";

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ what?: string }> }) {
  const { player } = await requirePlayerView();
  const { what } = await searchParams;
  const m = TOUGH_MOMENTS.find((t) => t.key === what) ?? TOUGH_MOMENTS[0];
  // A different opening outlook each time this reset is used.
  const opener = pickIndex(RESET_OPENERS[m.key].length);
  return (
    <main className="flex flex-col gap-4">
      <Link href="/play/mind" className="text-sm text-muted">‹ Back</Link>
      <p className="label">{m.label}</p>
      <ResetFlow what={m.key as ToughMoment} opener={opener} word={player.mindWord ?? null} />
    </main>
  );
}
