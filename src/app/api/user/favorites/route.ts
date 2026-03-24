import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";

/**
 * GET /api/user/favorites
 * Kullanıcının favori ürün ID listesini döndürür.
 */
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Yetkilendirme gerekli." },
        { status: 401 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("users")
      .select("favorites")
      .eq("id", session.user.id)
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Favoriler getirilirken hata oluştu." },
        { status: 500 }
      );
    }

    return NextResponse.json({ favorites: data?.favorites ?? [] });
  } catch {
    return NextResponse.json(
      { error: "Sunucu hatası." },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/user/favorites
 * Favori ürün toggle (ekle/çıkar).
 * Body: { itemId: string }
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
    const { itemId } = body as { itemId: string };

    if (!itemId) {
      return NextResponse.json(
        { error: "itemId alanı gereklidir." },
        { status: 400 }
      );
    }

    // Mevcut favorileri al
    const { data: user, error: fetchError } = await supabaseAdmin
      .from("users")
      .select("favorites")
      .eq("id", session.user.id)
      .single();

    if (fetchError) {
      return NextResponse.json(
        { error: "Kullanıcı verisi alınamadı." },
        { status: 500 }
      );
    }

    const currentFavorites: string[] = user?.favorites ?? [];
    const isFavorite = currentFavorites.includes(itemId);

    // Toggle: varsa çıkar, yoksa ekle
    const updatedFavorites = isFavorite
      ? currentFavorites.filter((id) => id !== itemId)
      : [...currentFavorites, itemId];

    const { error: updateError } = await supabaseAdmin
      .from("users")
      .update({ favorites: updatedFavorites })
      .eq("id", session.user.id);

    if (updateError) {
      return NextResponse.json(
        { error: "Favoriler güncellenirken hata oluştu." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      favorites: updatedFavorites,
      added: !isFavorite,
    });
  } catch {
    return NextResponse.json(
      { error: "Sunucu hatası." },
      { status: 500 }
    );
  }
}
