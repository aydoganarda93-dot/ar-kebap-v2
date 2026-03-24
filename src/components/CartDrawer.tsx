"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import CheckoutDrawer from "./CheckoutDrawer";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, totalPrice, totalCount, clearCart } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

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

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-surface-dark shadow-[0_0_50px_rgba(193,122,58,0.15)] z-[70] border-l border-bakir/20 flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-center p-6 pb-4 border-b border-bakir/10">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-heading font-bold text-cream">Sepetim</h2>
                  {totalCount > 0 && (
                    <span className="bg-bakir text-surface-dark text-xs font-bold px-2.5 py-1 rounded-full">
                      {totalCount}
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

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto hide-scrollbar p-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-cream-muted">
                    <svg className="w-16 h-16 mb-4 text-bakir/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                    </svg>
                    <p className="text-lg font-heading font-semibold mb-1">Sepetiniz boş</p>
                    <p className="text-sm">Menüden ürün ekleyerek başlayın.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="bg-surface/40 rounded-2xl border border-bakir/10 p-4 hover:border-bakir/20 transition-colors"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-cream font-semibold text-sm leading-tight pr-2">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-cream-muted/50 hover:text-red-400 transition-colors flex-shrink-0"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                        <div className="flex justify-between items-center">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full bg-surface-dark border border-bakir/20 flex items-center justify-center text-cream hover:border-bakir hover:text-bakir transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            <span className="w-10 text-center font-bold text-cream tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full bg-surface-dark border border-bakir/20 flex items-center justify-center text-cream hover:border-bakir hover:text-bakir transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            </button>
                          </div>
                          <span className="text-bakir font-bold text-sm tabular-nums">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-bakir/10 p-6 space-y-4">
                  {/* Clear Cart */}
                  <button
                    onClick={clearCart}
                    className="w-full text-center text-xs text-cream-muted/60 hover:text-red-400 transition-colors"
                  >
                    Sepeti Temizle
                  </button>

                  {/* Total */}
                  <div className="flex justify-between items-center">
                    <span className="text-cream-muted font-medium">Toplam</span>
                    <span className="text-2xl font-heading font-bold text-bakir tabular-nums">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={() => setCheckoutOpen(true)}
                    className="w-full py-4 bg-bakir hover:bg-bakir-light text-surface-dark font-bold text-sm rounded-2xl transition-colors duration-300 shadow-[0_0_20px_rgba(193,122,58,0.3)] hover:shadow-[0_0_30px_rgba(193,122,58,0.5)]"
                  >
                    Siparişi Tamamla →
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Drawer */}
      <CheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={() => {
          setCheckoutOpen(false);
          onClose();
        }}
      />
    </>
  );
}
