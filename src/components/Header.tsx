import Link from "next/link";
import { Logo } from "@/components/Logo";
import { whatsappNumber } from "@/lib/tcm-data";

export function Header() {
  const phone = whatsappNumber();
  const message = encodeURIComponent("Salam TCM deco, bghit nsowal 3la produits dyalkom.");

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#111111]/95 text-white shadow-lg shadow-black/5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="TCM deco home"><div className="brightness-0 invert"><Logo /></div></Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/70 md:flex">
          <Link className="transition hover:text-[#c8a96b]" href="/">الرئيسية</Link>
          <Link className="transition hover:text-[#c8a96b]" href="/products">المنتجات</Link>
          <a className="transition hover:text-[#c8a96b]" href="#reviews">آراء الزبناء</a>
        </nav>
        <a href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer" className="rounded-full border border-[#c8a96b]/60 bg-[#c8a96b] px-4 py-2 text-sm font-bold text-[#111111] transition hover:-translate-y-0.5 hover:bg-[#dac28a]">واتساب</a>
      </div>
    </header>
  );
}
