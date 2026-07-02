import Link from "next/link";
import { Check } from "lucide-react";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <div className="pt-40 pb-32 text-center">
      <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-ink">
        <Check size={22} strokeWidth={1.5} />
      </div>
      <p className="eyebrow mb-4">تم تأكيد الطلب</p>
      <h1 className="font-display font-bold text-4xl md:text-5xl mb-6">
        شكراً لك
      </h1>
      <p className="text-graphite text-sm max-w-md mx-auto mb-2">
        تم استلام طلبك وسيتم تجهيزه بعناية. سنتواصل معك قريباً لتأكيد
        تفاصيل التوصيل.
      </p>
      {order && (
        <p className="text-sm mt-6 mb-10">
          رقم الطلب: <span className="font-semibold">{order}</span>
        </p>
      )}
      <Link href="/shop" className="btn-primary">
        متابعة التسوق
      </Link>
    </div>
  );
}
