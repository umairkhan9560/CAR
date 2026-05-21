"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (id) => set((s) => ({ ids: [...s.ids, id] })),
      remove: (id) => set((s) => ({ ids: s.ids.filter((i) => i !== id) })),
      toggle: (id) => {
        if (get().has(id)) {
          set((s) => ({ ids: s.ids.filter((i) => i !== id) }));
        } else {
          set((s) => ({ ids: [...s.ids, id] }));
        }
      },
      has: (id) => get().ids.includes(id),
    }),
    {
      name: "gaadibazaar-wishlist",
    }
  )
);
