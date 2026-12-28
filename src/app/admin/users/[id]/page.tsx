import UserModerationButtons from "@/components/admin/UserModerationButtons";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const instant = false;

function formatUzTime(date: Date) {
  return date.toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent" });
}

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const cookieStore = await cookies();
  const adminId = cookieStore.get("obsidian_user_id")?.value;
  if (!adminId) redirect("/login");

  const admin = await prisma.user.findUnique({
    where: { id: adminId },
    select: { role: true },
  });
  if (!admin || admin.role !== "ADMIN") redirect("/");

  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isBlocked: true,
      createdAt: true,
      updatedAt: true,
      orders: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          status: true,
          totalAmount: true,
          createdAt: true,
          items: {
            select: {
              id: true,
              quantity: true,
              product: { select: { name: true, brand: true } },
            },
          },
        },
      },
      cartItems: {
        select: {
          id: true,
          quantity: true,
          product: { select: { name: true, brand: true, basePrice: true } },
        },
      },
    },
  });

  if (!user) notFound();

  const cancelledOrders = user.orders.filter((o) => o.status === "CANCELLED");
  const activeOrders = user.orders.filter((o) => o.status !== "CANCELLED");
  const totalSpent = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin"
            className="text-sm text-amber-300/80 hover:text-amber-200"
          >
            ← Admin panelga qaytish
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-[#f5dfa3]">
            {user.name || "Ismsiz foydalanuvchi"}
          </h1>
          <p className="text-sm text-[#fdf2f4]/70">{user.email}</p>
        </div>
        <div className="flex items-center gap-2">
          {user.isBlocked && (
            <span className="rounded-full border border-rose-400/50 bg-rose-500/20 px-4 py-1.5 text-xs font-semibold text-rose-200">
              BLOKLANGAN
            </span>
          )}
          <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1.5 text-xs font-semibold text-amber-200">
            {user.role}
          </span>
        </div>
      </div>

      {/* Statistika */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="ruby-card rounded-2xl p-4">
          <div className="text-xs text-[#fdf2f4]/60">Jami buyurtma</div>
          <div className="mt-1 text-2xl font-bold text-[#f5dfa3]">
            {user.orders.length}
          </div>
        </div>
        <div className="ruby-card rounded-2xl p-4">
          <div className="text-xs text-[#fdf2f4]/60">Faol buyurtmalar</div>
          <div className="mt-1 text-2xl font-bold text-emerald-300">
            {activeOrders.length}
          </div>
        </div>
        <div className="ruby-card rounded-2xl p-4">
          <div className="text-xs text-[#fdf2f4]/60">Bekor qilingan</div>
          <div className="mt-1 text-2xl font-bold text-rose-300">
            {cancelledOrders.length}
          </div>
        </div>
        <div className="ruby-card rounded-2xl p-4">
          <div className="text-xs text-[#fdf2f4]/60">Jami xarid</div>
          <div className="mt-1 text-xl font-bold text-[#f5dfa3]">
            {totalSpent.toLocaleString("ru-RU")} so‘m
          </div>
        </div>
      </div>

      {/* Saytdagi holati */}
      <div className="ruby-card rounded-2xl p-6 space-y-2 text-sm text-[#fdf2f4]/85">
        <h2 className="text-lg font-semibold text-[#f5dfa3]">Saytdagi holati</h2>
        <p>
          Ro‘yxatdan o‘tgan:{" "}
          <span className="text-amber-200">
            {formatUzTime(user.createdAt)}
          </span>
        </p>
        <p>
          Oxirgi faollik:{" "}
          <span className="text-amber-200">
            {formatUzTime(user.updatedAt)}
          </span>
        </p>
        <p>
          Savatda hozir:{" "}
          <span className="text-amber-200">
            {user.cartItems.reduce((s, c) => s + c.quantity, 0)} ta mahsulot
          </span>
        </p>
        <div className="pt-3">
          <UserModerationButtons userId={user.id} initialBlocked={user.isBlocked} />
        </div>
      </div>

      {/* Buyurtmalar */}
      <div className="ruby-card rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#f5dfa3]">
          Barcha buyurtmalar ({user.orders.length})
        </h2>
        {user.orders.length === 0 ? (
          <p className="text-sm text-[#fdf2f4]/60">Hali buyurtma yo‘q.</p>
        ) : (
          <div className="space-y-3">
            {user.orders.map((order) => {
              const isCancelled = order.status === "CANCELLED";
              return (
                <div
                  key={order.id}
                  className={`rounded-xl border p-4 ${
                    isCancelled
                      ? "border-rose-500/40 bg-rose-950/30"
                      : "border-amber-500/20 bg-[#160408]/80"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-[#fdf2f4]/70">
                      {formatUzTime(order.createdAt)}
                    </div>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                        isCancelled
                          ? "bg-rose-500/20 text-rose-200"
                          : "bg-emerald-500/20 text-emerald-200"
                      }`}
                    >
                      {isCancelled ? "BEKOR QILINGAN" : order.status}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1 text-sm text-[#fdf2f4]">
                    {order.items.map((item) => (
                      <div key={item.id}>
                        • {item.product.brand} {item.product.name} ×{" "}
                        {item.quantity}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-[#f5dfa3]">
                    Jami: {order.totalAmount.toLocaleString("ru-RU")} so‘m
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Savatdagi mahsulotlar */}
      {user.cartItems.length > 0 && (
        <div className="ruby-card rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-semibold text-[#f5dfa3]">
            Hozir savatda turganlar
          </h2>
          {user.cartItems.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between text-sm text-[#fdf2f4]/85"
            >
              <span>
                {c.product.brand} {c.product.name} × {c.quantity}
              </span>
              <span className="text-amber-200">
                {(c.product.basePrice * c.quantity).toLocaleString("ru-RU")} so‘m
              </span>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}