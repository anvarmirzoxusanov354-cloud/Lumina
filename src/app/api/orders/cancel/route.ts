import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("obsidian_user_id")?.value;
  if (!userId) {
    return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });
  }

  const { orderId } = await req.json();
  if (!orderId) {
    return NextResponse.json({ error: "Buyurtma ID kerak" }, { status: 400 });
  }

  const order = await prisma.order.findFirst({
    where: { id: orderId, userId },
  });

  if (!order) {
    return NextResponse.json({ error: "Buyurtma topilmadi" }, { status: 404 });
  }

  if (order.status !== "PENDING") {
    return NextResponse.json(
      { error: "Bu buyurtmani endi bekor qilib bo‘lmaydi" },
      { status: 400 }
    );
  }

  const elapsed = Date.now() - new Date(order.createdAt).getTime();
  if (elapsed > TWO_HOURS_MS) {
    return NextResponse.json(
      {
        error:
          "Bekor qilish muddati (2 soat) tugagan. Buyurtma to‘liq rasmiylashtirilgan.",
      },
      { status: 400 }
    );
  }

  await prisma.order.update({
    where: { id: order.id },
    data: { status: "CANCELLED" },
  });

  return NextResponse.json({ ok: true });
}