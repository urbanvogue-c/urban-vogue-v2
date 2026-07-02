"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/home/Reveal";

// لا يوجد جدول للمشتركين في المخطط الأصلي. هذا النموذج يحفظ البريد
// الإلكتروني محلياً في الواجهة ويعرض حالة نجاح. أخبرني إن رغبت في إضافة
// جدول newsletter_subscribers فعلي لحفظها.
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="py-24 md:py-32">
      <div className="container-fluid max-w-2xl text-center">
        <Reveal>
          <p className="eyebrow mb-3">ابقَ قريباً منا</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            انضم إلى دائرة أوربان فوغ
          </h2>
          <p className="text-graphite text-sm mb-10 max-w-md mx-auto">
            كن أول من يعلم بالإصدارات الجديدة، والعروض الخاصة، والقطع
            محدودة الإنتاج.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.p
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-medium"
              >
                أنت الآن ضمن القائمة. أهلاً بك.
              </motion.p>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="بريدك الإلكتروني"
                  className="flex-1 bg-transparent border border-ink px-5 py-4 text-sm text-center sm:text-right focus:outline-none"
                />
                <button type="submit" className="btn-primary">
                  اشترك
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
