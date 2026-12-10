import PageHeader from "@/components/site/PageHeader";
import AboutStory from "@/components/about/AboutStory";
import AboutValues from "@/components/about/AboutValues";
import AboutJourney from "@/components/about/AboutJourney";
import AtAGlance from "@/components/about/AtAGlance";
import StatsSection from "@/components/home/StatsSection";
import CtaBand from "@/components/home/CtaBand";

export default function About() {
  return (
    <>
      <div className="hidden md:block">
        <PageHeader title="About Chef Abbie" />
      </div>
      <AboutStory />
      <AboutValues />
      <StatsSection />
      <AtAGlance />
      <AboutJourney />
      <CtaBand />
    </>
  );
}