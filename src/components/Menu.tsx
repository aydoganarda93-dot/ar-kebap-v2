"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { menuData } from "@/data/menuData";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/hooks/useFavorites";
import type { MenuItem } from "@/data/menuData";

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuData[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [flashId, setFlashId] = useState<string | null>(null);

  // Get current category data
  const currentCategory = useMemo(() => {
    return menuData.find((c) => c.id === activeTab) || menuData[0];
  }, [activeTab]);

  // Filter items based on search query (Global if searching)
  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return currentCategory.items;
    
    const lowerQuery = searchQuery.toLowerCase();
    const allItems = menuData.flatMap((category) => category.items);
    const uniqueItems = Array.from(new Map(allItems.map(item => [item.id, item])).values());
    
    return uniqueItems.filter(
      (item) =>
        item.name.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
    );
  }, [currentCategory, searchQuery]);

  const handleAddToCart = (item: MenuItem) => {
    addItem(item);
    setFlashId(item.id);
    setTimeout(() => setFlashId(null), 600);
  };

  return (
    <section id="lezzetler" className="relative py-20 sm:py-28 min-h-screen">
      <div className="absolute inset-0 bg-dark-gradient pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs sm:text-sm text-bakir font-medium tracking-[0.2em] uppercase mb-3 block">
              Zengin Menümüz
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-cream">
              Damak Tadınızın <span className="text-gold-gradient">Adresi</span>
            </h2>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-72 relative"
          >
            <input
              type="text"
              placeholder="Menüde ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface/50 border border-bakir/20 rounded-full py-3 pl-12 pr-4 text-cream placeholder-cream-muted/50 focus:outline-none focus:border-bakir/50 focus:ring-1 focus:ring-bakir/50 transition-all duration-300"
            />
            <svg
              className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-bakir/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </motion.div>
        </div>

        {/* Categories Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex overflow-x-auto hide-scrollbar gap-2 mb-10 pb-2 border-b border-bakir/10"
        >
          {menuData.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveTab(category.id);
                setSearchQuery("");
              }}
              className={`relative px-6 py-3 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors duration-300 ${
                activeTab === category.id ? "text-bakir" : "text-cream-muted hover:text-cream"
              }`}
            >
              {category.name}
              {activeTab === category.id && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-bakir"
                  transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Menu Content */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (searchQuery ? "-search" : "")}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className={
                filteredItems.some((item) => item.isStar)
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                  : "grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6"
              }
            >
              {filteredItems.length === 0 ? (
                <div className="col-span-full text-center py-12 text-cream-muted">
                  Aradığınız kriterlere uygun lezzet bulunamadı.
                </div>
              ) : (
                filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className={`group relative rounded-2xl overflow-hidden border border-bakir/10 bg-surface/40 backdrop-blur-sm hover:border-bakir/40 transition-all duration-500 hover:shadow-[0_0_20px_rgba(193,122,58,0.15)] ${
                      item.isStar ? "flex flex-col" : "flex items-center p-4 sm:p-5"
                    }`}
                  >
                    {/* Star Item Layout */}
                    {item.isStar ? (
                      <>
                        <div className="relative h-56 sm:h-64 overflow-hidden bg-surface-dark w-full">
                          {item.image && (
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover transition-all duration-700 ease-in-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                              sizes="(max-width: 768px) 100vw, 33vw"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent pointer-events-none" />
                          {/* Favorite Heart — Star items */}
                          <button
                            onClick={() => toggleFavorite(item.id)}
                            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-surface-dark/60 backdrop-blur-sm flex items-center justify-center hover:bg-surface-dark/80 transition-colors"
                          >
                            <svg
                              className={`w-5 h-5 transition-colors duration-300 ${
                                isFavorite(item.id) ? "text-red-500 fill-red-500" : "text-cream/60"
                              }`}
                              fill={isFavorite(item.id) ? "currentColor" : "none"}
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                          <h3 className="text-xl sm:text-2xl font-heading font-bold text-bakir mb-2">
                            {item.name}
                          </h3>
                          <p className="text-cream-muted text-sm leading-relaxed mb-4 flex-grow">
                            {item.description}
                          </p>
                          <div className="flex justify-between items-center mt-2">
                            {item.price && (
                              <span className="text-lg font-bold text-cream">{item.price}</span>
                            )}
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
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  Eklendi
                                </>
                              ) : (
                                <>
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                  </svg>
                                  Sepete Ekle
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Compact List Layout */
                      <div className="flex-1">
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <h3 className="text-lg font-heading font-bold text-cream group-hover:text-bakir transition-colors flex-1">
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {/* Favorite Heart — Compact items */}
                            <button
                              onClick={() => toggleFavorite(item.id)}
                              className="p-1 hover:scale-110 transition-transform"
                            >
                              <svg
                                className={`w-4 h-4 transition-colors duration-300 ${
                                  isFavorite(item.id) ? "text-red-500 fill-red-500" : "text-cream/30 hover:text-cream/60"
                                }`}
                                fill={isFavorite(item.id) ? "currentColor" : "none"}
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                              </svg>
                            </button>
                            {item.price && (
                              <span className="text-base font-bold text-bakir">{item.price}</span>
                            )}
                          </div>
                        </div>
                        <div className="flex justify-between items-end">
                          <p className="text-cream-muted text-sm leading-relaxed flex-1 pr-4">
                            {item.description}
                          </p>
                          <button
                            onClick={() => handleAddToCart(item)}
                            className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                              flashId === item.id
                                ? "bg-green-500 text-white scale-110"
                                : "bg-bakir/10 border border-bakir/20 text-bakir hover:bg-bakir hover:text-surface-dark hover:border-bakir"
                            }`}
                          >
                            {flashId === item.id ? (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
