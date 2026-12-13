import { HeroSection } from "@/components/home/hero/HeroSection";
import { IdentitySection } from "@/components/home/identity/IdentitySection";
import { PathsSection } from "@/components/home/paths/PathsSection";
import { QuestsSection } from "@/components/home/quests/QuestsSection";
import { WorldSection } from "@/components/home/world/WorldSection";
import { RewardSection } from "@/components/home/reward/RewardSection";
import { AchievementsSection } from "@/components/home/achievements/AchievementsSection";
import { ExperienceSection } from "@/components/home/experience/ExperienceSection";
import { CommunitySection } from "@/components/home/community/CommunitySection";
import { MembershipPlansSection } from "@/components/home/membership-plans/MembershipPlansSection";
import { Navbar } from "@/components/layout/navbar/Navbar";

type HomePageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const language = locale === "ar" ? "ar" : "en";

  return (
    <>
      <Navbar locale={language} />
      <main>
        <HeroSection locale={language} />
        <IdentitySection locale={language} />
        <PathsSection locale={language} />
        <QuestsSection locale={language} />
        <WorldSection locale={language} />
        <RewardSection locale={language} />
        <AchievementsSection locale={language} />
        <ExperienceSection locale={language} />
        <CommunitySection locale={language} />
        <MembershipPlansSection locale={language} />
      </main>
    </>
  );
}
