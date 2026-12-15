import type { Metadata } from "next";
import NavbarServer from "@/components/NavbarServer";
import Footer from "@/components/Footer";
import { baseOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Innovation Designer Furniture handles data, including our internal Reel Bot tool.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: { ...baseOpenGraph, title: "Privacy Policy | Innovation Designer Furniture", url: "/privacy-policy" },
};

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        This website is run by Innovation Designer Furniture (innovationfurniture.in). We also use a private
        tool called <strong>Reel Bot</strong> to prepare Instagram reels for our own account. Reel Bot is used
        only by us and is not offered to the public.
      </p>
    ),
  },
  {
    heading: "What Reel Bot accesses",
    body: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Google Drive:</strong> it reads and writes files only in our own &ldquo;Reels&rdquo; folder
          (video clips, photos, scripts and finished reels).
        </li>
        <li>
          <strong>Telegram:</strong> it sends reel previews and messages to our own Telegram chat.
        </li>
        <li>
          <strong>Instagram:</strong> if enabled, it posts reels to our own Instagram account, only after we
          approve each one.
        </li>
      </ul>
    ),
  },
  {
    heading: "How we use the data",
    body: (
      <p>
        These files are used only to edit and publish our own reels. We do not sell, share or transfer any data
        to third parties, and we do not use it for advertising.
      </p>
    ),
  },
  {
    heading: "Google user data",
    body: (
      <p>
        Reel Bot&rsquo;s use of information received from Google APIs adheres to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          className="text-[#9A7B45] underline underline-offset-2 hover:text-[#C9A96E]"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
    ),
  },
  {
    heading: "Storage and deletion",
    body: (
      <p>
        Files stay in our Google Drive and on our own server. Access can be removed at any time at
        myaccount.google.com/permissions, and files can be deleted from Drive directly.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        Questions about this policy:{" "}
        <a
          href="mailto:ali1525r@gmail.com"
          className="text-[#9A7B45] underline underline-offset-2 hover:text-[#C9A96E]"
        >
          ali1525r@gmail.com
        </a>
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <NavbarServer />

      <div
        className="relative pt-[80px] min-h-[300px] flex items-end overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A1410 0%, #2A1F16 60%, #1A1410 100%)" }}
      >
        <div className="relative max-w-[1440px] mx-auto w-full px-6 lg:px-12 pb-12">
          <div className="gold-line mb-5" />
          <p className="eyebrow mb-3">Legal</p>
          <h1 className="font-serif text-[2.6rem] lg:text-[3.6rem] font-light text-[#F5EFE4] leading-tight">
            Privacy <em className="text-[#C9A96E]">Policy</em>
          </h1>
        </div>
      </div>

      <section className="section-pad bg-[#FAF7F2]">
        <div className="max-w-[760px] mx-auto px-6 lg:px-0 font-sans text-[15px] leading-relaxed text-[#4A3F35] font-light">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#8B7D6E] mb-10">
            Last updated: 15 December 2026
          </p>
          {sections.map(({ heading, body }) => (
            <div key={heading} className="mb-10">
              <h2 className="font-serif text-2xl text-[#1A1410] mb-3">{heading}</h2>
              {body}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
