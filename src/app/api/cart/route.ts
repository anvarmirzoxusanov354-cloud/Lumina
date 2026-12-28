import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const cartItemSchema = z.object({
  productId: z.string().cuid(),
  variantId: z.string().cuid().optional(),
  quantity: z.number().int().min(1).max(10).default(1),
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

  const items = await prisma.cartItem.findMany({
    where: { userId },
    include: { product: { include: { variants: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) {
    return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = cartItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Noto‘g‘ri ma'lumot" }, { status: 400 });
  }

  const existing = await prisma.cartItem.findFirst({
    where: {
      userId,
      productId: parsed.data.productId,
      variantId: parsed.data.variantId ?? null,
    },
  });

  if (existing) {
    const updated = await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + parsed.data.quantity },
    });
    return NextResponse.json(updated);
  }

  const created = await prisma.cartItem.create({
    data: {
      userId,
      productId: parsed.data.productId,
      variantId: parsed.data.variantId ?? null,
      quantity: parsed.data.quantity,
    },
  });

  return NextResponse.json(created, { status: 201 });
}

export async function PATCH(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) {
    return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });
  }

  const body = await req.json();
  const itemId = body.id ?? body.itemId;
  const quantity = body.quantity;

  if (!itemId || typeof quantity !== "number" || quantity < 1) {
    return NextResponse.json({ error: "Noto‘g‘ri ma'lumot" }, { status: 400 });
  }

  await prisma.cartItem.updateMany({
    where: { id: itemId, userId },
    data: { quantity },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) {
    return NextResponse.json({ error: "Kirish talab etiladi" }, { status: 401 });
  }

  const body = await req.json();
  const itemId = body.id ?? body.itemId;

  if (!itemId) {
    return NextResponse.json({ error: "ID kerak" }, { status: 400 });
  }

  await prisma.cartItem.deleteMany({
    where: { id: itemId, userId },
  });

  return NextResponse.json({ ok: true });
}