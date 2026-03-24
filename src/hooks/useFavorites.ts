"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";

/**
 * Hook to manage user favorites.
 * Authenticated: syncs with Supabase via API.
 * Unauthenticated: uses localStorage as fallback.
 */
export function useFavorites() {
  const { data: session, status } = useSession();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Load favorites
  useEffect(() => {
    if (status === "authenticated") {
      // Supabase'den yükle
      setFavorites(session?.user?.favorites ?? []);
    } else if (status === "unauthenticated") {
      // localStorage fallback
      try {
        const saved = localStorage.getItem("esarkebap_favorites");
        if (saved) setFavorites(JSON.parse(saved));
      } catch {
        // ignore parse errors
      }
    }
  }, [status, session?.user?.favorites]);

  const toggleFavorite = useCallback(
    async (itemId: string) => {
      if (loading) return;

      const isFav = favorites.includes(itemId);
      // Optimistic update
      const updated = isFav
        ? favorites.filter((id) => id !== itemId)
        : [...favorites, itemId];
      setFavorites(updated);

      if (status === "authenticated") {
        setLoading(true);
        try {
          const res = await fetch("/api/user/favorites", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ itemId }),
          });

          if (res.ok) {
            const data = await res.json();
            setFavorites(data.favorites);
          } else {
            // Rollback on error
            setFavorites(favorites);
          }
        } catch {
          // Rollback on error
          setFavorites(favorites);
        } finally {
          setLoading(false);
        }
      } else {
        // localStorage fallback
        try {
          localStorage.setItem("esarkebap_favorites", JSON.stringify(updated));
        } catch {
          // ignore
        }
      }
    },
    [favorites, loading, status]
  );

  const isFavorite = useCallback(
    (itemId: string) => favorites.includes(itemId),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite, loading };
}
