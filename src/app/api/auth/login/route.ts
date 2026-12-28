import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Email yoki parol formati noto‘g‘ri" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: "Email yoki parol noto‘g‘ri" },
        { status: 401 }
      );
    }

    if (user.isBlocked) {
      return NextResponse.json(
        { error: "Akkauntingiz administrator tomonidan bloklangan." },
        { status: 403 }
      );
    }

    const isValid = await bcrypt.compare(
      parsed.data.password,
      user.passwordHash
    );

    if (!isValid) {
      return NextResponse.json(
        { error: "Email yoki parol noto‘g‘ri" },
        { status: 401 }
      );
    }

    // Oxirgi kirish / faollik vaqtini real vaqtda yangilash
    await prisma.user.update({
      where: { id: user.id },
      data: { updatedAt: new Date() },
    });

    const res = NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    const cookieOptions = {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    };

    res.cookies.set("obsidian_user_id", user.id, cookieOptions);
    res.cookies.set(
      "obsidian_session_version",
      String(user.sessionVersion),
      cookieOptions
    );

    return res;
  } catch {
    return NextResponse.json(
      { error: "Server xatosi yuz berdi" },
      { status: 500 }
    );
  }
}