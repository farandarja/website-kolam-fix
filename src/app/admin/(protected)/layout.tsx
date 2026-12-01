import Link from "next/link";
import { AdminLogoutButton } from "./logout-button";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-secondary/40">
      <header className="bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-6">
            <span className="font-bold">Admin Sirkus Waterplay</span>
            <nav className="flex gap-4 text-sm font-semibold">
              <Link href="/admin/pesanan" className="opacity-90 hover:underline hover:opacity-100">
                Pesanan
              </Link>
              <Link href="/admin/loker" className="opacity-90 hover:underline hover:opacity-100">
                Loker
              </Link>
            </nav>
          </div>
          <AdminLogoutButton />
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}