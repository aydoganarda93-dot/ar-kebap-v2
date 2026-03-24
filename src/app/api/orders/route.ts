import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";

/**
 * GET /api/orders
 * Kullanıcının kendi siparişlerini listele.
 * Oturum açmamış kullanıcılara 401 döndürür.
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
      .from("orders")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Siparişler getirilirken hata oluştu." },
        { status: 500 }
      );
    }

    return NextResponse.json({ orders: data });
  } catch {
    return NextResponse.json(
      { error: "Sunucu hatası." },
      { status: 500 }
    );
  }
}

/**
 * POST /api/orders
 * Yeni sipariş oluştur.
 * Oturum açmamış kullanıcılara 401 döndürür.
 *
 * Body: { items: object[], total: number, payment_method: string, address: string }
 */
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Yetkilendirme gerekli." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { items, total, payment_method, address } = body as {
      items: object[];
      total: number;
      payment_method: string;
      address: string;
    };

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Sipariş kalemleri (items) gereklidir." },
        { status: 400 }
      );
    }

    if (typeof total !== "number" || total <= 0) {
      return NextResponse.json(
        { error: "Geçerli bir toplam tutar (total) gereklidir." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("orders")
      .insert({
        user_id: session.user.id,
        items,
        total,
        payment_method: payment_method || "Belirtilmedi",
        address: address || session.user.address || "",
        status: "Beklemede",
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Sipariş oluşturulurken hata oluştu." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, order: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Sunucu hatası." },
      { status: 500 }
    );
  }
}
