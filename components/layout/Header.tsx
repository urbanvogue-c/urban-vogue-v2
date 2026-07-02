"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useCart } from "@/lib/cart/CartProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/shop", label: "المتجر" },
  { href: "/shop?filter=new", label: "وصل حديثاً" },
  { href: "/shop?filter=best-sellers", label: "الأكثر مبيعاً" },
  { href: "/contact", label: "تواصل معنا" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-luxe",
          scrolled
            ? "bg-paper/90 backdrop-blur-md border-b border-silver/30 py-4"
            : "bg-transparent py-7"
        )}
      >
        <div className="container-fluid flex items-center justify-between">
          <motion.button
            whileTap={{ scale: 0.92 }}
            aria-label="فتح القائمة"
            onClick={() => setMenuOpen(true)}
            className="flex items-center gap-2 text-[14px] text-ink"
          >
            <Menu size={18} strokeWidth={1.5} />
            <span className="hidden sm:inline">القائمة</span>
          </motion.button>

          <Link href="/" className="brand-mark text-xl md:text-2xl text-ink">
            URBAN VOGUE
          </Link>

          <div className="flex items-center gap-5">
            <button aria-label="بحث" className="text-ink">
              <Search size={18} strokeWidth={1.5} />
            </button>
            <Link href="/cart" aria-label="الحقيبة" className="relative text-ink">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="absolute -top-2 -end-2 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-paper text-[10px]"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="fixed inset-0 z-[60] bg-ink text-paper flex flex-col"
          >
            <div className="container-fluid flex items-center justify-between py-7">
              <span className="brand-mark text-xl">URBAN VOGUE</span>
              <motion.button
                whileTap={{ scale: 0.9, rotate: 90 }}
                aria-label="إغلاق القائمة"
                onClick={() => setMenuOpen(false)}
              >
                <X size={22} strokeWidth={1.5} />
              </motion.button>
            </div>
            <nav className="container-fluid flex flex-1 flex-col justify-center gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display font-bold text-4xl md:text-6xl hover:opacity-60 transition-opacity inline-block"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="container-fluid pb-10 eyebrow !text-silver">
              ارتدِ إرثك
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
