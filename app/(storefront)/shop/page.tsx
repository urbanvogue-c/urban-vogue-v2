import ProductCard from "@/components/product/ProductCard";
import ShopFilters from "@/components/shop/ShopFilters";
import Reveal from "@/components/home/Reveal";
import { getAllProducts, getCategories } from "@/lib/data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المتجر",
  description: "اكتشف مجموعة أوربان فوغ الكاملة.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: "newest" | "price-asc" | "price-desc";
    filter?: "best-sellers" | "new";
  }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getAllProducts(params),
    getCategories(),
  ]);

  const heading =
    params.filter === "best-sellers"
      ? "الأكثر مبيعاً"
      : params.filter === "new"
      ? "وصل حديثاً"
      : "المجموعة الكاملة";

  return (
    <div className="pt-32 pb-24">
      <div className="container-fluid">
        <Reveal className="mb-12">
          <p className="eyebrow mb-3">المتجر</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl">{heading}</h1>
        </Reveal>

        <ShopFilters categories={categories} />

        {products.length === 0 ? (
          <p className="text-graphite text-sm py-20 text-center">
            لا توجد منتجات مطابقة لبحثك. جرّب تصفية مختلفة.
          </p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={(i % 8) * 0.05}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
