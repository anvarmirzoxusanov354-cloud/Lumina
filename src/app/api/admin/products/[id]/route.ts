import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { Category } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const DEFAULT_IMAGES: Record<Category, string> = {
  SMARTPHONE: "/images/smartphone.png",
  LAPTOP_APPLE: "/images/laptop.png",
  LAPTOP_WINDOWS: "/images/laptop.png",
  SMARTWATCH: "/images/watch.png",
  EARBUDS: "/images/earbuds.png",
};

function makeSlug(name: string) {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "product"}-${Date.now().toString(36)}`;
}

async function requireAdmin() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("obsidian_user_id")?.value;
  if (!userId) return null;

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.role !== "ADMIN") return null;
  return user;
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });
    }

    const body = await req.json();
    const name = String(body.name || "").trim();
    const brand = String(body.brand || "").trim();
    const category = body.category as Category;
    const basePrice = Number(body.basePrice);
    const description =
      String(body.description || "").trim() ||
      `${brand} ${name} — original kafolatli yangi model.`;
    const fallbackImage =
      String(body.fallbackImage || "").trim() ||
      DEFAULT_IMAGES[category] ||
      "/images/smartphone.png";

    if (!name || !brand || !Object.values(Category).includes(category)) {
      return NextResponse.json(
        { error: "Nomi, brend va kategoriya to‘liq kiritilishi shart" },
        { status: 400 }
      );
    }

    if (!Number.isFinite(basePrice) || basePrice <= 0) {
      return NextResponse.json(
        { error: "Narx 0 dan katta bo‘lishi kerak" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug: makeSlug(name),
        brand,
        category,
        basePrice: Math.round(basePrice),
        description,
        fallbackImage,
        model3dUrl: "",
        specs: {},
        featured: false,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("Admin product create error:", err);
    return NextResponse.json(
      { error: "Mahsulot qo'shishda server xatoligi yuz berdi" },
      { status: 500 }
    );
  }
}