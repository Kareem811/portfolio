import { isAuthed } from "@/lib/auth";
import { DashboardInner } from "@/components/dashboard/DashboardInner";
import { LoginForm } from "@/components/dashboard/LoginForm";

// Auth depends on the request cookie, so this route must be dynamic.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const authed = await isAuthed();
  return authed ? <DashboardInner /> : <LoginForm />;
}
