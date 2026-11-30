import type { Metadata } from "next";
import SearchLanding from "@/components/SearchLanding";
import { baseOpenGraph, SITE_URL } from "@/lib/seo";

const URL = `${SITE_URL}/l-shape-sofa-cum-bed-mumbai`;

export const metadata: Metadata = {
  title: "L Shape Sofa Cum Bed with Storage in Mumbai | Made to Your Room Size",
  description:
    "L shape sofa cum beds with storage, made to your room size in our own Mumbai workshop since 2004. Pull-out bed, lift-up storage, your fabric. Delivery across Mumbai and India.",
  keywords: [
    "l shape sofa cum bed with storage",
    "l shape sofa cum bed mumbai",
    "sofa cum bed with storage mumbai",
    "sofa cum bed mumbai",
    "custom sofa cum bed",
  ],
  openGraph: { ...baseOpenGraph, title: "L Shape Sofa Cum Bed with Storage | Innovation Designer Furniture", url: URL },
  alternates: { canonical: URL },
};

export default function LShapeSofaCumBedPage() {
  return (
    <SearchLanding
      eyebrow="Made in our Mumbai workshop"
      title="L Shape Sofa Cum Bed with Storage, Made to Your Room Size"
      intro="A sofa by day, a full-size bed at night, with lift-up storage underneath. We build each one to fit your room, in the fabric you choose."
      whatsappText="Hi, I'm looking for an L shape sofa cum bed with storage. My room size is:"
      points={[
        { title: "Sized to your room", body: "Send us your wall lengths and we build the L to fit, left or right corner. No standard sizes that leave gaps." },
        { title: "Bed and storage in one", body: "The seat pulls out into a full bed, and the base lifts up for bedding and suitcases. Made for Mumbai flats where every square foot counts." },
        { title: "Our own craftsmen", body: "Built and checked on our workshop floor in Mumbai, where we have been making furniture since 2004." },
      ]}
      faqs={[
        { q: "How much does an L shape sofa cum bed with storage cost?", a: "It depends on the size and fabric, so we quote for your room. Send your wall lengths on WhatsApp and we will reply with designs and a price." },
        { q: "Can it fit a small 1BHK or 2BHK living room?", a: "Yes. Because we make it to order, the L is built to your measurements, including which side the corner sits on." },
        { q: "Where do you deliver?", a: "Across Mumbai, Thane and Navi Mumbai, and anywhere in India." },
        { q: "Can I choose the fabric and colour?", a: "Yes. Every piece is made to order in the fabric and colour you choose." },
      ]}
    />
  );
}
