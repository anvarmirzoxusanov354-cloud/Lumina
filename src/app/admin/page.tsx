import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const instant = false;

export default async function AdminPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("obsidian_user_id")?.value;
  if (!userId) redirect("/login");

  const currentUser = await prisma.user.findUnique({ where: { id: userId } });
  if (!currentUser || currentUser.role !== "ADMIN") redirect("/");

  const [products, users] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        brand: true,
        category: true,
        basePrice: true,
        fallbackImage: true,
      },
    }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        orders: {
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            status: true,
            totalAmount: true,
            createdAt: true,
            items: { select: { id: true, quantity: true } },
          },
        },
      },
    }),
  ]);

  const serializedUsers = users.map((u) => ({
    ...u,
    orders: u.orders.map((o) => ({
      ...o,
      createdAt: o.createdAt.toISOString(),
    })),
  }));

  return (
    <main className="min-h-screen bg-transparent text-rose-50">
      <header className="sticky top-0 z-50 border-b border-[#d4af37]/30 bg-[#140408]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
            <ShieldCheck className="h-5 w-5 text-[#d4af37]" />
            <span>
              <span className="gold-text">LUMINA</span> Admin
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-rose-100/65 sm:inline">
              {currentUser.email}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1.5 text-xs font-medium text-[#fff2a6] transition hover:border-[#fff2a6]/80 hover:bg-[#d4af37]/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Saytga qaytish
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <AdminDashboardClient
          initialProducts={products}
          initialUsers={serializedUsers}
        />
      </div>
    </main>
  );
}