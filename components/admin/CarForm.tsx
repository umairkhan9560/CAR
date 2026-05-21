"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { X, Plus } from "lucide-react";
import { carSchema, type CarFormData } from "@/lib/validations/car.schema";
import { BRANDS } from "@/types/car";

interface CarFormProps {
  initialData?: Partial<CarFormData> & { id?: string };
  mode: "create" | "edit";
}

const FIELD_CLASS =
  "w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 bg-white transition-all";
const LABEL_CLASS = "block text-sm font-medium text-gray-700 mb-1";
const ERROR_CLASS = "text-red-500 text-xs mt-1";
const SECTION_CLASS = "bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4";
const SECTION_TITLE = "font-heading font-bold text-base mb-4 pb-3 border-b border-gray-100";

export default function CarForm({ initialData, mode }: CarFormProps) {
  const router = useRouter();
  const [highlights, setHighlights] = useState<string[]>(initialData?.highlights ?? []);
  const [highlightInput, setHighlightInput] = useState("");
  const [images, setImages] = useState<string[]>(initialData?.images ?? []);
  const [imageInput, setImageInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CarFormData>({
    resolver: zodResolver(carSchema),
    defaultValues: {
      brand: initialData?.brand ?? "",
      model: initialData?.model ?? "",
      variant: initialData?.variant ?? "",
      yearOfManufacture: initialData?.yearOfManufacture ?? new Date().getFullYear(),
      registrationYear: initialData?.registrationYear ?? new Date().getFullYear(),
      fuelType: initialData?.fuelType ?? "PETROL",
      transmission: initialData?.transmission ?? "MANUAL",
      engineCC: initialData?.engineCC ?? 1000,
      mileageKmpl: initialData?.mileageKmpl ?? undefined,
      kmDriven: initialData?.kmDriven ?? 0,
      numberOfOwners: initialData?.numberOfOwners ?? "FIRST",
      bodyType: initialData?.bodyType ?? "HATCHBACK",
      color: initialData?.color ?? "",
      city: initialData?.city ?? "",
      askingPrice: initialData?.askingPrice ?? 0,
      sellerName: initialData?.sellerName ?? "",
      sellerPhone: initialData?.sellerPhone ?? "",
      isVerified: initialData?.isVerified ?? false,
      isFeatured: initialData?.isFeatured ?? false,
      status: initialData?.status ?? "ACTIVE",
      highlights: [],
      images: [],
    },
  });

  function addHighlight() {
    const val = highlightInput.trim();
    if (val && !highlights.includes(val)) {
      setHighlights([...highlights, val]);
      setHighlightInput("");
    }
  }

  function addImage() {
    const val = imageInput.trim();
    if (val && !images.includes(val)) {
      setImages([...images, val]);
      setImageInput("");
    }
  }

  async function onSubmit(data: CarFormData) {
    setSubmitting(true);
    const payload = { ...data, highlights, images };

    const url = mode === "create" ? "/api/cars" : `/api/cars/${initialData?.id}`;
    const method = mode === "create" ? "POST" : "PATCH";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSubmitting(false);

    if (res.ok) {
      toast.success(mode === "create" ? "Car listed successfully!" : "Listing updated!");
      router.push("/admin/listings");
      router.refresh();
    } else {
      const err = await res.json().catch(() => ({}));
      toast.error(err?.error?.message ?? "Something went wrong");
    }
  }

  async function onDraft(data: CarFormData) {
    const payload = { ...data, highlights, images, status: "ON_HOLD" as const };
    setSubmitting(true);
    const url = mode === "create" ? "/api/cars" : `/api/cars/${initialData?.id}`;
    const method = mode === "create" ? "POST" : "PATCH";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSubmitting(false);
    if (res.ok) {
      toast.success("Saved as draft");
      router.push("/admin/listings");
    } else {
      toast.error("Failed to save draft");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* 1. Basic Information */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>1. Basic Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>Brand *</label>
            <select {...register("brand")} className={FIELD_CLASS}>
              <option value="">Select brand</option>
              {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            {errors.brand && <p className={ERROR_CLASS}>{errors.brand.message}</p>}
          </div>
          <div>
            <label className={LABEL_CLASS}>Model *</label>
            <input {...register("model")} className={FIELD_CLASS} placeholder="e.g. Swift, Creta" />
            {errors.model && <p className={ERROR_CLASS}>{errors.model.message}</p>}
          </div>
          <div>
            <label className={LABEL_CLASS}>Variant</label>
            <input {...register("variant")} className={FIELD_CLASS} placeholder="e.g. VXI, SX" />
          </div>
          <div>
            <label className={LABEL_CLASS}>Body Type *</label>
            <select {...register("bodyType")} className={FIELD_CLASS}>
              {["HATCHBACK","SEDAN","SUV","MUV","COUPE","CONVERTIBLE","PICKUP","VAN"].map((b) => (
                <option key={b} value={b}>{b.charAt(0)+b.slice(1).toLowerCase()}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL_CLASS}>Color *</label>
            <input {...register("color")} className={FIELD_CLASS} placeholder="e.g. Pearl White" />
            {errors.color && <p className={ERROR_CLASS}>{errors.color.message}</p>}
          </div>
        </div>
      </div>

      {/* 2. Year & Registration */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>2. Year & Registration</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={LABEL_CLASS}>Year of Manufacture *</label>
            <input type="number" {...register("yearOfManufacture", { valueAsNumber: true })}
              min={2000} max={2025} className={FIELD_CLASS} />
            {errors.yearOfManufacture && <p className={ERROR_CLASS}>{errors.yearOfManufacture.message}</p>}
          </div>
          <div>
            <label className={LABEL_CLASS}>Registration Year *</label>
            <input type="number" {...register("registrationYear", { valueAsNumber: true })}
              min={2000} max={2025} className={FIELD_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Number of Owners *</label>
            <select {...register("numberOfOwners")} className={FIELD_CLASS}>
              {[["FIRST","1st Owner"],["SECOND","2nd Owner"],["THIRD","3rd Owner"],["FOURTH_PLUS","4th Owner+"]].map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 3. Engine & Performance */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>3. Engine & Performance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>Fuel Type *</label>
            <select {...register("fuelType")} className={FIELD_CLASS}>
              {["PETROL","DIESEL","CNG","ELECTRIC","HYBRID"].map((f) => (
                <option key={f} value={f}>{f.charAt(0)+f.slice(1).toLowerCase()}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL_CLASS}>Transmission *</label>
            <select {...register("transmission")} className={FIELD_CLASS}>
              {["MANUAL","AUTOMATIC","AMT","CVT","DCT"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL_CLASS}>Engine CC *</label>
            <input type="number" {...register("engineCC", { valueAsNumber: true })}
              className={FIELD_CLASS} placeholder="1197" />
            {errors.engineCC && <p className={ERROR_CLASS}>{errors.engineCC.message}</p>}
          </div>
          <div>
            <label className={LABEL_CLASS}>Mileage (kmpl)</label>
            <input type="number" step="0.1" {...register("mileageKmpl", { valueAsNumber: true })}
              className={FIELD_CLASS} placeholder="23.2" />
          </div>
        </div>
      </div>

      {/* 4. Usage & Condition */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>4. Usage & Condition</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>KM Driven *</label>
            <input type="number" {...register("kmDriven", { valueAsNumber: true })}
              className={FIELD_CLASS} placeholder="32000" />
            {errors.kmDriven && <p className={ERROR_CLASS}>{errors.kmDriven.message}</p>}
          </div>
          <div>
            <label className={LABEL_CLASS}>Insurance Valid Until</label>
            <input type="date" {...register("insuranceValid")} className={FIELD_CLASS} />
          </div>
        </div>
        {/* Highlights tag input */}
        <div>
          <label className={LABEL_CLASS}>Key Highlights</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={highlightInput}
              onChange={(e) => setHighlightInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addHighlight(); } }}
              placeholder="Type and press Enter…"
              className={FIELD_CLASS + " flex-1"}
            />
            <button type="button" onClick={addHighlight}
              className="px-4 py-2 rounded-xl text-white text-sm font-medium"
              style={{ background: "var(--color-accent)" }}>
              <Plus className="w-4 h-4" />
            </button>
          </div>
          {highlights.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {highlights.map((h) => (
                <span key={h} className="flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                  {h}
                  <button type="button" onClick={() => setHighlights(highlights.filter((x) => x !== h))}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 5. Location & Seller */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>5. Location & Seller</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={LABEL_CLASS}>City *</label>
            <input {...register("city")} className={FIELD_CLASS} placeholder="Delhi" />
            {errors.city && <p className={ERROR_CLASS}>{errors.city.message}</p>}
          </div>
          <div>
            <label className={LABEL_CLASS}>Seller Name *</label>
            <input {...register("sellerName")} className={FIELD_CLASS} placeholder="Rahul Sharma" />
            {errors.sellerName && <p className={ERROR_CLASS}>{errors.sellerName.message}</p>}
          </div>
          <div>
            <label className={LABEL_CLASS}>Seller Phone *</label>
            <input {...register("sellerPhone")} className={FIELD_CLASS} placeholder="9876543210" maxLength={10} />
            {errors.sellerPhone && <p className={ERROR_CLASS}>{errors.sellerPhone.message}</p>}
          </div>
        </div>
      </div>

      {/* 6. Pricing */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>6. Pricing</h2>
        <div>
          <label className={LABEL_CLASS}>Asking Price (₹) *</label>
          <input type="number" {...register("askingPrice", { valueAsNumber: true })}
            className={FIELD_CLASS} placeholder="650000" />
          {errors.askingPrice && <p className={ERROR_CLASS}>{errors.askingPrice.message}</p>}
        </div>
      </div>

      {/* 7. Media */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>7. Media</h2>
        <div>
          <label className={LABEL_CLASS}>Image URLs</label>
          <div className="flex gap-2">
            <input
              type="url"
              value={imageInput}
              onChange={(e) => setImageInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addImage(); } }}
              placeholder="https://… or /images/…"
              className={FIELD_CLASS + " flex-1"}
            />
            <button type="button" onClick={addImage}
              className="px-4 py-2 rounded-xl text-white text-sm font-medium"
              style={{ background: "var(--color-accent)" }}>
              <Plus className="w-4 h-4" />
            </button>
          </div>
          {images.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {images.map((img) => (
                <div key={img} className="flex items-center gap-1 px-3 py-1 rounded-xl text-xs bg-gray-100 text-gray-600 max-w-xs truncate">
                  <span className="truncate">{img}</span>
                  <button type="button" onClick={() => setImages(images.filter((x) => x !== img))}>
                    <X className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 8. Listing Settings */}
      <div className={SECTION_CLASS}>
        <h2 className={SECTION_TITLE} style={{ color: "var(--color-text)" }}>8. Listing Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={LABEL_CLASS}>Status</label>
            <select {...register("status")} className={FIELD_CLASS}>
              <option value="ACTIVE">Active</option>
              <option value="ON_HOLD">On Hold</option>
              <option value="SOLD">Sold</option>
            </select>
          </div>
          <div className="flex items-center gap-3 pt-7">
            <input type="checkbox" id="isVerified" {...register("isVerified")} className="w-4 h-4 rounded accent-green-500" />
            <label htmlFor="isVerified" className="text-sm font-medium text-gray-700 cursor-pointer">Mark as Verified</label>
          </div>
          <div className="flex items-center gap-3 pt-7">
            <input type="checkbox" id="isFeatured" {...register("isFeatured")} className="w-4 h-4 rounded accent-orange-500" />
            <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700 cursor-pointer">Mark as Featured</label>
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 justify-end pb-6">
        <button
          type="button"
          onClick={handleSubmit(onDraft)}
          disabled={submitting}
          className="px-6 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-gray-400 transition-colors disabled:opacity-60"
        >
          Save as Draft
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="px-8 py-3 rounded-xl text-white text-sm font-semibold transition-opacity disabled:opacity-60"
          style={{ background: "var(--color-accent)" }}
        >
          {submitting ? "Saving…" : mode === "create" ? "Save & Publish" : "Update Listing"}
        </button>
      </div>
    </form>
  );
}
