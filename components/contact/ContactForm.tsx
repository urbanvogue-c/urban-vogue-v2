"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-silver/40 p-10"
        >
          <p className="font-display font-bold text-2xl mb-2">تم إرسال رسالتك</p>
          <p className="text-graphite text-sm">
            شكراً لتواصلك معنا. سنرد عليك خلال 24 ساعة.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="eyebrow mb-2 block">الاسم</label>
              <input
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm focus:outline-none focus:border-ink transition-colors"
              />
            </div>
            <div>
              <label className="eyebrow mb-2 block">البريد الإلكتروني</label>
              <input
                required
                type="email"
                dir="ltr"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm text-right focus:outline-none focus:border-ink transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="eyebrow mb-2 block">الرسالة</label>
            <textarea
              required
              rows={6}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className="w-full bg-transparent border border-silver/50 px-4 py-3.5 text-sm focus:outline-none focus:border-ink transition-colors resize-none"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-700">
              حدث خطأ ما. حاول مرة أخرى أو تواصل معنا مباشرة.
            </p>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status === "sending"}
            className="btn-primary self-start"
          >
            {status === "sending" ? "جاري الإرسال..." : "إرسال الرسالة"}
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
