import ArgusHeader from "@/components/ArgusHeader";
import ArgusHero from "@/components/ArgusHero";
import ArgusHowItWorks from "@/components/ArgusHowItWorks";

export default function Home() {
  return (
    <main className="min-h-dvh scroll-smooth bg-[#011D16] text-white">
      <ArgusHeader />
      <div id="verificacao">
        <ArgusHero />
      </div>
      <ArgusHowItWorks />
    </main>
  );
}
