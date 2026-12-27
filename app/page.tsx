import BuyerChallenges from "@/components/BuyerChallenges";
import HomeHero from "@/components/HomeHero";
import ExpertiseMarquee from "@/components/ExpertiseMarquee";
import Navbar from "@/components/Navbar";
import ServicesExplorer from "@/components/ServicesExplorer";
import IndustryExpertise from "@/components/IndustryExpertise";
import ExperienceAssignments from "@/components/ExperienceAssignments";
import TrustedOrganizations from "@/components/TrustedOrganizations";
import TeamSection from "@/components/TeamSection";
import InsightsSection from "@/components/InsightsSection";
import FreeReviewSection from "@/components/FreeReviewSection";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HomeHero />
        <ExpertiseMarquee />
        <BuyerChallenges />
        <ServicesExplorer />
        <IndustryExpertise />
        <ExperienceAssignments />
        <TrustedOrganizations />
        <TeamSection />
        <InsightsSection />
        <FreeReviewSection />
      </main>
      <SiteFooter />
    </>
  );
}
