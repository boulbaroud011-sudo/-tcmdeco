import { whatsappNumber } from "@/lib/tcm-data";

export function WhatsAppFloating() {
  const phone = whatsappNumber();
  const message = encodeURIComponent("Salam TCM deco, bghit nsowal 3la commande.");

  return (
    <a href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer" className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-white/20 bg-[#111111] px-5 py-3 text-sm font-black text-white shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:bg-[#2a2a2a]" aria-label="تواصل عبر واتساب">
      <span className="grid size-6 place-items-center rounded-full bg-[#c8a96b] text-[#111111]">☎</span>
      واتساب
    </a>
  );
}
