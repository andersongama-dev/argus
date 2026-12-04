import ArgusFinalCta from "@/components/ArgusFinalCta";
import ArgusFooter from "@/components/ArgusFooter";
import ArgusHeader from "@/components/ArgusHeader";
import ArgusHero from "@/components/ArgusHero";
import ArgusHowItWorks from "@/components/ArgusHowItWorks";
import ArgusPreventionSection from "@/components/ArgusPreventionSection";
import ArgusSecuritySection from "@/components/ArgusSecuritySection";

export default function Home() {
  return (
    <main className="min-h-dvh scroll-smooth bg-[#011D16] text-white">
      <ArgusHeader />
      <div id="verificacao">
        <ArgusHero />
      </div>
      <ArgusHowItWorks />
      <ArgusSecuritySection />
      <ArgusPreventionSection />
      <ArgusFinalCta />
      <ArgusFooter />
    </main>
  );
}
