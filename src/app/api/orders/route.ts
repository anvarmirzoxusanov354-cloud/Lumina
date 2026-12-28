import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const createOrderSchema = z.object({
  address: z.string().min(5).max(300),
  phone: z.string().min(9).max(20),
});

async function getCurrentUserId() {
  const cookieStore = await cookies();
  return cookieStore.get("obsidian_user_id")?.value ?? null;
}

export async function GET() {
  const userId = await getCurrentUserId();
  if (!userId) {
    return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      return NextResponse.json(
        { error: "Buyurtma berish uchun avval tizimga kiring" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Manzil va telefon raqamni to‘g‘ri kiriting" },
        { status: 400 }
      );
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });

    if (cartItems.length === 0) {
      return NextResponse.json({ error: "Savatingiz bo‘sh" }, { status: 400 });
    }

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.product.basePrice * item.quantity,
      0
    );

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          userId,
          totalAmount,
          address: parsed.data.address,
          phone: parsed.data.phone,
          items: {
            create: cartItems.map((c) => ({
              productId: c.productId,
              quantity: c.quantity,
              unitPrice: c.product.basePrice,
            })),
          },
        },
      });

      await tx.cartItem.deleteMany({ where: { userId } });
      return created;
    });

    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Buyurtma yaratishda server xatosi" },
      { status: 500 }
    );
  }
}