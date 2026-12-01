// Route-level loading skeletons. Server components with no data and no text,
// so Next can prefetch them with each <Link> and show them the instant a tab
// or button is tapped, while the real page streams in.
import { PAGE_MAIN, PAGE_MAIN_WIDE } from "./pageMain";

/** One warm-paper placeholder block (pulses only when motion is allowed). */
export function Bone({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`rounded-card bg-sand motion-safe:animate-pulse ${className}`} />;
}

function Shell({ children, className = "", wide = false }: { children: React.ReactNode; className?: string; wide?: boolean }) {
  return (
    <main className={`${wide ? PAGE_MAIN_WIDE : PAGE_MAIN} ${className}`} aria-busy="true">
      {children}
    </main>
  );
}

/** A tab title + the ⚙ button. */
function HeaderBones({ back = false }: { back?: boolean }) {
  return (
    <div className="flex min-h-11 items-center gap-3">
      {back && <Bone className="size-9 rounded-full" />}
      <Bone className="h-7 w-32 rounded-full" />
      <Bone className="ml-auto size-9 rounded-full" />
    </div>
  );
}

function Rows({ n, h = "h-16" }: { n: number; h?: string }) {
  return (
    <div className="flex flex-col gap-2.5">
      {Array.from({ length: n }, (_, i) => (
        <Bone key={i} className={`${h} rounded-[18px]`} />
      ))}
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <Shell className="gap-5" wide>
      <HeaderBones />
      <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8">
        <Bone className="aspect-[400/250] w-full rounded-[28px]" />
        <div className="flex flex-col gap-5">
          <Bone className="h-36 rounded-[24px]" />
          <Rows n={3} h="h-14" />
        </div>
      </div>
    </Shell>
  );
}

export function TabSkeleton({ rows = 5, lead = true, wide = false }: { rows?: number; lead?: boolean; wide?: boolean }) {
  return (
    <Shell wide={wide}>
      <HeaderBones />
      {lead && <Bone className="h-32 rounded-[24px]" />}
      <Bone className="h-11 rounded-full" />
      <Rows n={rows} />
    </Shell>
  );
}

export function TranslateSkeleton() {
  return (
    <Shell>
      <HeaderBones />
      <Bone className="h-48 rounded-[24px]" />
      <Bone className="h-14 rounded-full" />
    </Shell>
  );
}

export function ProgressSkeleton() {
  return (
    <Shell wide>
      <HeaderBones back />
      <Bone className="h-28 rounded-[24px]" />
      <Bone className="h-40 rounded-[24px]" />
      <Bone className="h-32 rounded-[24px]" />
    </Shell>
  );
}

/** Full-screen study session: progress bar, the card, the answer buttons. No tab bar. */
export function SessionSkeleton() {
  return (
    <main
      aria-busy="true"
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-5 px-4 md:max-w-2xl md:px-8 pt-[max(env(safe-area-inset-top),1.25rem)] pb-[max(env(safe-area-inset-bottom),1.25rem)]"
    >
      <div className="flex items-center gap-3">
        <Bone className="size-9 rounded-full" />
        <Bone className="h-2.5 flex-1 rounded-full" />
      </div>
      <Bone className="min-h-[50dvh] flex-1 rounded-[28px]" />
      <div className="grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} className="h-14 rounded-[18px]" />
        ))}
      </div>
    </main>
  );
}
