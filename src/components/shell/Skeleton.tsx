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
      {/* Same grid as the Home bento (md+), one column on phones. */}
      <div className="flex flex-col gap-5 md:grid md:grid-cols-6 md:gap-4 lg:gap-5">
        <Bone className="aspect-[400/250] w-full rounded-[28px] md:col-span-3 md:row-span-3 md:aspect-auto md:min-h-[24rem]" />
        <Bone className="h-36 rounded-[28px] md:col-span-3" />
        <Bone className="hidden h-32 rounded-[28px] md:col-span-3 md:block" />
        <div className="grid grid-cols-3 gap-3 md:col-span-3">
          {[0, 1, 2].map((i) => (
            <Bone key={i} className="h-[6.5rem] rounded-t-[44px] rounded-b-[20px]" />
          ))}
        </div>
        <Bone className="h-32 rounded-[28px] md:hidden" />
        <div className="flex flex-col gap-3 md:col-span-6 md:grid md:grid-cols-3 md:gap-4">
          {[0, 1, 2].map((i) => (
            <Bone key={i} className="h-20 rounded-[24px] md:h-44" />
          ))}
        </div>
        <Bone className="hidden h-36 rounded-[28px] md:col-span-3 md:block" />
        <Bone className="hidden h-36 rounded-[28px] md:col-span-3 md:block" />
      </div>
    </Shell>
  );
}

/** Study: weekly tests (2 / 3 / 6 across), then the Library (list + inspector on wide screens). */
export function StudySkeleton() {
  return (
    <Shell wide>
      <HeaderBones />
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }, (_, i) => (
            <Bone key={i} className="h-16 rounded-[18px]" />
          ))}
        </div>
        <div className="lg:grid lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:items-start lg:gap-6">
          <div className="flex flex-col gap-3">
            <Bone className="h-12 rounded-full" />
            <Bone className="h-9 w-3/4 rounded-full" />
            <div className="flex flex-col gap-2.5 md:grid md:grid-cols-2 lg:grid-cols-1">
              {Array.from({ length: 6 }, (_, i) => (
                <Bone key={i} className="h-16 rounded-[18px]" />
              ))}
            </div>
          </div>
          <Bone className="hidden h-[28rem] lg:block" />
        </div>
      </div>
    </Shell>
  );
}

/** Mistakes: filter bar (+ action on tablets), then the list (2 across on tablets). */
export function MistakesSkeleton() {
  return (
    <Shell wide>
      <HeaderBones />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <Bone className="h-11 rounded-full lg:flex-1" />
        <Bone className="h-14 rounded-full md:max-w-md lg:w-80" />
      </div>
      <div className="flex flex-col gap-2.5 md:grid md:grid-cols-2 md:gap-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Bone key={i} className="h-20 rounded-[18px]" />
        ))}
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

/** Study Lens: input on the left, the result pane on the right from lg. */
export function TranslateSkeleton() {
  return (
    <Shell className="lg:grid lg:max-w-6xl lg:grid-cols-2 lg:items-start lg:gap-x-8 lg:gap-y-4">
      <div className="lg:col-span-2">
        <HeaderBones />
      </div>
      <div className="flex flex-col gap-4">
        <Bone className="h-11 w-48 rounded-full" />
        <Bone className="h-48 rounded-[24px]" />
        <Bone className="h-14 rounded-full" />
      </div>
      <Bone className="hidden h-80 rounded-[28px] lg:block" />
    </Shell>
  );
}

export function ProgressSkeleton() {
  return (
    <Shell wide>
      <HeaderBones back />
      <div className="grid gap-4 md:grid-cols-2">
        <Bone className="h-40 rounded-[24px]" />
        <Bone className="h-40 rounded-[24px]" />
        <Bone className="h-40 rounded-[24px]" />
        <Bone className="h-40 rounded-[24px]" />
        <Bone className="hidden h-48 rounded-[24px] md:col-span-2 md:block" />
      </div>
    </Shell>
  );
}

/** Full-screen study session: progress bar, the card, the answer buttons. No tab bar. */
export function SessionSkeleton() {
  return (
    <main
      aria-busy="true"
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-5 px-4 md:max-w-2xl md:px-8 lg:max-w-4xl pt-[max(env(safe-area-inset-top),1.25rem)] pb-[max(env(safe-area-inset-bottom),1.25rem)]"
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
