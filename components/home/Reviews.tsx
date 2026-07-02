import Reveal from "@/components/home/Reveal";

// لا يوجد جدول reviews في المخطط الأصلي، لذا هذا القسم يعرض حالياً
// محتوى ثابتاً منسقاً. يمكن ربطه بقاعدة البيانات لاحقاً مع نظام مراجعة
// من لوحة التحكم إذا رغبت بذلك.
const REVIEWS = [
  {
    quote:
      "كل قطعة تشعرك أنها صُنعت لتبقى، لا لتُستبدل الموسم القادم. جودة الخياطة وحدها تبرر السعر.",
    name: "س. عمراني",
    location: "الجزائر العاصمة",
  },
  {
    quote:
      "الطلب كان سهلاً جداً، والتغليف جعلني أشعر أنني أفتح صندوقاً من متجر عالمي وليس موقعاً إلكترونياً.",
    name: "ي. بلقاسم",
    location: "وهران",
  },
  {
    quote:
      "أوربان فوغ من العلامات النادرة التي تبدو في الواقع تماماً كما في الصور. أناقة بسيطة وحادة، مصنوعة لتدوم.",
    name: "ن. حداد",
    location: "قسنطينة",
  },
];

export default function Reviews() {
  return (
    <section className="py-20 md:py-28 bg-ink text-paper">
      <div className="container-fluid">
        <Reveal className="text-center mb-16">
          <p className="eyebrow !text-silver mb-3">بكل صدق</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl">
            ثقة أصحاب الذوق الرفيع
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} delay={i * 0.1}>
              <blockquote className="h-full flex flex-col">
                <p className="font-display text-xl leading-relaxed text-paper/95">
                  «{review.quote}»
                </p>
                <footer className="mt-6 eyebrow !text-silver">
                  {review.name} — {review.location}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
