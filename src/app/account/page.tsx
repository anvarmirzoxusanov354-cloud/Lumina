import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AlertTriangle, ArrowLeft, ShoppingBag, User } from "lucide-react";
import { prisma } from "@/lib/prisma";
import CancelOrderButton from "@/components/account/CancelOrderButton";

export const instant = false;

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

export default async function AccountPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("obsidian_user_id")?.value;
  if (!userId) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            include: { product: true },
          },
        },
      },
    },
  });

  if (!user) redirect("/login");

  const activeOrderCount = user.orders.filter((o) => o.status !== "CANCELLED").length;
  const now = Date.now();

  return (
    <main className="min-h-screen bg-transparent px-6 py-12 text-rose-50">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-rose-200/80 transition hover:text-[#fff2a6]"
        >
          <ArrowLeft className="h-4 w-4 text-[#d4af37]" /> Bosh sahifaga qaytish
        </Link>

        {/* Profil kartochkasi */}
        <div className="ruby-card flex items-center gap-4 rounded-3xl p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 text-[#fff2a6]">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{user.name || "Foydalanuvchi"}</h1>
            <p className="text-xs text-rose-100/65">{user.email}</p>
          </div>
        </div>

        {/* 2 soatlik ogohlantirish */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/10 px-5 py-3.5 text-xs text-[#fff2a6]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
          <p className="leading-relaxed">
            <strong>Diqqat:</strong> Buyurtmani faqat rasmiylashtirilganidan keyin{" "}
            <strong>2 soat ichida</strong> bekor qilishingiz mumkin. 2 soat o‘tgach
            buyurtma to‘liq holatda tasdiqlanadi va bekor qilib bo‘lmaydi.
          </p>
        </div>

        {/* Buyurtmalar sarlavhasi */}
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ShoppingBag className="h-5 w-5 text-[#d4af37]" />
          Buyurtmalarim ({activeOrderCount})
        </h2>

        {/* Buyurtmalar ro'yxati */}
        {user.orders.length === 0 ? (
          <div className="ruby-card rounded-2xl p-10 text-center text-sm text-rose-200/70">
            Hozircha buyurtmalaringiz yo‘q.
          </div>
        ) : (
          <div className="space-y-4">
            {user.orders.map((order) => {
              const elapsed = now - order.createdAt.getTime();
              const remainingMs = Math.max(0, TWO_HOURS_MS - elapsed);
              const canCancel = order.status !== "CANCELLED" && remainingMs > 0;
              const hoursLeft = Math.floor(remainingMs / (1000 * 60 * 60));
              const minsLeft = Math.floor((remainingMs / (1000 * 60)) % 60);

              return (
                <div
                  key={order.id}
                  className="ruby-card space-y-3 rounded-2xl p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-wide ${
                        order.status === "CANCELLED"
                          ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                          : "border-[#d4af37]/50 bg-[#d4af37]/15 text-[#fff2a6]"
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="text-base font-bold text-[#f5dfa3]">
                      ${Number(order.totalAmount).toLocaleString()}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-rose-100/80">
                    {order.items.map((item) => (
                      <p key={item.id}>
                        {item.product.name} × {item.quantity} — $
                        {(item.product.basePrice * item.quantity).toLocaleString()}
                      </p>
                    ))}
                  </div>

                  {canCancel && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d4af37]/20 pt-3">
                      <span className="text-xs text-[#f5dfa3]">
                        Bekor qilish uchun:{" "}
                        <strong>
                          {hoursLeft} soat {minsLeft} daqiqa
                        </strong>{" "}
                        qoldi
                      </span>
                      <CancelOrderButton orderId={order.id} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}