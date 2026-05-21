"use client";

import { create } from "zustand";
import type { FuelType, Transmission, BodyType } from "@/types/car";

interface FilterState {
  brands: string[];
  minYear: number;
  maxYear: number;
  minPrice: number;
  maxPrice: number;
  maxKm: string;
  fuelTypes: FuelType[];
  transmissions: Transmission[];
  bodyTypes: BodyType[];
  city: string;
  sort: string;

  setBrands: (brands: string[]) => void;
  setYearRange: (min: number, max: number) => void;
  setPriceRange: (min: number, max: number) => void;
  setMaxKm: (km: string) => void;
  setFuelTypes: (types: FuelType[]) => void;
  setTransmissions: (types: Transmission[]) => void;
  setBodyTypes: (types: BodyType[]) => void;
  setCity: (city: string) => void;
  setSort: (sort: string) => void;
  clearAll: () => void;
}

const DEFAULT_STATE = {
  brands: [] as string[],
  minYear: 2005,
  maxYear: new Date().getFullYear(),
  minPrice: 100000,
  maxPrice: 5000000,
  maxKm: "",
  fuelTypes: [] as FuelType[],
  transmissions: [] as Transmission[],
  bodyTypes: [] as BodyType[],
  city: "",
  sort: "newest",
};

export const useFilterStore = create<FilterState>((set) => ({
  ...DEFAULT_STATE,

  setBrands: (brands) => set({ brands }),
  setYearRange: (minYear, maxYear) => set({ minYear, maxYear }),
  setPriceRange: (minPrice, maxPrice) => set({ minPrice, maxPrice }),
  setMaxKm: (maxKm) => set({ maxKm }),
  setFuelTypes: (fuelTypes) => set({ fuelTypes }),
  setTransmissions: (transmissions) => set({ transmissions }),
  setBodyTypes: (bodyTypes) => set({ bodyTypes }),
  setCity: (city) => set({ city }),
  setSort: (sort) => set({ sort }),
  clearAll: () => set({ ...DEFAULT_STATE }),
}));
