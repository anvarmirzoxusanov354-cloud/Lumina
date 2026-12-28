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

    if (id === admin.id) {
      return NextResponse.json(
        { error: "O‘zingizni bloklay olmaysiz" },
        { status: 400 }
      );
    }

    if (body.action === "force_logout") {
      const user = await prisma.user.update({
        where: { id },
        data: { sessionVersion: { increment: 1 } },
        select: { id: true, isBlocked: true, sessionVersion: true },
      });
      return NextResponse.json({ user });
    }

    if (typeof body.isBlocked === "boolean") {
      const user = await prisma.user.update({
        where: { id },
        data: {
          isBlocked: body.isBlocked,
          sessionVersion: { increment: 1 },
        },
        select: { id: true, isBlocked: true, sessionVersion: true },
      });
      return NextResponse.json({ user });
    }

    return NextResponse.json({ error: "Noto‘g‘ri so‘rov" }, { status: 400 });
  } catch (err) {
    console.error("ADMIN USER PATCH ERROR:", err);
    return NextResponse.json(
      { error: "Server xatosi yuz berdi" },
      { status: 500 }
    );
  }
}