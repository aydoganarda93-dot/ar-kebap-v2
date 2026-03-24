"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signIn } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderComplete: () => void;
}

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905377782121";

export default function CheckoutDrawer({
  isOpen,
  onClose,
  onOrderComplete,
}: CheckoutDrawerProps) {
  const { data: session } = useSession();
  const { items, totalPrice, clearCart } = useCart();

  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"nakit" | "kredi_karti">("nakit");
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  // Kayıtlı adresi yükle
  useEffect(() => {
    if (isOpen) {
      // Önce session'dan dene
      if (session?.user?.address) {
        setAddress(session.user.address);
      } else {
        // localStorage fallback
        const saved = localStorage.getItem("esarkebap_address");
        if (saved) setAddress(saved);
      }
      setOrderSuccess(null);
    }
  }, [isOpen, session?.user?.address]);

  // Adresi kaydet
  const saveAddress = (addr: string) => {
    setAddress(addr);
    localStorage.setItem("esarkebap_address", addr);
  };

  // WhatsApp mesajı oluştur
  const buildWhatsAppMessage = (orderNo: string): string => {
    const lines: string[] = [];
    lines.push(`🧾 *Es Ar Kebap — Yeni Sipariş*`);
    lines.push(`📋 Sipariş No: #${orderNo}`);
    lines.push(``);

    if (session?.user?.name) {
      lines.push(`👤 ${session.user.name}`);
    }

    lines.push(`📍 Adres: ${address}`);
    lines.push(``);
    lines.push(`--- SİPARİŞ DETAYI ---`);

    items.forEach((item) => {
      lines.push(`• ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`);
    });

    lines.push(``);
    lines.push(`💰 *TOPLAM: ${formatPrice(totalPrice)}*`);
    lines.push(`💳 Ödeme: ${paymentMethod === "nakit" ? "Kapıda Nakit" : "Kapıda Kredi Kartı"}`);

    return lines.join("\n");
  };

  // Sipariş gönder
  const handleSubmitOrder = async () => {
    if (!address.trim()) return;
    if (items.length === 0) return;

    setLoading(true);
    try {
      // 1. Veritabanına kaydet
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
          })),
          total: totalPrice,
          payment_method: paymentMethod === "nakit" ? "Kapıda Nakit" : "Kapıda Kredi Kartı",
          address,
        }),
      });

      let orderNo = Date.now().toString().slice(-6);

      if (res.ok) {
        const data = await res.json();
        if (data.order?.id) {
          orderNo = data.order.id.slice(0, 8).toUpperCase();
        }
      }

      // 2. WhatsApp mesajını oluştur ve yönlendir
      const message = buildWhatsAppMessage(orderNo);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      setOrderSuccess(orderNo);

      // Sepeti temizle
      setTimeout(() => {
        clearCart();
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }, 500);
    } catch {
      // WhatsApp'a yine de yönlendir
      const fallbackNo = Date.now().toString().slice(-6);
      const message = buildWhatsAppMessage(fallbackNo);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      clearCart();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-surface-dark/80 backdrop-blur-md z-[80]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-surface-dark shadow-[0_0_60px_rgba(193,122,58,0.2)] z-[90] border-l border-bakir/20 flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 pb-4 border-b border-bakir/10">
              <h2 className="text-2xl font-heading font-bold text-cream">Sipariş Onayı</h2>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-cream-muted hover:text-bakir transition-colors rounded-full hover:bg-bakir/10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Success state */}
            {orderSuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 15 }}
                  className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mb-6"
                >
                  <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="text-2xl font-heading font-bold text-cream mb-2">
                  Siparişiniz Alındı!
                </h3>
                <p className="text-cream-muted text-sm mb-4">
                  Sipariş No: <span className="text-bakir font-bold">#{orderSuccess}</span>
                </p>
                <p className="text-cream-muted/70 text-xs">
                  WhatsApp üzerinden sipariş detaylarınız iletiliyor...
                </p>
                <button
                  onClick={onOrderComplete}
                  className="mt-8 px-6 py-3 bg-bakir/10 border border-bakir/30 rounded-xl text-bakir font-semibold text-sm hover:bg-bakir/20 transition-colors"
                >
                  Tamam
                </button>
              </div>
            ) : !session?.user ? (
              /* Login Gate — login required to checkout */
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-bakir/10 border-2 border-bakir/30 flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-heading font-bold text-cream mb-2">
                  Giriş Yapın
                </h3>
                <p className="text-cream-muted text-sm mb-6 max-w-xs">
                  Siparişinizi tamamlamak için lütfen giriş yapın. Sepetinizdeki ürünler kaybolmaz.
                </p>
                <button
                  onClick={() => signIn("google")}
                  className="w-full max-w-xs py-4 bg-bakir hover:bg-bakir-light text-surface-dark font-bold text-sm rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(193,122,58,0.3)] hover:shadow-[0_0_30px_rgba(193,122,58,0.5)] flex items-center justify-center gap-3"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google ile Giriş Yap
                </button>
                <button
                  onClick={onClose}
                  className="mt-4 text-sm text-cream-muted hover:text-bakir transition-colors"
                >
                  Geri Dön
                </button>
              </div>
            ) : (
              <>
                {/* Content */}
                <div className="flex-1 overflow-y-auto hide-scrollbar p-6 space-y-6">
                  {/* Order Summary */}
                  <div>
                    <h3 className="text-sm font-semibold text-cream-muted uppercase tracking-wider mb-3">
                      Sipariş Özeti
                    </h3>
                    <div className="bg-surface/40 rounded-2xl border border-bakir/10 p-4 space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-cream">
                            {item.name} <span className="text-cream-muted">x{item.quantity}</span>
                          </span>
                          <span className="text-cream-muted tabular-nums">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="border-t border-bakir/10 pt-2 mt-2 flex justify-between">
                        <span className="text-cream font-semibold">Toplam</span>
                        <span className="text-bakir font-bold tabular-nums">{formatPrice(totalPrice)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <h3 className="text-sm font-semibold text-cream-muted uppercase tracking-wider mb-3">
                      📍 Teslimat Adresi
                    </h3>
                    <textarea
                      value={address}
                      onChange={(e) => saveAddress(e.target.value)}
                      placeholder="Teslimat adresinizi yazın..."
                      rows={3}
                      className="w-full bg-surface/50 border border-bakir/20 rounded-2xl py-3 px-4 text-cream placeholder-cream-muted/40 focus:outline-none focus:border-bakir/50 focus:ring-1 focus:ring-bakir/50 transition-all duration-300 resize-none text-sm"
                    />
                    {address && (
                      <p className="text-xs text-cream-muted/50 mt-1 ml-1">
                        ✓ Adresiniz bir sonraki siparişiniz için kaydedildi.
                      </p>
                    )}
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="text-sm font-semibold text-cream-muted uppercase tracking-wider mb-3">
                      💳 Ödeme Yöntemi
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setPaymentMethod("nakit")}
                        className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
                          paymentMethod === "nakit"
                            ? "border-bakir bg-bakir/10 shadow-[0_0_15px_rgba(193,122,58,0.15)]"
                            : "border-bakir/10 bg-surface/30 hover:border-bakir/30"
                        }`}
                      >
                        <div className="text-2xl mb-2">💵</div>
                        <p className="text-cream text-sm font-semibold">Kapıda Nakit</p>
                      </button>
                      <button
                        onClick={() => setPaymentMethod("kredi_karti")}
                        className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
                          paymentMethod === "kredi_karti"
                            ? "border-bakir bg-bakir/10 shadow-[0_0_15px_rgba(193,122,58,0.15)]"
                            : "border-bakir/10 bg-surface/30 hover:border-bakir/30"
                        }`}
                      >
                        <div className="text-2xl mb-2">💳</div>
                        <p className="text-cream text-sm font-semibold">Kapıda Kart</p>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="border-t border-bakir/10 p-6">
                  <button
                    onClick={handleSubmitOrder}
                    disabled={loading || !address.trim() || items.length === 0}
                    className="w-full py-4 bg-bakir hover:bg-bakir-light disabled:opacity-40 disabled:cursor-not-allowed text-surface-dark font-bold text-sm rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(193,122,58,0.3)] hover:shadow-[0_0_30px_rgba(193,122,58,0.5)] flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        İşleniyor...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Siparişi Onayla ve WhatsApp ile Gönder
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
