import { redirect } from "next/navigation";

/** Stats moved off the tab bar: it lives at /progress (from Home). */
export default function StatsRedirect() {
  redirect("/progress");
}
