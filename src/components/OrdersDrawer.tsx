"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import type { MenuItem } from "@/data/menuData";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  payment_method: string;
  address: string;
  status: string;
  created_at: string;
}

interface OrdersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrdersDrawer({ isOpen, onClose }: OrdersDrawerProps) {
  const { addItem } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [flashOrderId, setFlashOrderId] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders ?? []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetchOrders();
    }
  }, [isOpen, fetchOrders]);

  const handleReorder = (order: Order) => {
    order.items.forEach((item) => {
      // Her ürünü miktar kadar sepete ekle
      for (let i = 0; i < item.quantity; i++) {
        addItem({
          id: item.id,
          name: item.name,
          price: `${item.price} ₺`,
          description: "",
        } as MenuItem);
      }
    });
    setFlashOrderId(order.id);
    setTimeout(() => setFlashOrderId(null), 1000);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "Tamamlandı":
        return "text-green-400 bg-green-500/10 border-green-500/20";
      case "İptal":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      default:
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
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
            className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-surface-dark shadow-[0_0_50px_rgba(193,122,58,0.15)] z-[90] border-l border-bakir/20 flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 pb-4 border-b border-bakir/10">
              <h2 className="text-2xl font-heading font-bold text-cream">Siparişlerim</h2>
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
              {loading ? (
                <div className="flex items-center justify-center h-40">
                  <svg className="animate-spin w-8 h-8 text-bakir" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </div>
              ) : orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-cream-muted">
                  <svg className="w-16 h-16 mb-4 text-bakir/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p className="text-lg font-heading font-semibold mb-1">Henüz sipariş yok</p>
                  <p className="text-sm">İlk siparişinizi menüden verin!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`bg-surface/40 rounded-2xl border p-4 transition-all duration-300 ${
                        flashOrderId === order.id
                          ? "border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.2)]"
                          : "border-bakir/10 hover:border-bakir/20"
                      }`}
                    >
                      {/* Order header */}
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-cream text-xs font-mono text-cream-muted/60">
                            #{order.id.slice(0, 8).toUpperCase()}
                          </p>
                          <p className="text-cream-muted/50 text-xs mt-0.5">
                            {formatDate(order.created_at)}
                          </p>
                        </div>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>

                      {/* Items */}
                      <div className="space-y-1 mb-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-xs">
                            <span className="text-cream-muted">
                              {item.name} <span className="text-cream-muted/50">x{item.quantity}</span>
                            </span>
                            <span className="text-cream-muted/60 tabular-nums">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex justify-between items-center pt-3 border-t border-bakir/10">
                        <span className="text-bakir font-bold text-sm tabular-nums">
                          {formatPrice(order.total)}
                        </span>
                        <button
                          onClick={() => handleReorder(order)}
                          className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 ${
                            flashOrderId === order.id
                              ? "bg-green-500 text-white"
                              : "bg-bakir/10 border border-bakir/30 text-bakir hover:bg-bakir hover:text-surface-dark"
                          }`}
                        >
                          {flashOrderId === order.id ? (
                            <>
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Sepete Eklendi
                            </>
                          ) : (
                            <>
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                              </svg>
                              Tekrar Sipariş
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
