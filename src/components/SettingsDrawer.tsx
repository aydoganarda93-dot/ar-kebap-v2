"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "next-auth/react";

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsDrawer({ isOpen, onClose }: SettingsDrawerProps) {
  const { data: session } = useSession();

  const [phone, setPhone] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Credentials ile giriş yapmış kullanıcıları tespit et
  // Google ile girenlerin password_hash'i olmaz
  const isCredentialsUser = !!(session?.user?.email && !session?.user?.image);

  useEffect(() => {
    if (isOpen) {
      setMessage(null);
      setCurrentPassword("");
      setNewPassword("");
    }
  }, [isOpen]);

  const handlePhoneSave = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: "Telefon numarası güncellendi." });
      } else {
        setMessage({ type: "error", text: data.error || "Hata oluştu." });
      }
    } catch {
      setMessage({ type: "error", text: "Sunucu hatası." });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (!currentPassword || !newPassword) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: "Şifre başarıyla değiştirildi." });
        setCurrentPassword("");
        setNewPassword("");
      } else {
        setMessage({ type: "error", text: data.error || "Hata oluştu." });
      }
    } catch {
      setMessage({ type: "error", text: "Sunucu hatası." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-surface-dark/60 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-surface-dark shadow-[0_0_50px_rgba(193,122,58,0.15)] z-[90] border-l border-bakir/20 flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 pb-4 border-b border-bakir/10">
              <h2 className="text-2xl font-heading font-bold text-cream">Ayarlar</h2>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-cream-muted hover:text-bakir transition-colors rounded-full hover:bg-bakir/10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto hide-scrollbar p-6 space-y-8">
              {/* Status Message */}
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-xl text-sm font-medium ${
                    message.type === "success"
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                  }`}
                >
                  {message.text}
                </motion.div>
              )}

              {/* Phone */}
              <div>
                <h3 className="text-sm font-semibold text-cream-muted uppercase tracking-wider mb-3">
                  📱 Telefon Numarası
                </h3>
                <div className="flex gap-3">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="flex-1 bg-surface/50 border border-bakir/20 rounded-xl py-3 px-4 text-cream placeholder-cream-muted/40 focus:outline-none focus:border-bakir/50 focus:ring-1 focus:ring-bakir/50 transition-all duration-300 text-sm"
                  />
                  <button
                    onClick={handlePhoneSave}
                    disabled={loading || !phone.trim()}
                    className="px-5 py-3 bg-bakir/10 border border-bakir/30 rounded-xl text-bakir text-sm font-semibold hover:bg-bakir hover:text-surface-dark disabled:opacity-40 transition-all duration-300"
                  >
                    Kaydet
                  </button>
                </div>
              </div>

              {/* E-posta (read-only) */}
              <div>
                <h3 className="text-sm font-semibold text-cream-muted uppercase tracking-wider mb-3">
                  ✉️ E-posta
                </h3>
                <div className="bg-surface/30 border border-bakir/10 rounded-xl py-3 px-4 text-cream-muted text-sm">
                  {session?.user?.email || "—"}
                </div>
              </div>

              {/* Password Change — yalnızca credentials kullanıcıları */}
              {isCredentialsUser && (
                <div>
                  <h3 className="text-sm font-semibold text-cream-muted uppercase tracking-wider mb-3">
                    🔒 Şifre Değiştir
                  </h3>
                  <div className="space-y-3">
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Mevcut şifre"
                      className="w-full bg-surface/50 border border-bakir/20 rounded-xl py-3 px-4 text-cream placeholder-cream-muted/40 focus:outline-none focus:border-bakir/50 focus:ring-1 focus:ring-bakir/50 transition-all duration-300 text-sm"
                    />
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Yeni şifre (min 6 karakter)"
                      className="w-full bg-surface/50 border border-bakir/20 rounded-xl py-3 px-4 text-cream placeholder-cream-muted/40 focus:outline-none focus:border-bakir/50 focus:ring-1 focus:ring-bakir/50 transition-all duration-300 text-sm"
                    />
                    <button
                      onClick={handlePasswordChange}
                      disabled={loading || !currentPassword || !newPassword || newPassword.length < 6}
                      className="w-full py-3 bg-bakir/10 border border-bakir/30 rounded-xl text-bakir text-sm font-semibold hover:bg-bakir hover:text-surface-dark disabled:opacity-40 transition-all duration-300"
                    >
                      {loading ? "İşleniyor..." : "Şifreyi Güncelle"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
