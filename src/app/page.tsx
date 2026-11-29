
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppFloating } from "@/components/WhatsAppFloating";
import { getFeaturedProducts, whatsappNumber } from "@/lib/tcm-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getFeaturedProducts();
  const phone = whatsappNumber();
  const message = encodeURIComponent("Salam TCM deco, bghit catalogue dyal produits déco.");

  return (
    <main>
      <Header />
      <section className="px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="font-black text-emerald-700">TCM deco — جودة وفخامة توصلك لدارك</p>
          <h1 className="mt-5 text-4xl font-black leading-tight text-slate-950 sm:text-6xl">أناقة وفخامة لكل زاوية</h1>
          <p dir="rtl" className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-slate-600">اكتشف تشكيلة مختارة من الديكورات والإكسسوارات العصرية، بتصاميم راقية وجودة عالية.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/products" className="rounded-full bg-slate-950 px-7 py-4 text-sm font-black text-white">شوف المنتجات</Link>
            <a href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-600 px-7 py-4 text-sm font-black text-white">سولنا فالواتساب</a>
          </div>
        </div>
      </section>
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="font-black text-emerald-700">Produits populaires</p><h2 className="mt-2 text-3xl font-black text-slate-950">منتجات مميزة من TCM deco</h2></div>
            <Link href="/products" className="font-black text-slate-950 underline decoration-emerald-500 decoration-4 underline-offset-8">كل المنتجات</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloating />
    </main>
  );
}
