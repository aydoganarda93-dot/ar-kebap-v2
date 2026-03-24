"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/hooks/useFavorites";
import { menuData } from "@/data/menuData";
import { useMemo, useState } from "react";

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FavoritesDrawer({ isOpen, onClose }: FavoritesDrawerProps) {
  const { addItem } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const [flashId, setFlashId] = useState<string | null>(null);

  // Favori ID'lerinden menü ürünlerini bul
  const favoriteItems = useMemo(() => {
    const allItems = menuData.flatMap((c) => c.items);
    return allItems.filter((item) => favorites.includes(item.id));
  }, [favorites]);

  const handleAddToCart = (item: (typeof favoriteItems)[0]) => {
    addItem(item);
    setFlashId(item.id);
    setTimeout(() => setFlashId(null), 600);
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
            className="fixed inset-0 bg-surface-dark/60 backdrop-blur-sm z-[80]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-surface-dark shadow-[0_0_50px_rgba(193,122,58,0.15)] z-[90] border-l border-bakir/20 flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 pb-4 border-b border-bakir/10">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-heading font-bold text-cream">Favorilerim</h2>
                {favoriteItems.length > 0 && (
                  <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2.5 py-1 rounded-full">
                    {favoriteItems.length}
                  </span>
                )}
              </div>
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
            <div className="flex-1 overflow-y-auto hide-scrollbar p-6">
              {favoriteItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-cream-muted">
                  <svg className="w-16 h-16 mb-4 text-red-500/20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <p className="text-lg font-heading font-semibold mb-1">Henüz favori yok</p>
                  <p className="text-sm text-center">Menüdeki ürünlerde ♥ ikonuna tıklayarak<br />favorilerinize ekleyin.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {favoriteItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="bg-surface/40 rounded-2xl border border-bakir/10 p-4 hover:border-bakir/20 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1 pr-2">
                          <h4 className="text-cream font-semibold text-sm">{item.name}</h4>
                          <p className="text-cream-muted/60 text-xs mt-0.5">{item.description}</p>
                        </div>
                        {/* Remove favorite */}
                        <button
                          onClick={() => toggleFavorite(item.id)}
                          className="text-red-400 hover:text-red-300 transition-colors flex-shrink-0 p-1"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-bakir font-bold text-sm tabular-nums">
                          {item.price || "—"}
                        </span>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${
                            flashId === item.id
                              ? "bg-green-500 text-white scale-105"
                              : "bg-bakir/10 border border-bakir/30 text-bakir hover:bg-bakir hover:text-surface-dark"
                          }`}
                        >
                          {flashId === item.id ? (
                            <>
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Eklendi
                            </>
                          ) : (
                            <>
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                              Sepete Ekle
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
