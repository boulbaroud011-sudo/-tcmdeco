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

      <section className="relative isolate min-h-[620px] overflow-hidden sm:min-h-[680px] lg:min-h-[720px]">
        <img
          src="/images/home-iron-cabinet.png"
          alt="ديكور حديدي فاخر للدار"
          className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,.96)_0%,rgba(10,10,10,.76)_48%,rgba(10,10,10,.18)_100%)]" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-4 py-16 text-right sm:min-h-[680px] sm:px-6 lg:min-h-[720px] lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-black tracking-[0.12em] text-[#d2b77a]">TCM DECO · ديكور حديدي مغربي</p>
            <h1 className="mt-5 text-5xl font-black leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              ديكور حديدي
              <span className="mt-2 block text-[#d2b77a]">كيعطي الدار شخصية</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              علاقات، رفوف وإكسسوارات حديدية مصممة بعناية، كتدخل الفخامة والنظام لكل زاوية فالدار.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-[#d2b77a] px-7 py-4 text-sm font-black text-[#111111] shadow-xl shadow-black/25 transition hover:-translate-y-1 hover:bg-[#e2cb96]">
                شوف المنتجات
              </Link>
              <a href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/35 bg-black/20 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:border-[#d2b77a] hover:text-[#d2b77a]">
                سولنا فالواتساب
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-black text-[#9b7b3f]">Produits populaires</p>
              <h2 className="mt-2 text-3xl font-black text-slate-950 sm:text-4xl">منتجات حديدية مميزة</h2>
            </div>
            <Link href="/products" className="font-black text-slate-950 underline decoration-[#c8a96b] decoration-4 underline-offset-8">
              كل المنتجات
            </Link>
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
