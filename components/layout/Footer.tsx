import Link from "next/link";
import { Instagram, MessageCircle, Mail } from "lucide-react";

const columns = [
  {
    title: "المتجر",
    links: [
      { href: "/shop", label: "كل المنتجات" },
      { href: "/shop?filter=new", label: "وصل حديثاً" },
      { href: "/shop?filter=best-sellers", label: "الأكثر مبيعاً" },
    ],
  },
  {
    title: "خدمة العملاء",
    links: [
      { href: "/contact", label: "تواصل معنا" },
      { href: "/cart", label: "تتبع طلبي" },
    ],
  },
  {
    title: "الدار",
    links: [
      { href: "/", label: "قصتنا" },
      { href: "/contact", label: "راسلنا" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-fluid pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          <div className="col-span-2">
            <span className="brand-mark text-3xl">URBAN VOGUE</span>
            <p className="mt-4 text-sm text-silver max-w-xs leading-relaxed">
              ارتدِ إرثك. قطع مدروسة لمن يرتدون بنية وذوق رفيع.
            </p>
            <div className="mt-6 flex items-center gap-5">
              <a
                href="https://instagram.com/urbanvogue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="إنستغرام"
                className="hover:opacity-60 transition-opacity"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a
                href="https://wa.me/000000000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساب"
                className="hover:opacity-60 transition-opacity"
              >
                <MessageCircle size={18} strokeWidth={1.5} />
              </a>
              <a
                href="mailto:urbanvogue.store@gmail.com"
                aria-label="البريد الإلكتروني"
                className="hover:opacity-60 transition-opacity"
              >
                <Mail size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="eyebrow !text-silver mb-5 font-semibold">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-paper/90 hover:opacity-60 transition-opacity"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline !border-paper/15 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-silver">
            © {new Date().getFullYear()} أوربان فوغ. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs text-silver">ارتدِ إرثك</p>
        </div>
      </div>
    </footer>
  );
}
