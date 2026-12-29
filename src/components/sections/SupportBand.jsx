import Link from "next/link";
import { SITE } from "@/lib/site";

export default function SupportBand({ title = "Redo att växa online?", text, href = "/sv-se/kontakta-oss", label = "Kontakta oss", en = false }) {
  return (
    <section className="relative overflow-hidden bg-[#081C2D] py-24 text-center text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(31,122,99,.35),transparent_60%)]" aria-hidden />
      <div className="container-site relative z-10 mx-auto max-w-2xl">
        <h3 className="text-[32px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[52px]">{title}</h3>
        <p className="mt-5 text-lg text-white/70">{text || (en ? "Tell us what you need and you will get a plan and a written quote. We reply within one working day." : `Berätta vad ni behöver så får ni ett förslag och en offert. ${SITE.responseTime}`)}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={href} className="btn bg-white text-brand hover:bg-brand-light">{label}</Link>
          <a href={`mailto:${SITE.email}`} className="btn border border-white/30 text-white hover:bg-white/10">{SITE.email}</a>
        </div>
      </div>
    </section>
  );
}
