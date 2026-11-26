import { Hero } from "@/components/marketing/Hero";
import { PillarsSection } from "@/components/marketing/PillarsSection";
import { SelectedWork } from "@/components/marketing/SelectedWork";
import { CapabilitiesStrip } from "@/components/marketing/CapabilitiesStrip";
import { ClientProof } from "@/components/marketing/ClientProof";
import { FounderSection } from "@/components/marketing/FounderSection";
import { CTASection } from "@/components/marketing/CTASection";
import { TeamOnDemand } from "@/components/marketing/TeamOnDemand";
import { PracticeConnections } from "@/components/marketing/PracticeConnections";
import { InsightsSection } from "@/components/marketing/InsightsSection";

export default function LandingPage() {
  return <><Hero /><PillarsSection /><SelectedWork /><CapabilitiesStrip /><ClientProof /><TeamOnDemand /><PracticeConnections /><FounderSection /><InsightsSection /><CTASection /></>;
}
