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

      <section className="relative overflow-hidden bg-[#111111] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 70% 45%, #c8a96b 0, transparent 25%)" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="text-center lg:text-right">
            <p className="text-sm font-black tracking-[0.12em] text-[#c8a96b]">TCM DECO · صناعات حديدية ديكور</p>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] text-white sm:text-6xl lg:text-7xl">
              ديكور حديدي<br /><span className="text-[#c8a96b]">كيعطي الدار شخصية</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/70 lg:mx-0 lg:text-lg">
              منتجات حديدية وأكسسوارات ديكور مصممة بعناية، باش تخلّي المداخل والصالونات والحمامات مرتبين وفاخرين.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/products" className="rounded-full bg-[#c8a96b] px-7 py-4 text-sm font-black text-[#111111] shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#dac28a]">شوف المنتجات</Link>
              <a href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-7 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:border-[#c8a96b] hover:text-[#c8a96b]">سولنا فالواتساب</a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-[#c8a96b]/20" />
            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#1b1b1b] p-3 shadow-2xl shadow-black/50">
              <img
                src="/images/home-iron-cabinet.png"
                alt="منتجات حديدية ديكور وتصميمات عصرية"
                className="h-[300px] w-full rounded-[1.75rem] object-cover sm:h-[430px] lg:h-[520px]"
              />
              <div className="absolute bottom-7 right-7 rounded-2xl border border-white/15 bg-[#111111]/90 px-4 py-3 text-right text-white shadow-xl backdrop-blur">
                <p className="text-xs font-bold text-[#c8a96b]">صناعة حديدية</p>
                <p className="mt-1 text-sm font-black">تصاميم قوية وأنيقة</p>
              </div>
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
            <Link href="/products" className="font-black text-slate-950 underline decoration-[#c8a96b] decoration-4 underline-offset-8">كل المنتجات</Link>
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
