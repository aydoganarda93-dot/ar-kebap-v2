"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { menuData } from "@/data/menuData";

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuData[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  // Get current category data
  const currentCategory = useMemo(() => {
    return menuData.find((c) => c.id === activeTab) || menuData[0];
  }, [activeTab]);

  // Filter items based on search query (Global if searching)
  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return currentCategory.items;
    
    // Global search across all categories
    const lowerQuery = searchQuery.toLowerCase();
    const allItems = menuData.flatMap((category) => category.items);
    
    // De-duplicate if items share IDs just in case
    const uniqueItems = Array.from(new Map(allItems.map(item => [item.id, item])).values());
    
    return uniqueItems.filter(
      (item) =>
        item.name.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery)
    );
  }, [currentCategory, searchQuery]);

  return (
    <section id="lezzetler" className="relative py-20 sm:py-28 min-h-screen">
      <div className="absolute inset-0 bg-dark-gradient pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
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
                setSearchQuery(""); // clear search on tab change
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
                // If there are star items, use grid, else use a compact list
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
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                          <h3 className="text-xl sm:text-2xl font-heading font-bold text-bakir mb-2">
                            {item.name}
                          </h3>
                          <p className="text-cream-muted text-sm leading-relaxed mb-4 flex-grow">
                            {item.description}
                          </p>
                          <div className="flex justify-end mt-2">
                            {item.price && (
                              <span className="text-lg font-bold text-cream">{item.price}</span>
                            )}
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Compact List Layout */
                      <div className="flex-1">
                        <div className="flex justify-between items-start gap-4 mb-1">
                          <h3 className="text-lg font-heading font-bold text-cream group-hover:text-bakir transition-colors">
                            {item.name}
                          </h3>
                          {item.price && (
                            <span className="text-base font-bold text-bakir shrink-0">{item.price}</span>
                          )}
                        </div>
                        <p className="text-cream-muted text-sm leading-relaxed">
                          {item.description}
                        </p>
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
