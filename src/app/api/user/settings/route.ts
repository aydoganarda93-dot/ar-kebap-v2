import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import bcrypt from "bcryptjs";
import { authOptions } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";

/**
 * PATCH /api/user/settings
 * Kullanıcı ayarlarını güncelle: telefon ve/veya şifre.
 * Body: { phone?: string, currentPassword?: string, newPassword?: string }
 */
export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Yetkilendirme gerekli." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { phone, currentPassword, newPassword } = body as {
      phone?: string;
      currentPassword?: string;
      newPassword?: string;
    };

    // Telefon güncelleme
    if (phone !== undefined) {
      const { error } = await supabaseAdmin
        .from("users")
        .update({ phone })
        .eq("id", session.user.id);

      if (error) {
        return NextResponse.json(
          { error: "Telefon güncellenirken hata oluştu." },
          { status: 500 }
        );
      }
    }

    // Şifre değiştirme
    if (currentPassword && newPassword) {
      if (newPassword.length < 6) {
        return NextResponse.json(
          { error: "Yeni şifre en az 6 karakter olmalıdır." },
          { status: 400 }
        );
      }

      // Mevcut şifreyi doğrula
      const { data: user, error: fetchError } = await supabaseAdmin
        .from("users")
        .select("password_hash")
        .eq("id", session.user.id)
        .single();

      if (fetchError || !user?.password_hash) {
        return NextResponse.json(
          { error: "Şifre değiştirme bu hesap için kullanılamaz." },
          { status: 400 }
        );
      }

      const valid = await bcrypt.compare(currentPassword, user.password_hash);
      if (!valid) {
        return NextResponse.json(
          { error: "Mevcut şifre yanlış." },
          { status: 400 }
        );
      }

      const hashedPassword = await bcrypt.hash(newPassword, 12);

      const { error: updateError } = await supabaseAdmin
        .from("users")
        .update({ password_hash: hashedPassword })
        .eq("id", session.user.id);

      if (updateError) {
        return NextResponse.json(
          { error: "Şifre güncellenirken hata oluştu." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Sunucu hatası." },
      { status: 500 }
    );
  }
}
