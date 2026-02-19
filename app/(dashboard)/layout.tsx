import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signOut } from "@/app/actions/auth";
import { Package, PlusCircle, LogOut } from "lucide-react";

export default async function DashboardLayout({
  children,
}: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b bg-card">
        <div className="container flex min-h-14 items-center justify-between gap-2 px-3 sm:px-4">
          <Link
            href="/products"
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 font-semibold sm:justify-start"
          >
            <Package className="size-5 shrink-0" />
            <span className="hidden text-sm sm:inline sm:text-base">Nathi Admin</span>
            <span className="sm:hidden">Admin</span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="sm" className="min-h-11 min-w-11 p-0 sm:min-h-9 sm:min-w-0 sm:px-4" asChild>
              <Link href="/products/add" title="Add Product">
                <PlusCircle className="size-5 sm:size-4 sm:mr-1" />
                <span className="hidden sm:inline">Add Product</span>
              </Link>
            </Button>
            <form action={signOut} className="flex">
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="min-h-11 min-w-11 shrink-0"
                title="Sign out"
              >
                <LogOut className="size-5 sm:size-4" />
              </Button>
            </form>
          </nav>
        </div>
      </header>
      <main className="flex-1 container py-4 px-3 sm:py-6 sm:px-4">{children}</main>
    </div>
  );
}
