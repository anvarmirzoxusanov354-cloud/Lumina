import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("obsidian_user_id")?.value;
  if (!userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, role: true },
  });

  if (!user || user.role !== "ADMIN") return null;
  return user;
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });
    }

    const { id } = await context.params;
    const body = await req.json();

    const data: Record<string, unknown> = {};
    if (typeof body.fallbackImage === "string") {
      data.fallbackImage = body.fallbackImage.trim();
    }
    if (typeof body.name === "string" && body.name.trim()) {
      data.name = body.name.trim();
    }
    if (typeof body.brand === "string" && body.brand.trim()) {
      data.brand = body.brand.trim();
    }
    if (body.basePrice !== undefined && Number(body.basePrice) > 0) {
      data.basePrice = Math.round(Number(body.basePrice));
    }

    const product = await prisma.product.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        brand: true,
        category: true,
        basePrice: true,
        fallbackImage: true,
      },
    });

    return NextResponse.json({ product });
  } catch (err) {
    console.error("ADMIN UPDATE PRODUCT ERROR:", err);
    return NextResponse.json(
      { error: "Mahsulotni yangilashda xatolik yuz berdi" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });
    }

    const { id } = await context.params;

    await prisma.$transaction([
      prisma.cartItem.deleteMany({ where: { productId: id } }),
      prisma.orderItem.deleteMany({ where: { productId: id } }),
      prisma.product.delete({ where: { id } }),
    ]);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("ADMIN DELETE PRODUCT ERROR:", err);
    return NextResponse.json(
      { error: "Mahsulotni o‘chirishda xatolik yuz berdi" },
      { status: 500 }
    );
  }
}