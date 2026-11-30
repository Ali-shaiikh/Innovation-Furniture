import Link from "next/link";
import NavbarServer from "@/components/NavbarServer";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types";

// Landing page for one high-intent Mumbai search (e.g. "l shape sofa cum bed with storage").
// Same visual language as /furniture-store-mumbai.

export type LandingFaq = { q: string; a: string };

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  points: { title: string; body: string }[];
  faqs: LandingFaq[];
  whatsappText: string;
  products?: Product[];
  productsHeading?: string;
};

export default function SearchLanding({ eyebrow, title, intro, points, faqs, whatsappText, products = [], productsHeading }: Props) {
  const whatsapp = `https://wa.me/919892410488?text=${encodeURIComponent(whatsappText)}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <>
      <NavbarServer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section
        className="pt-[140px] pb-20 px-6 lg:px-12 text-center"
        style={{ background: "linear-gradient(160deg, #1A1410 0%, #2A1F16 50%, #1A1410 100%)" }}
      >
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1
          className="font-serif font-light text-[#F5EFE4] mx-auto leading-tight mb-6"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", maxWidth: "820px" }}
        >
          {title}
        </h1>
        <p className="font-sans font-light text-[rgba(245,239,228,0.65)] mx-auto mb-10" style={{ fontSize: "1rem", maxWidth: "600px", lineHeight: 1.75 }}>
          {intro}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <span>Get a Quote on WhatsApp</span>
          </a>
          <Link href="/category/sofas" className="btn-outline">
            <span>See Our Sofas</span>
          </Link>
        </div>
      </section>

      {products.length > 0 && (
        <section className="section-pad bg-[#FAF7F2]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            {productsHeading && (
              <h2 className="font-serif text-[2rem] lg:text-[2.6rem] font-light text-[#3D2B1F] text-center mb-12">{productsHeading}</h2>
            )}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 max-w-[1100px] mx-auto">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-pad" style={{ background: "linear-gradient(160deg, #1A1410 0%, #2A1F16 50%, #1A1410 100%)" }}>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {points.map(({ title: t, body }) => (
            <div key={t} className="border border-[rgba(201,169,110,0.15)] p-8">
              <div className="w-8 h-px bg-[#C9A96E] mb-5 opacity-60" />
              <h2 className="font-serif text-[1.3rem] text-[#F5EFE4] font-light mb-3">{t}</h2>
              <p className="font-sans text-sm text-[rgba(245,239,228,0.55)] leading-relaxed font-light">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-[#FAF7F2]">
        <div className="max-w-[860px] mx-auto px-6 lg:px-12">
          <h2 className="font-serif text-[2rem] lg:text-[2.6rem] font-light text-[#3D2B1F] text-center mb-12">Common questions</h2>
          <div className="divide-y divide-[rgba(61,43,31,0.08)]">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <span className="font-serif text-[1.1rem] text-[#3D2B1F] font-light leading-snug">{q}</span>
                  <span className="text-[#C9A96E] text-xl shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="font-sans text-sm text-[#8B7D6E] leading-relaxed font-light mt-4 pr-8">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12 text-center" style={{ background: "#F5EFE4" }}>
        <h2 className="font-serif text-[2rem] lg:text-[3rem] font-light text-[#3D2B1F] max-w-xl mx-auto leading-tight mb-8">
          Send us your room size. We&apos;ll send designs and a price.
        </h2>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-dark">
          <span>WhatsApp +91 98924 10488</span>
        </a>
      </section>

      <Footer />
    </>
  );
}
