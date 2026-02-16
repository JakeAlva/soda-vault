import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";

export default function AdminLogin() {
  if (requireAdmin()) redirect("/admin");
  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center px-4 py-10">
      <Card className="w-full p-6">
        <h1 className="text-xl font-semibold">Admin login</h1>
        <p className="mt-1 text-sm text-zinc-600">Use your environment credentials.</p>

        <form action="/api/admin/login" method="post" className="mt-6 space-y-3">
          <Input name="username" placeholder="Username" required />
          <Input name="password" placeholder="Password" type="password" required />
          <button className="w-full rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800" type="submit">
            Sign in
          </button>
        </form>

        <p className="mt-4 text-xs text-zinc-500">
          Configure <code className="rounded bg-zinc-100 px-1 py-0.5">ADMIN_USERNAME</code>, <code className="rounded bg-zinc-100 px-1 py-0.5">ADMIN_PASSWORD</code>, and <code className="rounded bg-zinc-100 px-1 py-0.5">SESSION_SECRET</code>.
        </p>
      </Card>
    </div>
  );
}
