"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import FavoritesDrawer from "./FavoritesDrawer";
import OrdersDrawer from "./OrdersDrawer";
import SettingsDrawer from "./SettingsDrawer";

interface UserDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UserDrawer({ isOpen, onClose }: UserDrawerProps) {
  const { data: session } = useSession();
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const userName = session?.user?.name ?? "Kullanıcı";
  const userPoints = session?.user?.points ?? 0;

  // 500 puan = tam doluluk
  const maxPoints = 500;
  const progressPercent = Math.min((userPoints / maxPoints) * 100, 100);
  const remainingPoints = Math.max(maxPoints - userPoints, 0);

  const menuItems = [
    {
      label: "Siparişlerim",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      action: () => setOrdersOpen(true),
    },
    {
      label: "Favorilerim",
      icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
      action: () => setFavoritesOpen(true),
    },
    {
      label: "Ayarlar",
      icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
      action: () => setSettingsOpen(true),
    },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-surface-dark/60 backdrop-blur-sm z-[60]"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-surface-dark shadow-[0_0_50px_rgba(193,122,58,0.15)] z-[70] border-l border-bakir/20 p-6 sm:p-8 flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-10 pt-2">
                <h2 className="text-2xl font-heading font-bold text-cream tracking-wide">
                  Hesabım
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 -mr-2 text-cream-muted hover:text-bakir transition-colors rounded-full hover:bg-bakir/10"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto hide-scrollbar">
                {/* User Identity & Points + Progress Bar */}
                <div className="bg-surface rounded-3xl p-6 border border-bakir/20 mb-8 relative overflow-hidden group hover:border-bakir/50 transition-colors shadow-inner">
                  <div className="absolute inset-0 bg-gradient-to-br from-bakir/10 to-transparent opacity-50 pointer-events-none" />
                  <h3 className="text-xl text-cream-muted mb-2 relative z-10">
                    Hoş Geldin,{" "}
                    <span className="text-cream font-bold">{userName}</span>
                  </h3>
                  <div className="flex items-end gap-3 mt-4 relative z-10">
                    <span className="text-6xl font-heading font-bold text-bakir tabular-nums">
                      {userPoints}
                    </span>
                    <span className="text-bakir pb-2 text-sm font-semibold uppercase tracking-widest">
                      Puanın Var
                    </span>
                  </div>

                  {/* Real-time Progress Bar */}
                  <div className="mt-4 relative z-10">
                    <div className="w-full bg-surface-dark rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{
                          duration: 1.2,
                          delay: 0.3,
                          ease: [0.4, 0, 0.2, 1],
                        }}
                        className="bg-gradient-to-r from-bakir to-bakir-light h-full rounded-full shadow-[0_0_15px_rgba(193,122,58,0.8)]"
                      />
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-[10px] text-cream-muted/50 font-medium">
                        0
                      </span>
                      <span className="text-[10px] text-cream-muted/50 font-medium">
                        {maxPoints} puan
                      </span>
                    </div>
                  </div>

                  {remainingPoints > 0 ? (
                    <p className="mt-2 text-xs text-cream-muted/70 relative z-10 leading-relaxed">
                      {remainingPoints} puan daha kazanın, bir sonraki porsiyon{" "}
                      <span className="text-bakir font-semibold">
                        Lahmacun hediye!
                      </span>
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-cream-muted/70 relative z-10 leading-relaxed">
                      🎉{" "}
                      <span className="text-bakir font-semibold">
                        Tebrikler!
                      </span>{" "}
                      Ödülünüzü talep edebilirsiniz.
                    </p>
                  )}
                </div>

                {/* Menu Links — All functional */}
                <div className="space-y-3">
                  {menuItems.map((item, i) => (
                    <button
                      key={i}
                      onClick={item.action}
                      className="w-full flex items-center justify-between p-4 rounded-2xl bg-surface/30 hover:bg-surface border border-bakir/5 hover:border-bakir/20 transition-all text-left group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-bakir/5 flex items-center justify-center group-hover:bg-bakir/10 transition-colors">
                          <svg
                            className="w-5 h-5 text-bakir/70 group-hover:text-bakir transition-colors"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d={item.icon}
                            />
                          </svg>
                        </div>
                        <span className="text-cream-muted group-hover:text-cream transition-colors font-medium">
                          {item.label}
                        </span>
                      </div>
                      <svg
                        className="w-5 h-5 text-bakir/30 group-hover:text-bakir transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-6 border-t border-bakir/10 mt-auto">
                <button
                  onClick={() => signOut()}
                  className="w-full text-center py-4 rounded-xl text-cream-muted hover:text-red-400 hover:bg-red-500/10 text-sm flex items-center justify-center gap-2 transition-colors font-medium tracking-wide"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  Çıkış Yap
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sub-drawers */}
      <FavoritesDrawer
        isOpen={favoritesOpen}
        onClose={() => setFavoritesOpen(false)}
      />
      <OrdersDrawer
        isOpen={ordersOpen}
        onClose={() => setOrdersOpen(false)}
      />
      <SettingsDrawer
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </>
  );
}
