import type { Metadata } from "next";
import { CloudOff } from "lucide-react";
import { Wordmark } from "@/components/brand/SakuraMark";
import { RetryButton } from "./RetryButton";

export const metadata: Metadata = { title: "Offline" };
// Precached by the service worker and shown for a page that was never opened
// online. Static and bilingual: it can't read the learner's locale offline.
export const dynamic = "force-static";

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-5 px-6 text-center">
      <Wordmark />
      <span className="grid size-16 place-items-center rounded-full bg-sand text-ink-muted">
        <CloudOff size={30} aria-hidden />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-bold text-ink">You&apos;re offline</h1>
        <p className="text-ink-muted">This page hasn&apos;t been opened on this device yet. Screens you&apos;ve visited, and your study sessions, still work offline.</p>
        <p lang="my" className="text-my text-ink-muted">
          အော့ဖ်လိုင်း ဖြစ်နေပါတယ်။ ဒီစာမျက်နှာကို ဒီဖုန်းမှာ မဖွင့်ရသေးလို့ပါ။ ဖွင့်ဖူးတဲ့ စာမျက်နှာတွေနဲ့ လေ့ကျင့်ခန်းတွေကတော့ အော့ဖ်လိုင်းမှာ သုံးလို့ရပါတယ်။
        </p>
      </div>
      <RetryButton />
    </main>
  );
}
