import type { Metadata } from "next";
import { Instagram, MessageCircle, Mail } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/home/Reveal";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "تواصل مع فريق أوربان فوغ.",
};

const CHANNELS = [
  {
    icon: Instagram,
    label: "إنستغرام",
    value: "@urbanvogue",
    href: "https://instagram.com/urbanvogue",
  },
  {
    icon: MessageCircle,
    label: "واتساب",
    value: "راسلنا",
    href: "https://wa.me/000000000000",
  },
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "urbanvogue.store@gmail.com",
    href: "mailto:urbanvogue.store@gmail.com",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-fluid">
        <Reveal className="max-w-xl mb-16">
          <p className="eyebrow mb-3">تواصل معنا</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-6">
            يسعدنا سماع رأيك
          </h1>
          <p className="text-graphite text-sm leading-relaxed">
            أسئلة حول طلب، قطعة، أو تعاون — تواصل معنا مباشرة عبر القنوات
            أدناه، أو أرسل رسالة.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          <Reveal delay={0.15} className="lg:col-span-1">
            <div className="flex flex-col gap-6">
              {CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 border border-silver/40 p-6 hover:border-ink transition-colors group"
                >
                  <channel.icon size={20} strokeWidth={1.5} />
                  <div>
                    <p className="eyebrow mb-1">{channel.label}</p>
                    <p className="text-sm group-hover:opacity-60 transition-opacity" dir="ltr">
                      {channel.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
