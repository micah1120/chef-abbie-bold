import { Heart } from "lucide-react";
import V2PageTitle from "@/components/v2/V2PageTitle";
import V2AboutStory from "@/components/v2/V2AboutStory";
import V2Stats from "@/components/v2/V2Stats";
import V2Cta from "@/components/v2/V2Cta";

export default function V2About() {
  return (
    <>
      <V2PageTitle kicker="About" title="Chef Abbie">
        <Heart className="h-9 w-9 lg:h-12 lg:w-12" strokeWidth={1.75} />
      </V2PageTitle>
      <V2AboutStory />
      <V2Stats />
      <V2Cta />
    </>
  );
}