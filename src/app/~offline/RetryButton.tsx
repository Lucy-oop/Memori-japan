"use client";

export function RetryButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="flex min-h-12 items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white transition-transform active:scale-[0.97]"
    >
      Try again · ပြန်ကြိုးစားမယ်
    </button>
  );
}
