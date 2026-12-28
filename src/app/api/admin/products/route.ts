import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { Category } from "@prisma/client";

const DEFAULT_IMAGES: Record<Category, string> = {
  SMARTPHONE: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80",
  LAPTOP_APPLE: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
  LAPTOP_WINDOWS: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80",
  SMARTWATCH: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80",
  EARBUDS: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80",
};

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

export async function GET() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 403 });
    }

    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        brand: true,
        category: true,
        basePrice: true,
        fallbackImage: true,
      },
    });

    return NextResponse.json({ products });
  } catch (err) {
    console.error("ADMIN GET PRODUCTS ERROR:", err);
    return NextResponse.json(
      { error: "Mahsulotlarni yuklashda xatolik yuz berdi" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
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
    const description = String(body.description || `${brand} ${name}`).trim();
    const rawImage = String(body.fallbackImage || "").trim();

    if (!name || !brand || !category || !Number.isFinite(basePrice) || basePrice <= 0) {
      return NextResponse.json(
        { error: "Nomi, brendi, kategoriyasi va narxini to‘g‘ri kiriting" },
        { status: 400 }
      );
    }

    if (!Object.values(Category).includes(category)) {
      return NextResponse.json(
        { error: "Noto‘g‘ri kategoriya tanlandi" },
        { status: 400 }
      );
    }

    const baseSlug = `${brand}-${name}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const slug = `${baseSlug || "product"}-${Date.now().toString(36)}`;

    const fallbackImage = rawImage || DEFAULT_IMAGES[category];

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        brand,
        category,
        basePrice: Math.round(basePrice),
        description,
        fallbackImage,
        model3dUrl: "",
        specs: {},
        featured: false,
      },
      select: {
        id: true,
        name: true,
        brand: true,
        category: true,
        basePrice: true,
        fallbackImage: true,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("ADMIN CREATE PRODUCT ERROR:", err);
    return NextResponse.json(
      { error: "Mahsulot qo‘shishda server xatosi yuz berdi" },
      { status: 500 }
    );
  }
}