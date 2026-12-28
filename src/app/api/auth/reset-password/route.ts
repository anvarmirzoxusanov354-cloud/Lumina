import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const resetSchema = z.object({
  email: z.string().email("Yaroqli email kiriting").toLowerCase().trim(),
  newPassword: z
    .string()
    .min(8, "Yangi parol kamida 8 ta belgidan iborat bo‘lishi kerak"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = resetSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Email yoki yangi parol noto‘g‘ri (kamida 8 belgi)" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Bu email bilan akkaunt topilmadi" },
        { status: 404 }
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    return NextResponse.json({
      message: "Parol muvaffaqiyatli yangilandi! Endi kirishingiz mumkin.",
    });
  } catch {
    return NextResponse.json(
      { error: "Server xatosi yuz berdi" },
      { status: 500 }
    );
  }
}