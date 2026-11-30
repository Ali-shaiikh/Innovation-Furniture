import type { Metadata } from "next";
import SearchLanding from "@/components/SearchLanding";
import { getProducts } from "@/lib/sanity";
import { baseOpenGraph, SITE_URL } from "@/lib/seo";

const URL = `${SITE_URL}/cloud-sofa-mumbai`;

export const metadata: Metadata = {
  title: "Cloud Sofa in Mumbai | Modular Cloud Sofa Made to Order",
  description:
    "Deep, soft modular cloud sofas made to order in our own Mumbai workshop. Rearrangeable modules, your size and fabric. Delivery across Mumbai and India.",
  keywords: ["cloud sofa", "cloud sofa mumbai", "modular cloud sofa", "cloud couch india", "modular sofa mumbai"],
  openGraph: { ...baseOpenGraph, title: "Cloud Sofa in Mumbai | Innovation Designer Furniture", url: URL },
  alternates: { canonical: URL },
};

const slugOf = (s: { current: string } | string) => (typeof s === "string" ? s : s.current);

export default async function CloudSofaPage() {
  const sofas = await getProducts({ categorySlug: "sofas" });
  const cloud = sofas.filter((p) => /cloud/i.test(p.name) || /cloud/i.test(slugOf(p.slug)));

  return (
    <SearchLanding
      eyebrow="Made in our Mumbai workshop"
      title="Cloud Sofa, Made in Mumbai"
      intro="Deep seats, rounded arms and modules you can rearrange. Our cloud sofa is built to order in our own workshop, in your size and fabric."
      whatsappText="Hi, I'm interested in the cloud sofa. My room size is:"
      products={cloud}
      productsHeading="Our cloud sofa"
      points={[
        { title: "Modules you can move", body: "Arrange it as a straight sofa, an L or a lounger, and change it when you move home." },
        { title: "Your size and fabric", body: "Every cloud sofa is made to order, so the depth, length and fabric are yours to choose." },
        { title: "Made by our craftsmen", body: "Built in our own Mumbai workshop, where we have been making furniture since 2004." },
      ]}
      faqs={[
        { q: "What is a cloud sofa?", a: "A deep, low, very soft sofa with rounded arms, usually modular. It is built for sinking into rather than sitting upright." },
        { q: "How much does your cloud sofa cost?", a: "Our Lunaro Modular Cloud Sofa starts at ₹98,000. The final price depends on the number of modules and the fabric." },
        { q: "Where do you deliver?", a: "Across Mumbai, Thane and Navi Mumbai, and anywhere in India." },
      ]}
    />
  );
}
