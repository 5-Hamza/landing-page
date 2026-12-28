import dynamic from "next/dynamic";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { getSiteUrl, siteConfig } from "@/lib/site";

/** Sections sous la ligne de flottaison : chargées en différé. */
const SocialProof = dynamic(() =>
  import("@/components/social-proof").then((mod) => mod.SocialProof),
);
const Features = dynamic(() =>
  import("@/components/features").then((mod) => mod.Features),
);
const Pricing = dynamic(() =>
  import("@/components/pricing").then((mod) => mod.Pricing),
);
const Faq = dynamic(() => import("@/components/faq").then((mod) => mod.Faq));
const ContactSection = dynamic(() =>
  import("@/components/contact-section").then((mod) => mod.ContactSection),
);

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: siteConfig.description,
    url: siteUrl,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: "29",
      highPrice: "79",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="contenu">
        <Hero />
        <SocialProof />
        <Features />
        <Pricing />
        <Faq />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
