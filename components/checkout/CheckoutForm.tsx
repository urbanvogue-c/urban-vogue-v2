"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart/CartProvider";
import { WILAYAS } from "@/lib/checkout/wilayas";

export default function CheckoutForm() {
  const router = useRouter();
  const { lines, clear } = useCart();
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    wilaya: "",
    address: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (lines.length === 0) {
      setError("حقيبتك فارغة.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          lines: lines.map((l) => ({
            productId: l.productId,
            size: l.size,
            quantity: l.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "حدث خطأ ما. حاول مرة أخرى.");
        setSubmitting(false);
        return;
      }

      clear();
      router.push(`/checkout/success?order=${data.orderNumber}`);
    } catch {
      setError("حدث خطأ ما. حاول مرة أخرى.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div>
        <label className="eyebrow mb-2 block">الاسم الكامل</label>
        <input
          required
          value={form.customerName}
          onChange={(e) => update("customerName", e.target.value)}
          className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm focus:outline-none focus:border-ink transition-colors"
        />
      </div>

      <div>
        <label className="eyebrow mb-2 block">رقم الهاتف</label>
        <input
          required
          type="tel"
          dir="ltr"
          value={form.customerPhone}
          onChange={(e) => update("customerPhone", e.target.value)}
          className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm text-right focus:outline-none focus:border-ink transition-colors"
        />
      </div>

      <div>
        <label className="eyebrow mb-2 block">الولاية</label>
        <select
          required
          value={form.wilaya}
          onChange={(e) => update("wilaya", e.target.value)}
          className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm focus:outline-none focus:border-ink transition-colors"
        >
          <option value="" disabled>
            اختر ولايتك
          </option>
          {WILAYAS.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="eyebrow mb-2 block">العنوان</label>
        <textarea
          required
          rows={3}
          value={form.address}
          onChange={(e) => update("address", e.target.value)}
          className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm focus:outline-none focus:border-ink transition-colors resize-none"
        />
      </div>

      <div>
        <label className="eyebrow mb-2 block">ملاحظات (اختياري)</label>
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="تعليمات التوصيل، رسالة إهداء، إلخ"
          className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm focus:outline-none focus:border-ink transition-colors resize-none"
        />
      </div>

      <div>
        <label className="eyebrow mb-2 block">طريقة الدفع</label>
        <div className="border border-ink bg-ink/5 px-4 py-3.5 text-sm flex items-center justify-between">
          <span>الدفع عند الاستلام</span>
          <span className="h-2 w-2 rounded-full bg-ink" />
        </div>
        <p className="text-xs text-graphite mt-2">
          ادفع نقداً عند استلام طلبك. لا حاجة للدفع الإلكتروني.
        </p>
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <motion.button
        whileHover={{ scale: submitting ? 1 : 1.02 }}
        whileTap={{ scale: submitting ? 1 : 0.98 }}
        type="submit"
        disabled={submitting}
        className="btn-primary w-full mt-2"
      >
        {submitting ? "جاري تأكيد الطلب..." : "تأكيد الطلب"}
      </motion.button>
    </form>
  );
}
