import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";

/**
 * PATCH /api/user/points
 * Puan güncelleme — yalnızca authenticated kullanıcılar.
 * Service role key ile RLS bypass edilir.
 *
 * Body: { userId: string, points: number }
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
    const { userId, points } = body as { userId: string; points: number };

    if (!userId || typeof points !== "number") {
      return NextResponse.json(
        { error: "userId ve points alanları gereklidir." },
        { status: 400 }
      );
    }

    // Güvenlik: Kullanıcı yalnızca kendi puanını güncelleyemez,
    // bu endpoint admin veya iç sistemler tarafından çağrılır.
    // Ek güvenlik katmanı olarak session user ID kontrolü yapılabilir.

    const { data, error } = await supabaseAdmin
      .from("users")
      .update({ points })
      .eq("id", userId)
      .select("id, points")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Puan güncellenirken hata oluştu." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, user: data });
  } catch {
    return NextResponse.json(
      { error: "Sunucu hatası." },
      { status: 500 }
    );
  }
}
