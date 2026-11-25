import { PortfolioClient } from '@/components/portfolio-client';
import { getNetworks, getProjects } from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

export default function Home() {
  const projects = getProjects();
  const networks = getNetworks();

  return <PortfolioClient projects={projects} networks={networks} />;
}
