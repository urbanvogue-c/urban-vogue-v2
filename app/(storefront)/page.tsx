import Hero from "@/components/home/Hero";
import ProductRail from "@/components/home/ProductRail";
import Reviews from "@/components/home/Reviews";
import Newsletter from "@/components/home/Newsletter";
import {
  getFeaturedProducts,
  getBestSellers,
  getNewArrivals,
} from "@/lib/data/products";

export default async function HomePage() {
  const [featured, bestSellers, newArrivals] = await Promise.all([
    getFeaturedProducts(),
    getBestSellers(),
    getNewArrivals(),
  ]);

  return (
    <>
      <Hero />
      <ProductRail
        eyebrow="مختارة بعناية"
        title="قطع مميزة"
        products={featured}
        viewAllHref="/shop"
      />
      <ProductRail
        eyebrow="الأكثر رغبة"
        title="الأكثر مبيعاً"
        products={bestSellers}
        viewAllHref="/shop?filter=best-sellers"
      />
      <ProductRail
        eyebrow="وصل للتو"
        title="وصل حديثاً"
        products={newArrivals}
        viewAllHref="/shop?filter=new"
      />
      <Reviews />
      <Newsletter />
    </>
  );
}
