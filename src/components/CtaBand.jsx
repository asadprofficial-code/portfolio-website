import Link from "next/link";
import { SITE } from "@/lib/site";

export default function CtaBand({ title = "Berätta vad ni behöver hjälp med", text, href = "/sv-se/kontakta-oss", label = "Kontakta oss", en = false }) {
  return (
    <section className="container-site mt-20">
      <div className="rounded-3xl bg-brand px-6 py-12 text-center text-white sm:px-12">
        <h2 className="h2">{title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/85">
          {text || (en ? "Send a short description and we will reply with a plan and a written quote within one working day." : `Skicka en kort beskrivning så återkommer vi med ett förslag och en offert. ${SITE.responseTime}`)}
        </p>
        <Link href={href} className="btn mt-7 bg-white text-brand hover:bg-brand-light">{label}</Link>
      </div>
    </section>
  );
}
