import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const instant = false;

export default async function AdminPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("obsidian_user_id")?.value;
  if (!userId) redirect("/login");

  const currentUser = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true },
  });

  if (!currentUser || currentUser.role !== "ADMIN") redirect("/login");

  const [products, users] = await Promise.all([
    prisma.product.findMany({
      select: { id: true, name: true, brand: true, category: true, basePrice: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        orders: {
          select: {
            id: true,
            totalAmount: true,
            status: true,
            items: {
              select: { quantity: true, product: { select: { name: true } } },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <main className="min-h-screen bg-[#050608] text-white">
      <header className="border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-blue-400" />
            <span className="text-lg font-semibold tracking-tight">
              OBSIDIAN<span className="text-blue-500">3D</span> Admin
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <span className="hidden sm:inline">{currentUser.email}</span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Saytga qaytish
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <AdminDashboardClient initialProducts={products} initialUsers={users} />
      </div>
    </main>
  );
}