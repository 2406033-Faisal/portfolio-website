import { PortfolioClient } from "@/components/portfolio-client";
import { getPortfolioData } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { projects, skills, features } = await getPortfolioData();

  return (
    <PortfolioClient
      projects={projects}
      skills={skills}
      features={features}
    />
  );
}
